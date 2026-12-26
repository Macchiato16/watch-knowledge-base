<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { framing } from './animations/patek/dials'
import type { Frame, Position } from './modelCompare'
const props = defineProps<{
  frame: Frame
  target?: Position
  zoom?: number
  marks?: Position[]
  alt: string
  hideMark?: boolean
}>()
const lens = computed(() => {
  const z = props.zoom ?? (props.target ? 2.15 : 1)
  const [x, y] = props.target ?? [100, 87]
  // Keep the lens inside the source frame near a case edge.
  const shift = (v: number) => Math.min(50 * (z - 1), Math.max(-50 * (z - 1), (50 - v) * z))
  const dx = shift(x / 2),
    dy = shift(y / 1.74)
  return {
    transform: 'translate(' + dx + '%,' + dy + '%) scale(' + z + ')',
    x: 50 + (x / 2 - 50) * z + dx,
    y: 50 + (y / 1.74 - 50) * z + dy,
  }
})
</script>
<template>
  <span class="focus-frame">
    <span class="focus-lens" :style="{ transform: lens.transform }">
      <img
        data-no-zoom
        :src="withBase(frame.src)"
        draggable="false"
        :style="framing(frame.crop)"
        :alt="alt"
        loading="lazy"
      />
    </span>
    <i v-if="target && !hideMark" class="focus-ring" :style="{ left: lens.x + '%', top: lens.y + '%' }"></i>
    <i
      v-for="([x, y], i) in marks"
      :key="i"
      class="focus-ring screw"
      :style="{ left: x / 2 + '%', top: y / 1.74 + '%' }"
    ></i>
    <slot />
  </span>
</template>
<style scoped>
.focus-frame,
.focus-lens {
  display: block;
  position: relative;
  width: 100%;
  overflow: hidden;
}
.focus-frame {
  isolation: isolate;
  aspect-ratio: 200/174;
  border-radius: 10px;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
}
.focus-lens {
  height: 100%;
  transition: transform 0.32s ease;
}
.focus-frame .focus-lens img {
  display: block;
  object-fit: contain;
  width: 100%;
  height: 100%;
  max-width: none;
  margin: 0;
  border-radius: 0;
  cursor: inherit;
  pointer-events: none;
}
.focus-ring {
  pointer-events: none;
  position: absolute;
  width: 22%;
  aspect-ratio: 1;
  border: 2px solid #ffcf54;
  box-shadow:
    0 0 0 1px #281e10,
    inset 0 0 0 1px #281e10;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.screw {
  width: 7.2%;
  border-width: 1.5px;
}
@media (prefers-reduced-motion: reduce) {
  .focus-lens {
    transition: none;
  }
}
</style>
