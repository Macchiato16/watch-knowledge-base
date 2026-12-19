<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { withBase } from 'vitepress'
import {
  allIds,
  limitedClue,
  clues,
  detail,
  filters,
  variants,
  type Target,
} from './richard-mille/comparison'
import RmPhoto from './richard-mille/RmPhoto.vue'
import RmCompare from './richard-mille/RmCompare.vue'
import './patek/reader.css'

const examples = [
  ['07-01', '07-04'],
  [],
  ['67-02', '67-01', '35-01', '011', '72-01', '65-01'],
  ['035', '055', '35-02', '35-03'],
]
const screws: Target[][] = [
  [
    [81, 18],
    [119, 18],
    [60, 53],
    [140, 53],
    [60, 120],
    [140, 120],
    [81, 155],
    [119, 155],
  ],
  [
    [82, 18],
    [119, 18],
    [66, 37],
    [135, 37],
    [57, 71],
    [144, 71],
    [57, 108],
    [144, 108],
    [66, 139],
    [135, 139],
    [82, 157],
    [119, 157],
  ],
]
const buttons: Target[][] = [
  [],
  [[78, 62]],
  [
    [22, 62],
    [78, 18],
  ],
  [
    [78, 18],
    [78, 62],
  ],
  [
    [78, 18],
    [78, 62],
    [22, 40],
  ],
  [
    [78, 18],
    [78, 62],
    [22, 18],
    [22, 62],
  ],
]
const step = ref(0)
const answers = ref<number[]>([])
const pair = ref<string[]>([])
const showAll = ref(false)
const comparing = ref(false)
const box = ref<HTMLElement>()
const results = ref<HTMLElement>()
function matches(test: number[]) {
  return [
    ...new Set(
      variants
        .filter((row) => test.every((v, k) => v == null || v < 0 || row[k + 1] === v))
        .map((row) => row[0]),
    ),
  ]
}
const ids = computed(() => matches(answers.value))
const limited = computed(
  () => ids.value.includes('035') && (answers.value[0] === 1 || answers.value[3] === 1),
)
const guide = (id: string) =>
  withBase(detail(id) + (id === '035' && limited.value ? '#rm-035-americas' : '#rm-dial'))
