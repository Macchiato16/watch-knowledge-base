<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { comparisons } from './comparisons'

const props = defineProps<{ lesson: string }>()
const lesson = computed(() => comparisons[props.lesson])
const pair = ref(false)
const zoom = ref(false)
const chosen = ref([0, 1])
const visible = computed(() => {
  const items = lesson.value.items
  return pair.value ? chosen.value.map(index => items[index]) : items
})
function viewImage(event: MouseEvent) {
  // Keyboard activation lands on the button. Forward it to the site image viewer.
  const button = event.currentTarget as HTMLButtonElement
  button.querySelector('img')?.click()
}

function select(side: number, event: Event) {
  const index = Number((event.target as HTMLSelectElement).value)
  if (chosen.value[1 - side] === index) chosen.value.reverse()
  else chosen.value[side] = index
}
</script>

<template>
  <section class="visual" :aria-label="lesson.title">
    <strong>{{ lesson.title }}</strong>
    <div class="hint">{{ lesson.note }}</div>
    <div class="study-tools">
      <button :aria-pressed="!pair" @click="pair = false">全部看图</button>
      <button :aria-pressed="pair" @click="pair = true">两款并排</button>
    </div>
    <div class="switch">
      <button :aria-pressed="!zoom" @click="zoom = false">整体</button>
      <button :aria-pressed="zoom" @click="zoom = true">观察细节</button>
    </div>
    <div class="gallery">
      <div v-for="([name, model, file, detail, x, y, scale], side) in visible" :key="side">
        <select v-if="pair" :aria-label="side ? '右侧示例' : '左侧示例'" :value="chosen[side]" @change="select(side, $event)">
          <option v-for="([name], i) in lesson.items" :key="i" :value="i">{{ name }}</option>
        </select>
        <b v-if="!pair">{{ name }}</b>
        <div class="model">{{ model }}</div>
        <button class="photo" :aria-label="'放大查看' + model" @click.self="viewImage">
          <img loading="lazy" :alt="model + ' · ' + name" :src="withBase('/images/general/' + lesson.folder + '/' + file)"
            :style="zoom ? {objectFit:'cover', transform:'scale(' + scale + ') translate(' + (50 - x) + '%, ' + (50 - y) + '%)'} : {}" />
        </button>
        <div class="detail">{{ detail }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.visual { display: none }
@media (max-width: 767px) {
  .visual { display: block; margin: 24px 0; font-size: var(--reading-font-size); line-height: 1.65 }
  .hint, .model { font-size: .88em; color: var(--vp-c-text-2); margin: 6px 0 12px }
  .switch { display: flex; gap: 16px; margin-bottom: 12px; border-bottom: 1px solid var(--vp-c-divider) }
  .switch button { min-height: 44px; font-size: .92em }
  .switch [aria-pressed=true] { color: var(--vp-c-brand-1); border-bottom: 2px solid currentColor }
  .gallery { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 18px 12px }
  @supports (grid-template-rows: subgrid) {
    .gallery > div { display: grid; grid-template-rows: subgrid; grid-row: span 4; row-gap: 4px }
  }
  .model { margin: 0; font-size: .84em }
  select { width: 100%; appearance: auto; min-height: 44px; font: inherit; background: var(--vp-c-bg-soft); padding: 4px; border-radius: 6px }
  .photo { overflow: hidden; border-radius: 10px; background: white; width: 100%; aspect-ratio: 1; cursor: zoom-in; position: relative }
  .photo img { width: 100%; height: 100%; object-fit: contain; position: absolute; inset: 0 }
  .photo::after { content: '＋'; position: absolute; right: 4px; bottom: 4px; background: #ffffffdc; color: #25415c; border-radius: 50%; width: 24px; pointer-events: none }
  .detail { font-size: .9em; color: var(--vp-c-brand-1) }
}
</style>
