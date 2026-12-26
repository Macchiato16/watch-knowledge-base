<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { framing } from './dials'
import type { Highlight } from './courseQuestions'
import { getPhotoKind, type PhotoKind } from '../../../composables/usePhotoKind'

const props = defineProps<{
  src: string
  label: string
  focus?: number[]
  highlights?: Highlight[]
  kind?: PhotoKind
}>()

const photoKind = computed(() => getPhotoKind(props.src, props.kind))
</script>

<template>
  <button
    class="pp-photo"
    :data-photo-kind="photoKind"
    :data-photo-kind-override="props.kind || undefined"
    :aria-label="'放大查看' + label"
    @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
  >
    <img
      :src="withBase(src)"
      :alt="label"
      :data-photo-kind="photoKind"
      :data-photo-kind-override="props.kind || undefined"
      loading="lazy"
      :style="focus ? framing(focus) : {}"
    />
    <span
      v-for="([x, y, diameter = 32], i) in highlights"
      :key="i"
      aria-hidden="true"
      class="highlight"
      :style="{ left: x / 2 + '%', top: y / 1.74 + '%', width: diameter / 2 + '%' }"
    />
  </button>
</template>
<style scoped>
button.pp-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 200/174;
  overflow: hidden;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 10px;
  padding: 0;
  cursor: zoom-in;
}
button.pp-photo[data-photo-kind='transparent'] {
  background: var(--reading-photo-neutral, var(--vp-c-bg-soft));
}
.highlight {
  position: absolute;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 2px solid #ffcf54;
  box-shadow: 0 0 0 1px #281e10, inset 0 0 0 1px #281e10;
  pointer-events: none;
}
.pp-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
  border-radius: 0;
  box-shadow: none;
  transition: transform 0.3s ease;
}
@media (prefers-reduced-motion: reduce) {
  .pp-photo img {
    transition: none;
  }
}
</style>
