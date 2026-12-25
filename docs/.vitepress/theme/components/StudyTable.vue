<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import StudyPanel from './StudyPanel.vue'

const props = defineProps<{ labels: string[] }>()
const desktop = ref(false)
let media: MediaQueryList
const updateWidth = () => {
  desktop.value = media.matches
}
onMounted(() => {
  media = window.matchMedia('(min-width: 768px)')
  updateWidth()
  media.addEventListener('change', updateWidth)
})
onBeforeUnmount(() => media.removeEventListener('change', updateWidth))
const preference = ref<boolean>()
const full = computed(() => preference.value ?? desktop.value)
const selected = ref(0)
const dimensionRows = props.labels[0] === '对比维度'
const columns = computed(() =>
  Object.fromEntries(
    props.labels.map((_, i) => [
      '--column-' + i,
      !selected.value || !i || selected.value === i ? 'block' : 'none'
    ])
  )
)
function highlight(event: Event) {
  if (!full.value || (event.target as HTMLElement).closest('button, a')) return
  const row = (event.target as HTMLElement).closest('tbody tr')
  if (!row) return
  const marked = row.classList.contains('marked')
  row.closest('tbody')?.querySelector('.marked')?.classList.remove('marked')
  if (!marked) row.classList.add('marked')
}
</script>

<template>
  <StudyPanel class="study-table" :title="labels[0] + '对照表'" v-slot="{ expanded, expand }">
    <div class="study-body" :class="{ cards: !full, expanded, simple: labels.length===2, 'dimension-rows': dimensionRows }" :style="columns" @click="highlight">
      <div class="study-bar">
        <div class="study-tools">
          <button :aria-pressed="!full" @click="preference = false">分组阅读</button>
          <button :aria-pressed="full" @click="preference = true">完整表格</button>
        </div>
        <div class="study-options">
          <span v-if="full">{{
            desktop ? '点击标记一行，再次点击取消' : '左右滑动查看各列，轻点可标记一行'
          }}</span>
          <select v-else-if="!dimensionRows && labels.length > 2" v-model="selected" aria-label="按特征筛选">
            <option :value="0">全部特征</option>
            <option v-for="(label, i) in labels.slice(1)" :key="i" :value="i + 1">只看{{ label }}</option>
          </select>
        </div>
        <button v-if="!expanded" class="study-expand" @click="expand">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5" />
          </svg>
          展开表格
        </button>
      </div>
      <div class="study-scroll"><slot /></div>
    </div>
  </StudyPanel>
</template>

<style>
  .study-table { margin: 20px 0; font-size: calc(var(--reading-font-size) - 1px) }
  .study-table .study-tools, .visual .study-tools { display: flex; border-radius: 12px; padding: 3px; background: var(--vp-c-bg-soft) }
  .study-tools button { flex: 1; min-height: 44px; border-radius: 10px }
  .study-tools [aria-pressed=true] { background: var(--vp-c-bg-elv); color: var(--vp-c-brand-1); font-weight: 600 }
  .study-options { display: block; color: var(--vp-c-text-2); font-size: .94em }
  .study-options select { width: 100%; min-height: 44px; color: var(--vp-c-brand-1); background: transparent; font: inherit; appearance: auto }
  .study-options span { display: block; margin: 10px 0 }
  .vp-doc .study-table table { margin: 8px 0; font-size: inherit }
  .vp-doc .study-table :is(th,td) { font-size: inherit; white-space: normal; overflow-wrap: anywhere }
  .vp-doc .study-table td code { font-size: .95em }
  .vp-doc .study-body:not(.cards) :is(td,th):first-child {
    position: sticky; left: 0; background: var(--vp-c-bg-soft); min-width: 102px; max-width: 120px; box-shadow: 1px 0 var(--vp-c-divider);
    white-space: normal; overflow-wrap: anywhere; text-wrap: balance
  }

  .vp-doc .study-body:not(.cards) .marked td { background: var(--vp-c-brand-soft) }
  .vp-doc .study-body.cards :is(table,tbody,tr,td) {
    display: block; border: 0; background: transparent; width: auto; min-width: 0; padding: 0
  }
  .vp-doc .study-body.cards thead { display: none }
  .vp-doc .study-body.cards tbody tr:nth-child(n) { margin-bottom: 18px; background: none }
  .vp-doc .study-body.cards tr td { display: var(--column-display); padding: 9px 0; border-bottom: 1px solid var(--vp-c-divider); line-height: 1.78 }
  .vp-doc .study-body.cards tr td:first-child {
    padding: 8px 12px; background: var(--vp-c-bg-soft); border-radius: 7px;
    color: var(--vp-c-brand-1); font-weight: 600; border: none
  }
  .vp-doc .study-body.cards td:not(:first-child)::before {
    display: block; content: attr(data-label); color: var(--vp-c-text-2); font-size: .92em; margin-bottom: 2px
  }
  .vp-doc .study-body.cards tr td.brief:not(:first-child)::before { display: inline-block; min-width: 35%; margin-right: 12px }
  .vp-doc .study-body:not(.cards) .marked td:first-child { background: var(--vp-c-bg-soft); box-shadow: inset 3px 0 var(--vp-c-brand-1) }
