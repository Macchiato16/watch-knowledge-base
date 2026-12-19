<script setup lang="ts">
import { computed, ref, defineAsyncComponent } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from './StudyPanel.vue'
import { comparisons, type Lesson } from './comparisons'

import type { ComparisonSet } from './modelCompare'

const ModelCompare = defineAsyncComponent(() => import('./ModelCompare.vue'))
const props = defineProps<{ lesson?: string; study?: Lesson; collection?: ComparisonSet }>()
const lesson = computed(() => props.study ?? comparisons[props.lesson!])
const pair = ref(false)
const zoom = ref(false)
const magnification = ref(1)
function showDetail(detail: boolean) {
  zoom.value = detail
  magnification.value = 1
}

// Scale all examples together, keeping each watch's feature inside the frame.
function framing(x: number, y: number, preset: number, crop?: number[]) {
  if (crop) {
    const [cx, cy, base] = crop
    const scale = (zoom.value ? preset : 1) * magnification.value
    const dx = (50 - cx) * base + (zoom.value ? 50 - x : 0)
    const dy = (50 - cy) * base + (zoom.value ? 50 - y : 0)
    return { transform: `scale(${scale}) translate(${dx}%, ${dy}%) scale(${base})` }
  }
  if (!zoom.value && magnification.value === 1) return {}
  const scale = (zoom.value ? preset : 1) * magnification.value
  const limit = 50 * (1 - 1 / scale)
  const shift = (value: number) => (zoom.value ? Math.max(-limit, Math.min(limit, 50 - value)) : 0)
  return {
    objectFit: zoom.value ? ('cover' as const) : ('contain' as const),
    transform: `scale(${scale}) translate(${shift(x)}%, ${shift(y)}%)`
  }
}
const focus = ref(0)
const gmtFeatures = ['表圈与指针', '表冠与日历', '表带与材质']
const gmtNotes = [
  ['红蓝圈 · 红针','蓝黑圈 · 蓝针','灰黑圈 · 绿针','绿黑圈 · 绿针','棕黑圈 · 玫瑰金针','棕黑圈 · 玫瑰金针'],
  ['右冠右历','右冠右历','右冠右历','左冠左历','右冠右历','右冠右历'],
  ['蚝式钢五珠带','蚝式钢五珠带','蚝式钢五珠带','蚝式钢板带','间金板带','玫瑰金板带']
]
const feature = ref(-1)
const examples = computed(() => {
  return lesson.value.views?.[feature.value]?.items ?? lesson.value.items
})
function selectFeature(i:number){
 const names = chosen.value.map(index => examples.value[index][0])
 feature.value=i
 // Match by caption if the same example is present in another gallery.
 const next = names.map(name => examples.value.findIndex(item => item[0] === name))
 for (const side of [0,1]) {
   if (next[side] < 0) next[side] = next[1-side] === 0 ? 1 : 0
 }
 chosen.value=next
 showDetail(i>=0)
}
const chosen = ref([0, 1])
const visible = computed(() => {
  const items = examples.value.map((item, i) => {
    if (!lesson.value.gmt) return item
    const crown = focus.value === 1
    const strap = focus.value === 2
    const record = [...item] as typeof item
    record[3] = gmtNotes[focus.value][i]
    record[4] = crown ? (i === 3 ? 30 : 70) : 50
    record[5] = strap ? 80 : 50
    record[6] = crown ? 2.7 : strap ? 2 : 1.75
    return record
  })
  return pair.value ? chosen.value.map((index) => items[index]) : items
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
  <ModelCompare v-if="collection" :collection="collection" />
  <StudyPanel v-else class="visual" :title="lesson.title" v-slot="{ expanded, expand }">
    <section :class="{ pair, expanded }" :aria-label="lesson.title">
      <div class="heading">
        <strong v-if="!expanded">{{ lesson.title }}</strong>
        <button v-if="!expanded" class="study-expand" @click="expand">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" />
          </svg>
          展开对照
        </button>
      </div>
      <div class="hint">{{ lesson.note }}</div>
      <div class="controls">
        <div v-if="!lesson.fixedPair" class="study-tools">
          <button :aria-pressed="!pair" @click="pair = false">全部看图</button>
          <button :aria-pressed="pair" @click="pair = true">两款并排</button>
        </div>
        <div class="switch">
          <button :aria-pressed="!zoom" @click="showDetail(false)">整体</button>
          <button :aria-pressed="zoom" @click="showDetail(true)">观察细节</button>
        </div>
        <label class="magnify">
          同步放大
          <input type="range" min="1" max="2.5" step="0.1" v-model.number="magnification" />
          <output>{{ magnification.toFixed(1) }}×</output>
        </label>
      </div>
      <div v-if="lesson.gmt" class="features">
        <button v-for="(label,i) in gmtFeatures" :key="label" :aria-pressed="focus === i" @click="focus=i;showDetail(true)">{{ label }}</button>
      </div>
      <div v-if="lesson.views" class="features pp-features">
        <button :aria-pressed="feature === -1" @click="selectFeature(-1)">
          原图组
        </button>
        <button v-for="(view,i) in lesson.views" :key="view.label" :aria-pressed="feature===i" @click="selectFeature(i)">{{view.label}}</button>
      </div>
      <div class="gallery" :class="{two:visible.length===2,four:visible.length===4}">
        <div v-for="([name, model, file, detail, x, y, scale, crop], side) in visible" :key="side">
          <select
            v-if="pair"
            :aria-label="side ? '右侧示例' : '左侧示例'"
            :value="chosen[side]"
            @change="select(side, $event)"
          >
            <option v-for="([name], i) in examples" :key="i" :value="i">{{ name }}</option>
          </select>
          <b v-if="!pair">{{ name }}</b>
          <div class="model" :class="{ empty: crop && !model }">{{ model }}
            <div v-if="lesson.views?.[feature]?.label==='尺寸比例'" class="ruler" :style="{width:name.includes('45')?'100%':'88.89%'}"></div>
          </div>
          <button class="photo" :class="{front:crop}" :aria-label="'放大查看' + (model || name)" @click.self="viewImage">
            <img
              loading="lazy"
              :alt="model + ' · ' + name"
              :src="withBase(file.startsWith('/') ? file : '/images/general/' + lesson.folder + '/' + file)"
              :style="framing(x, y, scale, crop)"
            />
          </button>
          <div v-if="detail" class="detail">{{ detail }}</div><div v-else></div>
        </div>
      </div>
    </section>
  </StudyPanel>
</template>

<style scoped>
.magnify { display: none }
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
  .model.empty { min-height: 0; height: 0 }
  .photo.front { aspect-ratio: 200/174 }
  .photo img { width: 100%; height: 100%; object-fit: contain; position: absolute; inset: 0 }
  .photo::after { content: '＋'; position: absolute; right: 4px; bottom: 4px; background: #ffffffdc; color: #25415c; border-radius: 50%; width: 24px; pointer-events: none }
  .detail { font-size: .9em; color: var(--vp-c-brand-1) }
@media (min-width: 768px) {
  .visual { margin: 30px 0 }
  section:not(.expanded) { border-block: 1px solid var(--vp-c-divider); padding: 18px 0 24px }
  .heading, .controls { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap }
  .heading strong { font-size: 1.22em }
  .hint { max-width: 54em; margin: 8px 0 16px; font-size: .94em }
  .controls { margin-bottom: 18px }
  .controls .study-tools button { flex: none }
  .switch { margin: 0 auto 0 6px; border: 0; gap: 14px }
  .switch button { flex: none; min-height: 36px; font-size: 14px; border-bottom: 2px solid transparent }
  .switch [aria-pressed=true] { border-color: currentColor }
  .magnify { display: flex; align-items: center; gap: 10px; font-size: 14px; color: var(--vp-c-text-2) }
  .magnify input { appearance: auto; width: clamp(80px, 9vw, 148px); cursor: pointer; accent-color: var(--vp-c-brand-1) }
  .magnify output { min-width: 3em; color: var(--vp-c-brand-1); font-variant-numeric: tabular-nums }
  .gallery { grid-template-columns: repeat(3, minmax(0,1fr)); gap: 26px 18px }
  .pair .gallery { grid-template-columns: repeat(2,minmax(0,1fr)); max-width: min(1200px, 110vh); margin-inline: auto }
  .expanded:not(.pair) .gallery:has(> :nth-child(6)) { grid-template-columns: repeat(6,minmax(0,1fr)) }
  .model { margin-bottom: 5px; font-size: .9em }
  .detail { margin-top: 6px; color: var(--vp-c-text-2); line-height: 1.7 }
  .photo { outline: 1px solid var(--vp-c-divider); outline-offset: -1px }
  .photo:hover { outline-color: var(--vp-c-brand-1) }
  .photo::after { right: 8px; bottom: 8px; width: 28px; line-height: 28px }
  select { padding-inline: 12px; color: var(--vp-c-brand-1); font-weight: 600; cursor: pointer }
}
@media (min-width: 768px) and (max-width: 1150px) {
  .expanded:not(.pair) .gallery:has(> :nth-child(6)) { grid-template-columns: repeat(3,minmax(0,1fr)) }
}
.features { display:flex; gap:16px; margin: 8px 0 16px; font-size:.88em }
.features button { min-height: 40px; border-bottom: 2px solid transparent }
.features button[aria-pressed=true] { color: var(--vp-c-brand-1); border-color:currentColor; font-weight:600 }
.gallery > div { min-width:0; overflow-wrap:anywhere }
.gallery.two { grid-template-columns: repeat(2,minmax(0,1fr)) }
@media(min-width:768px) {
  .gallery.four { grid-template-columns: repeat(2,minmax(0,1fr)) }
  .expanded .gallery.four { grid-template-columns:repeat(4,minmax(0,1fr)) }
}
.pp-features{flex-wrap:wrap;gap:6px 14px}
.pp-features button{min-height:44px}
.ruler{height:8px;border:1px solid var(--vp-c-brand-1);border-top:none}
</style>
