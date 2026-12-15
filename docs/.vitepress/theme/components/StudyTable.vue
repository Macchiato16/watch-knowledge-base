<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ labels: string[] }>()
const full = ref(false)
const selected = ref(0)
const dimensionRows = props.labels[0] === '对比维度'
const columns = computed(() => Object.fromEntries(
  props.labels.map((_, i) => ['--column-' + i, !selected.value || !i || selected.value === i ? 'block' : 'none'])
))
function highlight(event: Event) {
  if (!full.value) return
  const row = (event.target as HTMLElement).closest('tbody tr')
  if (!row) return
  row.closest('tbody')?.querySelector('.marked')?.classList.remove('marked')
  row.classList.add('marked')
}
</script>

<template>
  <div class="study-table" :class="{ cards: !full }" :style="columns" @click="highlight">
    <div class="study-tools">
      <button :aria-pressed="!full" @click="full = false">分组阅读</button>
      <button :aria-pressed="full" @click="full = true">完整表格</button>
    </div>
    <div class="study-options">
      <span v-if="full">左右滑动查看各列，轻点可标记一行</span>
      <select v-else-if="!dimensionRows && labels.length > 2" v-model="selected" aria-label="按特征筛选">
        <option :value="0">全部特征</option>
        <option v-for="(label, i) in labels.slice(1)" :key="i" :value="i + 1">只看{{ label }}</option>
      </select>
    </div>
    <slot />
  </div>
</template>

<style>
.study-tools, .study-options { display: none }
@media (max-width: 767px) {
  .study-table { margin: 20px 0; font-size: calc(var(--reading-font-size) - 1px) }
  .study-tools { display: flex; border-radius: 12px; padding: 3px; background: var(--vp-c-bg-soft) }
  .study-tools button { flex: 1; min-height: 44px; border-radius: 10px }
  .study-tools [aria-pressed=true] { background: var(--vp-c-bg-elv); color: var(--vp-c-brand-1); font-weight: 600 }
  .study-options { display: block; color: var(--vp-c-text-2); font-size: .94em }
  .study-options select { width: 100%; min-height: 44px; color: var(--vp-c-brand-1); background: transparent; font: inherit; appearance: auto }
  .study-options span { display: block; margin: 10px 0 }
  .vp-doc .study-table table { margin: 8px 0; font-size: inherit }
  .vp-doc .study-table :is(th,td) { font-size: inherit; white-space: normal; overflow-wrap: anywhere }
  .vp-doc .study-table td code { font-size: .95em }
  .vp-doc .study-table:not(.cards) :is(td,th):first-child {
    position: sticky; left: 0; background: var(--vp-c-bg-soft); min-width: 102px; max-width: 120px; box-shadow: 1px 0 var(--vp-c-divider)
  }
  .vp-doc .study-table:not(.cards) td:not(:first-child) { min-width: 162px }
  .vp-doc .study-table:not(.cards) .marked td { background: var(--vp-c-brand-soft) }
  .vp-doc .study-table.cards :is(table,tbody,tr,td) {
    display: block; border: 0; background: transparent; width: auto; min-width: 0; padding: 0
  }
  .vp-doc .study-table.cards thead { display: none }
  .vp-doc .study-table.cards tbody tr:nth-child(n) { margin-bottom: 18px; background: none }
  .vp-doc .study-table.cards tr td { display: var(--column-display); padding: 9px 0; border-bottom: 1px solid var(--vp-c-divider); line-height: 1.78 }
  .vp-doc .study-table.cards tr td:first-child {
    padding: 8px 12px; background: var(--vp-c-bg-soft); border-radius: 7px;
    color: var(--vp-c-brand-1); font-weight: 600; border: none
  }
  .vp-doc .study-table.cards td:not(:first-child)::before {
    display: block; content: attr(data-label); color: var(--vp-c-text-2); font-size: .92em; margin-bottom: 2px
  }
  .vp-doc .study-table.cards tr td.brief:not(:first-child)::before { display: inline-block; min-width: 35%; margin-right: 12px }
  .vp-doc .study-table:not(.cards) .marked td:first-child { background: var(--vp-c-bg-soft); box-shadow: inset 3px 0 var(--vp-c-brand-1) }
}
</style>
