<script lang="ts">
export type Step = { name: string; title: string; options: [string, string][] }
export type Profile = [string, number, number, number, number]
</script>
<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from './FocusPhoto.vue'
import type { Frame } from './modelCompare'
import './animations/patek/reader.css'
const props = defineProps<{
  brand: string
  anchor: string
  steps: Step[]
  profiles: Profile[]
  dials: Record<string, Frame>
  guide: (id: string) => string
  hint: (id: string, answers: number[]) => string
  sample?: (id: string, step: number, i: number) => Frame
  photo?: (id: string, answers: number[]) => Frame
  refine?: (ids: string[]) => ((id: string) => string) | undefined
}>()
const { steps, profiles } = props
const total = new Set(profiles.map((p) => p[0])).size
const answers = ref(steps.map(() => -1)),
  step = ref(0)
const selected = ref<string[]>([])
const expanded = ref(false),
  comparing = ref(false)
const panel = ref<HTMLElement>(),
  results = ref<HTMLElement>(),
  comparison = ref<HTMLElement>()
const options = computed(() => steps[step.value].options)
function matched(filter: number[]) {
  return [
    ...new Set(profiles.filter((p) => filter.every((v, k) => v < 0 || p[k + 1] === v)).map((p) => p[0])),
  ]
}
const candidates = computed(() => matched(answers.value))
const refinement = ref('')
const groups = computed(() => {
  const list = candidates.value
  const groupBy = list.length > 1 ? props.refine?.(list) : undefined
  const map = new Map<string, string[]>()
  if (groupBy) {
    for (const id of list) {
      const name = groupBy(id)
      map.set(name, [...(map.get(name) ?? []), id])
    }
  }
  return map
})
const ids = computed(() => groups.value.get(refinement.value) ?? candidates.value)
function count(i: number) {
  const probe = answers.value.slice()
  probe[step.value] = i
  return matched(probe).length
}
const visible = computed(() => (expanded.value ? ids.value : ids.value.slice(0, 4)))
function jump(el?: HTMLElement) {
  el?.scrollIntoView({ block: 'start' })
}
function refine(name = '') {
  refinement.value = name
  expanded.value = comparing.value = false
  selected.value = ids.value.length <= 3 ? ids.value.slice(0, 2) : []
}
async function choose(i: number) {
  answers.value[step.value] = i
  refine()
  const next = answers.value.indexOf(-1)
  if (next >= 0) step.value = next
  await nextTick()
  if (next === -1) jump(results.value)
  else if (panel.value && panel.value.getBoundingClientRect().top < 65) jump(panel.value)
}
function reset() {
  answers.value.fill(-1)
  refinement.value = ''
  step.value = 0
  selected.value = []
  expanded.value = comparing.value = false
  jump(panel.value)
}
function toggle(id: string) {
  selected.value = selected.value.includes(id)
    ? selected.value.filter((v) => v !== id)
    : [...selected.value.slice(-1), id]
  comparing.value = false
}
async function compare() {
  comparing.value = true
  await nextTick()
  jump(comparison.value)
}
</script>
<template>
  <section :id="anchor" class="pp-lab pp-stack filter-watches" ref="panel" :aria-label="brand + '看图筛选'">
    <div class="pp-between">
      <strong aria-live="polite">符合 {{ ids.length }} / {{ total }} 款</strong
      ><button @click="reset">重置筛选</button>
    </div>
    <div class="steps">
      <button v-for="(s, i) in steps" :key="s.name" :aria-pressed="step === i" @click="step = i">
        {{ i + 1 }} {{ s.name
        }}<small>{{ answers[i] === -1 ? '待选' : s.options[answers[i]]?.[0] || '已跳过' }}</small>
      </button>
    </div>
    <strong>{{ steps[step].title }}</strong>
    <div class="options" :class="{ many: options.length > 4 }">
      <button
        v-for="([name, id], i) in options"
        :key="name"
        :aria-pressed="answers[step] === i"
        :disabled="!count(i)"
        @click="choose(i)"
      >
        <FocusPhoto :frame="sample?.(id, step, i) ?? dials[id]" alt="" />
        {{ name }}<small>{{ count(i) }} 款</small>
      </button>
    </div>
    <slot name="step" :step="step" />
    <div class="pp-row">
      <button @click="choose(-2)">看不清，跳过</button
      ><button @click="jump(results)">看 {{ ids.length }} 款结果 ↓</button>
    </div>
    <div ref="results" class="pp-between">
      <strong>候选型号 · {{ ids.length }}</strong
      ><button v-if="ids.length > 1" :disabled="selected.length !== 2" @click="compare">
        两款对照 {{ selected.length }} / 2
      </button>
    </div>
    <div v-if="groups.size > 1" class="pp-row refinements" role="group" aria-label="按细节缩小范围">
      <button :aria-pressed="!refinement" @click="refine()">全部 {{ candidates.length }} 款</button>
      <button
        v-for="[name, matches] of groups"
        :key="name"
        :aria-pressed="refinement === name"
        @click="refine(name)"
      >
        {{ name }} · {{ matches.length }}
      </button>
    </div>
    <small v-if="ids.length > 1"
      >点图选两款，点型号进图鉴。{{
        selected.length ? '已选 ' + selected.join('、').toUpperCase() : ''
      }}</small
    >
    <slot name="note" :answers="answers" />
    <div class="candidates">
      <div v-for="id in visible" :key="id" class="card">
        <button
          v-if="ids.length > 1"
          :aria-label="'选择 ' + id"
          :aria-pressed="selected.includes(id)"
          @click="toggle(id)"
        >
          <FocusPhoto :frame="photo?.(id, answers) ?? dials[id]" alt="" /><span class="badge">{{
            selected.includes(id) ? '✓' : '+'
          }}</span>
        </button>
        <a v-else :href="withBase(guide(id))"
          ><FocusPhoto :frame="photo?.(id, answers) ?? dials[id]" :alt="id"
        /></a>
        <div>
          <a :href="withBase(guide(id))">{{ id.toUpperCase() }} ↗</a><small>{{ hint(id, answers) }}</small>
        </div>
      </div>
    </div>
    <button v-if="ids.length > 4" @click="expanded = !expanded">
      {{ expanded ? '收起候选' : '展开其余 ' + (ids.length - 4) + ' 款' }}
    </button>
    <div v-if="expanded || !answers.includes(-1)" class="pp-row">
      <button @click="reset">重新筛选</button
      ><button v-if="selected.length === 2" @click="compare">对比所选两款</button>
    </div>
  </section>
  <div ref="comparison" class="destination"><slot v-if="comparing" :ids="selected" /></div>
</template>
<style scoped>
.filter-watches,
.destination,
.pp-between {
  scroll-margin-top: 90px;
}
.steps,
.options,
.card,
.candidates {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}
.steps {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
}
.filter-watches .steps button,
.filter-watches .options button {
  padding: 5px 3px;
}
.options .focus-frame {
  max-width: 162px;
  margin: 0 auto 6px;
}
.options.many {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.card {
  align-items: center;
  grid-template-columns: 86px minmax(0, 1fr);
}
.filter-watches .card button {
  position: relative;
  padding: 4px;
}
.badge {
  position: absolute;
  right: 1px;
  bottom: 1px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  border-radius: 15px;
  width: 23px;
  line-height: 23px;
}
@container (max-width:540px) {
  .candidates {
    grid-template-columns: 1fr;
  }
}
@container (min-width:560px) {
  .options:has(> :nth-child(4)),
  .options.many {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
