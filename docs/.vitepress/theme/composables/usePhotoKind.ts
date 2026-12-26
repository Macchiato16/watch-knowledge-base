import { data as compactPhotoKinds } from '../photoKinds.data'

export type PhotoKind = 'studio' | 'transparent' | 'scene' | 'evidence'

const EXPAND: Record<string, PhotoKind> = {
  s: 'studio',
  t: 'transparent',
  n: 'scene',
  e: 'evidence',
}

/**
 * Matches photoKinds.ts `toPhotoLookupKey` so SSR and client lookup keys are identical
 * and immune to watchPhotos.ts `.png.<12hex>.webp` preview rewriting.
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

export function getPhotoKind(
  src: string | null | undefined,
  explicit?: PhotoKind
): PhotoKind {
  if (explicit) return explicit
  const key = toPhotoLookupKey(src)
  const code = compactPhotoKinds[key]
  return (code && EXPAND[code]) || 'scene'
}

const MAT_SELECTOR = [
  '.pp-photo',
  '.frame',
  '.photo',
  '.focus-frame',
  '.stage',
  '.quizPic',
  '.position-photo',
  '.watch',
  '.thumb',
  '.cover',
].join(', ')

export function tagPhotoElement(img: HTMLImageElement, explicit?: PhotoKind): PhotoKind {
  // Never mutate lightbox images; ImageViewer owns its own filter & neutral mat.
  if (img.closest('.iv-overlay')) {
    return (img.dataset.photoKind as PhotoKind | undefined) ?? getPhotoKind(img.getAttribute('src') || img.currentSrc || img.src)
  }

  const override = (explicit || img.dataset.photoKindOverride) as PhotoKind | undefined
  const src = img.getAttribute('src') || img.currentSrc || img.src

  if (!override && img.dataset.photoKind && img.dataset.photoSrc === src) {
    return img.dataset.photoKind as PhotoKind
  }

  const kind = override ?? getPhotoKind(src)
  if (img.dataset.photoKind !== kind) {
    img.dataset.photoKind = kind
  }
  if (img.dataset.photoSrc !== src) {
    img.dataset.photoSrc = src
  }
  const container = img.closest<HTMLElement>(MAT_SELECTOR)
  if (container && !container.closest('.iv-overlay') && container.dataset.photoKind !== kind) {
    container.dataset.photoKind = kind
  }
  return kind
}

export function applyPhotoKindsInDom(
  root: ParentNode | null = typeof document !== 'undefined' ? document : null
) {
  if (!root) return
  if (root instanceof HTMLImageElement) {
    if (root.closest('.vp-doc, .watch-brief') && !root.closest('.iv-overlay')) {
      tagPhotoElement(root)
    }
    return
  }
  const imgs = root.querySelectorAll<HTMLImageElement>('.vp-doc img, .watch-brief img')
  for (const img of imgs) {
    if (img.closest('.iv-overlay')) continue
    tagPhotoElement(img)
  }
}

export function applyPhotoKindsToSubtree(node: Node) {
  if (!(node instanceof Element)) return
  if (node.closest('.iv-overlay')) return
  if (node instanceof HTMLImageElement) {
    if (node.closest('.vp-doc, .watch-brief')) tagPhotoElement(node)
    return
  }
  if (!node.closest('.vp-doc, .watch-brief') && !node.querySelector('.vp-doc, .watch-brief')) return
  const imgs = node.querySelectorAll<HTMLImageElement>('img')
  for (const img of imgs) {
    if (img.closest('.iv-overlay')) continue
    if (img.closest('.vp-doc, .watch-brief')) tagPhotoElement(img)
  }
}
