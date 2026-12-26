import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export type PhotoKind = 'studio' | 'transparent' | 'scene' | 'evidence'
export type CompactPhotoKind = 's' | 't' | 'n' | 'e'

// Bump CACHE_VERSION whenever classification thresholds or evidence patterns change.
const CACHE_VERSION = 2
const imagesRoot = fileURLToPath(new URL('../public/images/', import.meta.url))
const cachePath = fileURLToPath(new URL('./cache/photo-kinds.json', import.meta.url))

const evidencePattern =
  /(?:^|\/)(?:warranty|cards-|hallmark|extract|certificate|booklet|patek-philippe-seal|frosted-gold-double-balance|tapisserie-blue-dial|bevel-macro)/i

// Optional manual overrides (highest priority). Applied dynamically on read so
// removing an override immediately reverts to the cached Sharp classification.
export const MANUAL_PHOTO_KINDS: Record<string, PhotoKind> = {}

interface CacheEntry {
  size: number
  mtimeMs: number
  kind: PhotoKind
}

interface CacheFile {
  version: number
  entries: Record<string, CacheEntry>
}

let memoryMap: Record<string, PhotoKind> | null = null

export const COMPACT_MAP: Record<PhotoKind, CompactPhotoKind> = {
  studio: 's',
  transparent: 't',
  scene: 'n',
  evidence: 'e',
}

/**
 * Normalize an image URL/path to an extension-encoded lookup key immune to
 * Rollup filename rewriting (watchPhotos.ts rewrites `.png` strings in chunks).
 * Example: "/base/images/foo/bar.png.abc123def456.webp" -> "/images/foo/bar~p"
 */
export function toPhotoLookupKey(src: string | null | undefined): string {
  if (!src) return ''
  let path = src.trim().replace(/\\/g, '/')
  const idx = path.indexOf('/images/')
  if (idx >= 0) path = path.slice(idx)
  path = path.split(/[?#]/)[0]
  try {
    path = decodeURIComponent(path)
  } catch {
    // Keep raw path when malformed.
  }
  path = path.replace(/(\.png)\.[a-f0-9]{12}\.webp$/i, '$1')
  return path
    .replace(/\.png$/i, '~p')
    .replace(/\.jpg$/i, '~j')
    .replace(/\.jpeg$/i, '~e')
    .replace(/\.webp$/i, '~w')
}

async function analyzeImage(
  sharp: typeof import('sharp')['default'],
  rel: string,
  full: string
): Promise<PhotoKind> {
  const { data, info } = await sharp(full)
    .resize(48, 48, { fit: 'fill' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const w = info.width
  const h = info.height
  const total = w * h
  let alphaLow = 0
  let totalWhite = 0
  let borderTotal = 0
  let borderWhite = 0

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const a = data[i + 3]
      const isBorder = x < 3 || x >= w - 3 || y < 3 || y >= h - 3
      if (isBorder) borderTotal++
      if (a < 245) {
        alphaLow++
        continue
      }
      const isNearWhite =
        r >= 238 && g >= 238 && b >= 238 && Math.max(r, g, b) - Math.min(r, g, b) <= 18
      if (isNearWhite) {
        totalWhite++
        if (isBorder) borderWhite++
      }
    }
  }

  const transparentRatio = alphaLow / total
  const borderWhiteRatio = borderWhite / Math.max(1, borderTotal)
  const totalWhiteRatio = totalWhite / total

  if (transparentRatio >= 0.08) return 'transparent'
  if (evidencePattern.test(rel)) return 'evidence'
  if (borderWhiteRatio >= 0.55 && totalWhiteRatio >= 0.2) return 'studio'
  return 'scene'
}

export async function classifyAllPhotos(): Promise<Record<string, PhotoKind>> {
  if (memoryMap) return memoryMap

  let cached: CacheFile = { version: CACHE_VERSION, entries: {} }
  try {
    if (existsSync(cachePath)) {
      const parsed = JSON.parse(await readFile(cachePath, 'utf8')) as CacheFile
      if (parsed?.version === CACHE_VERSION && parsed.entries) cached = parsed
    }
  } catch {
    // Ignore corrupt cache and rebuild cleanly.
  }

  const files = (await readdir(imagesRoot, { recursive: true })).filter((p) =>
    /\.(png|jpe?g|webp)$/i.test(p)
  )

  let sharpModule: typeof import('sharp')['default'] | null = null
  const nextEntries: Record<string, CacheEntry> = {}
  const result: Record<string, PhotoKind> = {}
  let dirty = Object.keys(cached.entries).length !== files.length

  await Promise.all(
    files.map(async (rel) => {
      const rawPath = '/images/' + rel.replace(/\\/g, '/')
      const lookupKey = toPhotoLookupKey(rawPath)
      const full = join(imagesRoot, rel)
      const info = await stat(full)
      const prev = cached.entries[rawPath]

      let computedKind: PhotoKind
      if (prev && prev.size === info.size && prev.mtimeMs === info.mtimeMs) {
        computedKind = prev.kind
      } else {
        dirty = true
        if (!sharpModule) sharpModule = (await import('sharp')).default
        computedKind = await analyzeImage(sharpModule, rel, full)
      }

      // Store purely the computed classification in cache; apply manual overrides only on output.
      nextEntries[rawPath] = { size: info.size, mtimeMs: info.mtimeMs, kind: computedKind }
      result[lookupKey] = MANUAL_PHOTO_KINDS[rawPath] ?? computedKind
    })
  )

  if (dirty) {
    try {
      await mkdir(dirname(cachePath), { recursive: true })
      await writeFile(
        cachePath,
        JSON.stringify({ version: CACHE_VERSION, entries: nextEntries }),
        'utf8'
      )
    } catch {
      // Cache write failure should never fail docs build.
    }
  }

  memoryMap = result
  return result
}

export function getCachedPhotoKindsSync(): Record<string, PhotoKind> {
  if (memoryMap) return memoryMap
  try {
    if (existsSync(cachePath)) {
      const parsed = JSON.parse(readFileSync(cachePath, 'utf8')) as CacheFile
      if (parsed?.version === CACHE_VERSION && parsed.entries) {
        const out: Record<string, PhotoKind> = {}
        for (const [rawPath, v] of Object.entries(parsed.entries)) {
          out[toPhotoLookupKey(rawPath)] = MANUAL_PHOTO_KINDS[rawPath] ?? v.kind
        }
        memoryMap = out
        return out
      }
    }
  } catch {
    // Fall back to empty map until warmed.
  }
  return {}
}
