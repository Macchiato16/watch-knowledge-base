<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { dials } from './patek/dials'
import FocusPhoto from '../FocusPhoto.vue'
import { clues, guide } from './patek/compareData'
import PatekCompare from './patek/PatekCompare.vue'
import './patek/reader.css'

type Choice = [name: string, sample: string]
type Step = { name: string; title: string; options: Choice[] }
const steps: Step[] = [
  {
    name: '壳形',
    title: '看表壳两侧和盘面纹路，哪张最接近？',
    options: [
      ['双耳横纹', '5711'],
      ['双耳波浪纹', '7118'],
      ['圆角方壳', '5821'],
      ['格纹手雷', '5167'],
    ],
  },
  {
    name: '盘面',
    title: '看得到哪些指针或显示？',
    options: [
      ['双针无日历', '5810'],
      ['三针右侧日期', '5711'],
      ['三针下方日期', '7118'],
      ['两地时', '5164'],
      ['累计计时盘', '5980'],
      ['月相', '5726'],
      ['三针无日历', '5268'],
    ],
  },
  {
    name: '侧键',
    title: '忽略表冠和小校正孔，凸出的按键在哪一侧？',
    options: [
      ['无按键', '5167'],
      ['仅左侧', '5164'],
      ['仅右侧', '5968'],
      ['左右都有', '5990'],
    ],
  },
  {
    name: '表圈',
    title: '表圈是否镶石？看不清时可以跳过。',
    options: [
      ['素圈', '7118'],
      ['镶石', '7010'],
    ],
  },
]
// Each row describes one compatible set of features, including jewellery versions.
type Profile = [id: string, shape: number, face: number, buttons: number, bezel: number]
const profiles: Profile[] = [
  ['5711', 0, 1, 0, 0],
  ['5711', 0, 1, 0, 1],
  ['5811', 0, 1, 0, 0],
  ['5811', 0, 1, 0, 1],
  ['5810', 0, 0, 0, 0],
  ['5712', 0, 5, 0, 0],
  ['5726', 0, 5, 0, 0],
  ['5740', 0, 5, 0, 0],
  ['5980', 0, 4, 2, 0],
  ['5980', 0, 4, 2, 1],
  ['5990', 0, 3, 3, 0],
  ['5990', 0, 4, 3, 0],
  ['5990', 0, 3, 3, 1],
  ['5990', 0, 4, 3, 1],
  ['7010', 1, 1, 0, 1],
  ['7118', 1, 2, 0, 0],
  ['7118', 1, 2, 0, 1],
  ['7118', 1, 6, 0, 1],
  ['5821', 2, 1, 0, 0],
  ['7128', 2, 1, 0, 0],
  ['5822', 2, 5, 0, 0],
  ['5167', 3, 1, 0, 0],
  ['5168', 3, 1, 0, 0],
  ['5164', 3, 3, 1, 0],
  ['5261', 3, 5, 0, 0],
  ['5968', 3, 4, 2, 0],
  ['5067', 3, 1, 0, 1],
  ['5068', 3, 1, 0, 1],
  ['5069', 3, 1, 0, 1],
  ['5267', 3, 1, 0, 1],
  ['5268', 3, 1, 0, 1],
  ['5268', 3, 6, 0, 1],
  ['5269', 3, 3, 0, 0],
  ['5269', 3, 3, 0, 1],
]
const noDate: Record<string, { src: string; crop: number[] }> = {
  '5268': {
    src: '/images/brands/patek-philippe/aquanaut-luce-modern/patek-5268-461g-001-high-jewelry.jpg',
    crop: [50, 50, 1.2],
  },
  '7118': {
    src: '/images/brands/patek-philippe/nautilus-ladies/patek-7118-1450r-001-snow-pave.jpg',
    crop: [50, 50, 1.25],
  },
}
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
const ids = computed(() => matched(answers.value))
function count(i: number) {
  const probe = answers.value.slice()
  probe[step.value] = i
  return matched(probe).length
}
const visible = computed(() => (expanded.value ? ids.value : ids.value.slice(0, 4)))
function jump(el?: HTMLElement) {
  el?.scrollIntoView({ block: 'start' })
}
async function choose(i: number) {
  answers.value[step.value] = i
  expanded.value = comparing.value = false
  selected.value = ids.value.length <= 3 ? ids.value.slice(0, 2) : []
  const next = answers.value.indexOf(-1)
  if (next >= 0) step.value = next
  await nextTick()
  if (next === -1) jump(results.value)
  else if (panel.value && panel.value.getBoundingClientRect().top < 65) jump(panel.value)
}
function reset() {
  answers.value.fill(-1)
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
  <section id="pp-finder" class="pp-lab pp-stack" ref="panel" aria-label="百达翡丽看图筛选">
    <div class="pp-between">
      <strong aria-live="polite">符合 {{ ids.length }} / 24 款</strong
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
        <FocusPhoto :frame="step === 1 && i === 6 ? noDate[id] : dials[id]" alt="" />
        {{ name }}<small>{{ count(i) }} 款</small>
      </button>
    </div>
    <small v-if="step === 1">5990 同时有两地时和计时功能，两项都能找到它。三针无日历含特殊镶嵌款。</small>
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
    <small v-if="ids.length > 1"
      >点图选两款，点型号进图鉴。{{ selected.length ? '已选 ' + selected.join('、') : '' }}</small
    >
    <small v-if="answers[1] === 6 || answers[3] === 1"
      >按基础型号列出不同配置，正面对照以图鉴代表款为准。镶嵌范围、日期窗可能随版本不同。</small
    >
    <div class="candidates">
      <div v-for="id in visible" :key="id" class="card">
        <button
          v-if="ids.length > 1"
          :aria-label="'选择 ' + id"
          :aria-pressed="selected.includes(id)"
          @click="toggle(id)"
        >
          <FocusPhoto :frame="answers[1] === 6 ? noDate[id] : dials[id]" alt="" /><span class="badge">{{
            selected.includes(id) ? '✓' : '+'
          }}</span>
        </button>
        <a v-else :href="withBase(guide(id))"
          ><FocusPhoto :frame="answers[1] === 6 ? noDate[id] : dials[id]" :alt="id"
        /></a>
        <div>
          <a :href="withBase(guide(id))">{{ id }} ↗</a
          ><small>{{ answers[1] === 6 ? '特殊镶嵌款，省略了常规版的日期窗。' : clues[id] }}</small>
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
  <div ref="comparison" class="destination"><PatekCompare v-if="comparing" :ids="selected" /></div>
</template>
<style scoped>
#pp-finder,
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
#pp-finder .steps button,
#pp-finder .options button {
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
#pp-finder .card button {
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
