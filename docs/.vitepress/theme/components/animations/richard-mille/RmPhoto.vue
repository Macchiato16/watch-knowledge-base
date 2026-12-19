<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { framing } from '../patek/dials'
import { photo, point, type Focus, type Target } from './comparison'
const props = defineProps<{
  model: string
  focus?: Focus
  zoom?: number
  darkCase?: boolean
  limited?: boolean
  marks?: Target[]
  alt?: string
  hideMark?: boolean
}>()
const frame = computed(() => photo(props.model, props.focus, props.darkCase, props.limited))
const target = computed(() => point(props.model, props.focus, props.darkCase))
const lens = computed(() => {
  const z = props.zoom ?? (target.value ? 2.15 : 1)
  const [x, y] = target.value ?? [100, 87]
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
  <span class="rm-frame">
    <span class="rm-lens" :style="{ transform: lens.transform }">
      <img
        data-no-zoom
        :src="withBase(frame.src)"
        draggable="false"
        :style="framing(frame.crop)"
        :alt="alt ?? 'RM ' + model + (focus === 'back' ? ' 表背' : ' 腕表')"
        loading="lazy"
      />
    </span>
    <i v-if="target && !hideMark" class="rm-ring" :style="{ left: lens.x + '%', top: lens.y + '%' }"></i>
    <i
      v-for="([x, y], i) in marks"
      :key="i"
      class="rm-ring screw"
      :style="{ left: x / 2 + '%', top: y / 1.74 + '%' }"
    ></i>
    <slot />
  </span>
</template>
<style scoped>
.rm-frame,
.rm-lens {
  display: block;
  position: relative;
  width: 100%;
  overflow: hidden;
}
.rm-frame {
  isolation: isolate;
  aspect-ratio: 200/174;
  border-radius: 10px;
  background: #fff;
}
.rm-lens {
  height: 100%;
  transition: transform 0.32s ease;
}
.rm-frame .rm-lens img {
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
.rm-ring {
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
  .rm-lens {
    transition: none;
  }
}
</style>