@media (max-width: 767px) {
  .vp-doc .study-body:not(.cards) td:not(:first-child) { min-width: 162px }
}
@media (min-width: 768px) {
  .study-table { margin-block: 26px }
  .study-bar { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 12px }
  .study-bar .study-tools button { flex: none; min-height: 36px }
  .study-options { flex: 1; min-width: 0 }
  .study-options select { max-width: 320px; cursor: pointer }
  .vp-doc .study-body:not(.cards) .study-scroll {
    overflow: auto; max-height: 68vh; border: 1px solid var(--vp-c-divider); border-radius: 10px
  }
  .vp-doc .study-body:not(.cards) table {
    display: table; margin: 0; width: 100%; border-collapse: separate; border-spacing: 0; overflow: visible
  }
  .vp-doc .study-body.expanded:not(.cards) .study-scroll { max-height: calc(90vh - 160px) }
  .vp-doc .study-body:not(.cards) :is(td,th) { border-width: 0 1px 1px 0; padding: 12px 14px; min-width: 138px; line-height: 1.7 }
  .vp-doc .study-body.dimension-rows:not(.cards) :is(td,th):first-child {
    width: calc(7em + 32px); min-width: calc(7em + 32px); max-width: none
  }
  .vp-doc .study-body:not(.cards) th { position: sticky; top: 0; z-index: 2; background: var(--vp-c-bg-soft) }
  .vp-doc .study-body:not(.cards) :is(th,td):last-child { border-right: 0 }
  .vp-doc .study-body:not(.cards) tbody tr:last-child td { border-bottom: 0 }
  .vp-doc .study-body:not(.cards) th:first-child { z-index: 3 }
  .vp-doc .study-body:not(.cards) tbody tr { cursor: pointer }
  .vp-doc .study-body:not(.cards) tbody tr:hover { background: var(--vp-c-brand-soft) }
  .vp-doc .study-body.cards tbody { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 22px }
  .vp-doc .study-body.cards.expanded tbody { grid-template-columns: repeat(auto-fit,minmax(min(360px,100%),1fr)) }
}
.vp-doc .study-body.cards.simple tr td:first-child { background: none; padding:0; color: var(--vp-c-brand-1) }
.vp-doc .study-body.cards.simple tr td:not(:first-child)::before { display:none }
.vp-doc .study-body.cards.simple tr td:not(:first-child) { padding:6px 0 12px }
.vp-doc .study-body.cards.simple tr:has(td:nth-child(2).brief) { display:flex; gap:8px; flex-wrap:wrap; align-items:baseline; justify-content:space-between; border-bottom:1px solid var(--vp-c-divider) }
.vp-doc .study-body.cards.simple tr td.brief:nth-child(2) { border:0; display:block }
</style>
