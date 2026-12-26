import { COMPACT_MAP, classifyAllPhotos, type CompactPhotoKind } from '../photoKinds'

export declare const data: Record<string, CompactPhotoKind>

export default {
  async load(): Promise<Record<string, CompactPhotoKind>> {
    // Keys are already encoded as extension-safe tokens (~p/~j/~e/~w) so build-time
    // watchPhotos.ts `.png` rewriting can never corrupt classification keys.
    const map = await classifyAllPhotos()
    const compact: Record<string, CompactPhotoKind> = {}
    for (const [key, kind] of Object.entries(map)) {
      compact[key] = COMPACT_MAP[kind]
    }
    return compact
  },
}
