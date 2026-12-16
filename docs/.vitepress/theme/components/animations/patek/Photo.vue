<script setup lang="ts">
import { withBase } from 'vitepress'
import { framing } from './dials'
defineProps<{ src: string; label: string; focus?: number[] }>()
</script>

<template>
  <button
    class="pp-photo"
    :aria-label="'放大查看' + label"
    @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
  >
    <img :src="withBase(src)" :alt="label" loading="lazy" :style="focus ? framing(focus) : {}" />
  </button>
</template>
<style scoped>
button.pp-photo {
  display: block;
  width: 100%;
  aspect-ratio: 200/174;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  padding: 0;
  cursor: zoom-in;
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
