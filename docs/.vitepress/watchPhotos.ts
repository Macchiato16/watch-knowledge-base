import { createHash } from 'node:crypto'
import { readdir, stat, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

const images = fileURLToPath(new URL('../public/images/', import.meta.url))

async function encodePhotos() {
  const { default: sharp } = await import('sharp')
  const files = (await readdir(images, { recursive: true })).filter(path => path.endsWith('.png'))
  // Some interactive lessons supply just a filename and add the directory at runtime.
  // Leave ambiguous names alone so a different watch can never be substituted.
  const names = new Map<string, number>()
  for (const path of files) {
    const name = basename(path)
    names.set(name, (names.get(name) ?? 0) + 1)
  }
  const previews = new Map<string, { path: string, name: string, bytes: Buffer, size: number }>()
  await Promise.all(files.map(async path => {
    const name = basename(path)
    if (names.get(name) !== 1) return
    const source = join(images, path)
    const { size } = await stat(source)
    if (size < 64 * 1024) return
    const photo = sharp(source)
    const { pages = 1 } = await photo.metadata()
    if (pages > 1) return
    const bytes = await photo.autoOrient().webp({ quality: 94, smartSubsample: true }).toBuffer()
    if (bytes.length > size * 0.9) return
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12)
    const suffix = '.' + hash + '.webp'
    previews.set(name, { path: path + suffix, name: name + suffix, bytes, size })
  }))
  return previews
}

export function watchPhotos() {
  let photos: ReturnType<typeof encodePhotos> | undefined
  const used = new Set<string>()
  const plugin: Plugin = {
    name: 'wkb-watch-photos',
    apply: 'build',
    // Use the same mapping for SSR and client chunks before Rollup calculates hashes.
    async renderChunk(code) {
      if (!code.includes('.png')) return
      const previews = await (photos ??= encodePhotos())
      return code.replace(/(?<![\w.-])[\w-]+\.png(?![\w.-])/g, name => {
        const preview = previews.get(name)
        if (!preview) return name
        used.add(name)
        return preview.name
      })
    }
  }

  async function buildEnd({ outDir }: { outDir: string }) {
    if (!photos) return
    const previews = await photos
    let before = 0, after = 0
    await Promise.all([...used].map(name => {
      const preview = previews.get(name)!
      before += preview.size
      after += preview.bytes.length
      return writeFile(join(outDir, 'images', preview.path), preview.bytes)
    }))
    const mib = (size: number) => (size / 1024 ** 2).toFixed(1)
    console.log(`WebP 预览图 ${used.size} 张，${mib(before)} MiB → ${mib(after)} MiB，保留原图供放大查看。`)
  }

  return { plugin, buildEnd }
}
