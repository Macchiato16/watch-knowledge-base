<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { find, samples } from './recognition'
import Photo from '../animations/patek/Photo.vue'
import type { PhotoKind } from '../../composables/usePhotoKind'

// Each caption belongs to the actual photograph. A catalog reference uses its full front view.
type ExampleObject = {
  src: string
  alt?: string
  caption?: string
  name?: string
  note?: string
  reference?: string
  focus?: [number, number, number]
  kind?: PhotoKind
}
type Example = [source: string, name: string, note?: string, reference?: string] | ExampleObject
const props = defineProps<{ items?: Example[]; order?: string[]; lineup?: boolean }>()
const brand = useData().page.value.relativePath.split('/')[1]
// Keep related watches together without changing the indices used by the timeline and quiz.
function overviewRows() {
  const models = samples(brand)
  if (props.order) {
    const rank = new Map(props.order.map((id, i) => [id, i]))
    models.sort((a, b) => (rank.get(a.id) ?? models.length) - (rank.get(b.id) ?? models.length))
  }
  return models.map((row) => ({
    src: row.src,
    name: row.series,
    note: undefined,
    reference: row.id,
    url: row.url,
    focus: undefined as [number, number, number] | undefined,
    label: undefined as string | undefined,
    kind: undefined as PhotoKind | undefined,
  }))
}
const rows = props.items
  ? props.items.map((entry) => {
      if (!Array.isArray(entry)) {
        const caption = entry.caption || ''
        const parts = caption.split(' · ')
        const name = entry.name ?? (parts.length > 1 ? parts[0] : caption || entry.alt || '')
        const note = entry.note ?? (parts.length > 1 ? parts.slice(1).join(' · ') : undefined)
        return {
          src: entry.src,
          name,
          note,
          reference: entry.reference,
          url: undefined,
          focus: entry.focus,
          label: entry.alt || caption || name,
          kind: entry.kind,
        }
      }
      const [id, name, note, reference] = entry
      if (id.startsWith('/'))
        return { src: id, name, note, reference, url: undefined, focus: undefined, label: undefined, kind: undefined }
      const model = find(id)
      return {
        src: model.photo,
        name,
        note,
        reference: props.lineup ? id : undefined,
        url: model.url,
        focus: undefined,
        label: undefined,
        kind: undefined,
      }
    })
  : overviewRows()
</script>

<template>
  <div
    class="lesson-photos"
    :class="{ overview: !items || lineup }"
    :style="{ '--cols': rows.length % 3 === 0 ? 3 : Math.min(rows.length, 4) }"
  >
    <figure v-for="row in rows" :key="row.src">
      <Photo
        :src="row.src"
        :kind="row.kind"
        :focus="row.focus ?? ((!items || lineup) && brand === 'rolex' ? [50, 56, 1.39] : undefined)"
        :label="row.label || [row.name, row.reference, row.note].filter(Boolean).join(' ')"
      />
      <figcaption>
        <strong>{{ row.name }}</strong>
        <span v-if="row.reference && row.note" class="purpose">{{ row.note }}</span>
        <a v-if="row.url && (row.reference || row.note)" :href="withBase(row.url)">{{ row.reference || row.note }}</a>
        <span v-else-if="row.reference">{{ row.reference }}</span>
        <span v-else-if="row.note">{{ row.note }}</span>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.lesson-photos {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: 1em clamp(8px, 2vw, 16px);
  margin: 1.25em auto;
  max-width: 45em;
}
figure {
  margin: 0;
  min-width: 0;
}
.lesson-photos .pp-photo {
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border: 1px solid var(--vp-c-divider);
  max-width: 26em;
  margin: auto;
}
.lesson-photos .pp-photo[data-photo-kind='transparent'] {
  background: var(--reading-photo-neutral, var(--vp-c-bg-soft));
}
.overview .pp-photo {
  aspect-ratio: 1;
}
.lesson-photos.portraits {
  max-width: 30em;
}
.portraits .pp-photo {
  aspect-ratio: 8 / 9;
}
.portraits :deep(.pp-photo img) {
  object-fit: cover;
}
.wide .pp-photo {
  aspect-ratio: 1900 / 1262;
}
.landscape .pp-photo {
  aspect-ratio: 16 / 9;
}
figcaption {
  margin: 0.45em 0 0;
  font-size: max(14px, calc(var(--reading-font-size) - 1px));
  line-height: 1.55;
  text-align: center;
  overflow-wrap: anywhere;
  color: var(--vp-c-text-2);
}
.purpose {
  display: block;
  text-wrap: balance;
}
strong {
  display: block;
  color: var(--vp-c-text-1);
}
@media (max-width: 620px) {
  .lesson-photos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  figure:only-child,
  figure:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  figure:last-child:nth-child(odd):not(:only-child) {
    width: calc(50% - 5px);
    margin: auto;
  }
}
</style>