const test = (key: number, value: number) => {
  const a = [...answers.value]
  a[key] = value
  return matches(a)
}
const count = (i: number) => test(step.value, i).length
const done = computed(() => filters.every((_, k) => answers.value[k] !== undefined))
function reveal(el?: HTMLElement) {
  if (el && el.getBoundingClientRect().top < 60) el.scrollIntoView({ block: 'start' })
}
function select(i: number) {
  answers.value[step.value] = i
  comparing.value = showAll.value = false
  pair.value = ids.value.length <= 3 ? ids.value.slice(0, 2) : []
  const next = filters.findIndex((_, k) => answers.value[k] === undefined)
  if (next >= 0) step.value = next
  nextTick(() => {
    if (done.value) results.value?.scrollIntoView({ block: 'start' })
    else reveal(box.value)
  })
}
function clear() {
  answers.value = []
  pair.value = []
  step.value = 0
  showAll.value = comparing.value = false
  nextTick(() => reveal(box.value))
}
function toggle(id: string) {
  pair.value = pair.value.includes(id) ? pair.value.filter((x) => x !== id) : [...pair.value.slice(-1), id]
  comparing.value = false
}
const compareBox = ref<HTMLElement>()
async function openCompare() {
  comparing.value = true
  await nextTick()
  compareBox.value?.scrollIntoView({ block: 'start' })
}
</script>
<template>
  <section ref="box" class="pp-lab rm-finder pp-stack" aria-label="理查米尔看图筛选">
    <div class="pp-between">
      <strong aria-live="polite">符合 {{ ids.length }} / {{ allIds.length }} 款</strong
      ><button @click="clear">重新筛选</button>
    </div>
    <div class="steps">
      <button v-for="(f, i) in filters" :key="f.name" :aria-pressed="i === step" @click="step = i">
        {{ i + 1 }} {{ f.name
        }}<small>{{ answers[i] === undefined ? '待选' : f.options[answers[i]] || '已跳过' }}</small>
      </button>
    </div>
    <b>{{ filters[step].question }}</b>
    <div class="choices" :class="{ six: filters[step].options.length === 6 }">
      <button
        v-for="(option, i) in filters[step].options"
        :key="option"
        :aria-pressed="answers[step] === i"
        :disabled="!count(i)"
        @click="select(i)"
      >
        <svg v-if="step === 1" viewBox="0 0 100 80" aria-hidden="true">
          <path
            d="M31 6Q50 1 69 6Q81 40 69 74Q50 79 31 74Q19 40 31 6Z"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
          <path d="M76 34h9v12h-9M79 34v12M82 34v12" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle
            v-for="([x, y], j) in buttons[i]"
            :key="j"
            :cx="x"
            :cy="y"
            r="5"
            fill="var(--vp-c-brand-1)"
          />
        </svg>
        <RmPhoto
          v-else
          :model="examples[step][i]"
          :marks="step === 0 ? screws[i] : undefined"
          :focus="step === 3 ? 'back' : undefined"
          alt=""
        />
        {{ option }}<small>{{ count(i) }} 款</small>
      </button>
    </div>
    <small>{{
      [
        '只数金圈标出的表圈螺丝，忽略机芯和表带。',
        '圆点表示独立按键，右侧带条纹的是表冠。',
        '以日期窗和副盘位置为准，表带颜色只作参考。',
        '找中央转轴和外缘配重。摆陀被遮住时可以跳过。',
      ][step]
    }}</small>
    <div class="pp-row">
      <button @click="select(-1)">看不清，跳过这项</button
      ><button @click="results?.scrollIntoView({ block: 'start' })">看 {{ ids.length }} 款结果 ↓</button>
    </div>
    <div ref="results" class="pp-between results">
      <strong>候选型号 · {{ ids.length }}</strong
      ><button :disabled="pair.length !== 2" @click="openCompare">并排对比 {{ pair.length }} / 2</button>
    </div>
    <small v-if="ids.length > 1"
      >点图片选两款，点型号查看图鉴。{{ pair.length ? '已选 ' + pair.join('、') : '' }}</small
    >
    <small v-if="ids.includes('035') && ids.length < allIds.length">{{
      limited
        ? '这里的 RM 035 只包含 Americas / Black Toro 等限量款，配图为斜侧照。'
        : 'RM 035 标准款有 8 颗螺丝，部分限量款为 12 颗。'
    }}</small>
    <div class="candidates">
      <div v-for="id in ids.slice(0, showAll ? undefined : 4)" :key="id" class="candidate">
        <a v-if="ids.length === 1" :href="guide(id)"><RmPhoto :limited="limited" :model="id" /></a
        ><button v-else :aria-label="'对比 RM ' + id" :aria-pressed="pair.includes(id)" @click="toggle(id)">
          <RmPhoto :limited="limited" :model="id" alt="" /><span class="badge">{{
            pair.includes(id) ? '✓' : '+'
          }}</span>
        </button>
        <div>
          <a :href="guide(id)">RM {{ id }} ↗</a
          ><small>{{ limited && id === '035' ? limitedClue : clues[id] }}</small>
        </div>
      </div>
    </div>
    <button v-if="ids.length > 4" @click="showAll = !showAll">
      {{ showAll ? '收起候选' : '展开其余 ' + (ids.length - 4) + ' 款' }}
    </button>
    <div class="pp-row" v-if="showAll || done">
      <button @click="clear">重新筛选</button
      ><button v-if="pair.length === 2" @click="openCompare">对比所选两款</button>
    </div>
  </section>
  <div ref="compareBox" class="compare-anchor">
    <RmCompare v-if="comparing" :ids="pair" :limited="limited && pair.includes('035')" />
  </div>
</template>
<style scoped>
.rm-finder,
.results,
.compare-anchor {
  scroll-margin-top: 90px;
}
.steps,
.choices,
.candidates,
.candidate {
  display: grid;
  gap: 7px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.steps {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
}
.rm-finder .steps button,
.rm-finder .choices button {
  padding: 6px 2px;
}
.steps small {
  font-size: max(0.87em, 13px);
}
.choices.six {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.choices svg,
.choices .rm-frame {
  width: 100%;
  max-width: 174px;
  margin: 0 auto 5px;
  display: block;
}
.choices svg {
  max-height: 87px;
}
.candidate {
  grid-template-columns: 88px 1fr;
  align-items: center;
}
.candidate button {
  position: relative;
  padding: 4px !important;
}
.candidate .badge {
  position: absolute;
  right: 1px;
  bottom: 1px;
  background: var(--vp-c-brand-1);
  border-radius: 20px;
  color: var(--vp-c-bg);
  width: 23px;
  line-height: 23px;
}
.candidate a {
  font-weight: 600;
}
@container (max-width:580px) {
  .candidates {
    grid-template-columns: 1fr;
  }
}
@container (min-width:610px) {
  .choices.six {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .choices:has(> :nth-child(4):last-child) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
