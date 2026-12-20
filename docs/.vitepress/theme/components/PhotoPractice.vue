<script lang="ts">
export type Drill = [find: string, question: string, answer: string, other: string, reason: string]
</script>
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from './FocusPhoto.vue'
import type { Frame, Position as Target } from './modelCompare'
import './animations/patek/reader.css'

const props = defineProps<{
  ids: string[]
  count: number
  bank: Record<string, Drill>
  landmark: Record<string, number>
  scoped: boolean
  storageKey: string
  allUrl: string
  pool: (id: string) => string[]
  prefer?: (id: string) => string
  frame: (id: string, focus?: number) => Frame
  targets: (id: string) => Target[]
  label: (id: string) => string
  clue: (id: string) => string
  context?: (id: string) => string
  single: (id: string, operation: boolean) => string
  compare: (id: string) => string
}>()
const chosenKind = ref(-1)
const titles = ['正面认型号', '局部认型号', '找不同', '功能判断']
type Task = { id: string; kind: number }
type Stats = { total: number; correct: number; missed: string[] }
const { ids, bank, landmark } = props
const key = props.storageKey
const stats = ref<Stats>({ total: 0, correct: 0, missed: [] })
const persistent = ref(true)
const signature = (t: Task) => t.id + '/' + t.kind
const wrong = computed(() =>
  stats.value.missed
    .map((token) => {
      const [id, kind] = token.split('/')
      return { id, kind: Number(kind) }
    })
    .filter((t) => ids.includes(t.id) && titles[t.kind]),
)
onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (
      saved &&
      Array.isArray(saved.missed) &&
      saved.missed.every((v: unknown) => typeof v === 'string') &&
      Number.isInteger(saved.total) &&
      Number.isInteger(saved.correct)
    )
      stats.value = saved
  } catch {
    persistent.value = false
  }
})
const round = ref<Task[]>([]),
  index = ref(0),
  score = ref(0),
  attempted = ref(false)
const options = ref<string[]>([]),
  shown = ref<string[]>([]),
  answer = ref(''),
  correct = ref('')
const now = computed(() => round.value[index.value])
const item = computed(() => bank[now.value.id])

const box = ref<HTMLElement>()
const shuffle = <T,>(list: T[]) => {
  const copy = list.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
function start(review = false) {
  const kinds = shuffle([0, 1, 2, 3])
  const models = shuffle(ids)
  round.value = review
    ? shuffle(wrong.value)
    : Array.from({ length: props.scoped ? 4 : ids.length }, (_, i) => ({
        id: models[i % models.length],
        kind: chosenKind.value < 0 ? kinds[i % 4] : chosenKind.value,
      }))
  score.value = index.value = 0
  prepare()
}
const spots = ref<{ pos: Target; number: string }[][]>([])
function prepare() {
  answer.value = ''
  attempted.value = false
  if (!now.value) return
  const { id, kind } = now.value
  const pool = props.scoped ? ids : props.pool(id)
  const alternatives = shuffle(pool.filter((o) => o !== id))
  const preferred = props.prefer?.(id)
  const other = preferred && alternatives.includes(preferred) ? preferred : alternatives[0]
  shown.value = kind === 2 ? shuffle([id, other]) : [id]
  if (kind === 2) {
    spots.value = shown.value.map((name, i) => {
      const location = props.targets(name)[landmark[name]]
      const [far] = props
        .targets(name)
        .slice()
        .sort((a, b) => distance(b, location) - distance(a, location))
      return shuffle([location, far]).map((pos, j) => {
        const number = String(i * 2 + j + 1)
        if (name === id && pos === location) correct.value = number
        return { pos, number }
      })
    })
  } else if (kind === 3) {
    options.value = shuffle(item.value.slice(2, 4))
    correct.value = item.value[2]
  } else {
    options.value = shuffle([id, ...alternatives.slice(0, 3)]).map(props.label)
    correct.value = props.label(id)
  }
}
function distance([x, y]: Target, [a, b]: Target) {
  return Math.hypot(x - a, y - b)
}
function check(value: string) {
  if (answer.value) return
  answer.value = value
  const ok = value === correct.value
  const token = signature(now.value)
  if (!attempted.value) {
    stats.value.total++
    if (ok) {
      score.value++
      stats.value.correct++
    }
    if (ok) stats.value.missed = stats.value.missed.filter((x) => x !== token)
    else if (!stats.value.missed.includes(token)) stats.value.missed.push(token)
    attempted.value = true
    try {
      localStorage.setItem(key, JSON.stringify(stats.value))
    } catch {
      persistent.value = false
    }
  }
}
function next() {
  index.value++
  prepare()
  if (box.value && box.value.getBoundingClientRect().top < 65) box.value.scrollIntoView({ block: 'start' })
}
</script>
<template>
  <section ref="box" class="pp-lab pp-stack photo-practice" aria-label="识图练习">
    <div class="pp-between">
      <b>{{ scoped ? '本组练习' : ids.length + ' 款混合练习' }}</b><small v-if="stats.total"
        >全系列累计首答 {{ stats.correct }} / {{ stats.total }} ·
        {{ Math.round((stats.correct / stats.total) * 100) }}%</small
      >
    </div>
    <template v-if="!now">
      <div v-if="round.length" class="pp-note">
        这轮首答正确 {{ score }} / {{ round.length }}，正确率
        {{ Math.round((score / round.length) * 100) }}%。
      </div>
      <div v-else>
        {{
          scoped
            ? '每轮 4 题，分别练习正面、局部、找不同和功能判断。'
            : '每轮 ' + ids.length + ' 题，每款出现一次。'
        }}
      </div>
      <select v-if="!scoped" v-model.number="chosenKind" aria-label="选择练习题型">
        <option :value="-1">混合练习 · 全部题型</option>
        <option v-for="(title, i) in titles" :value="i" :key="i">{{ title }}</option>
      </select>
      <div class="pp-row">
        <button @click="start()">{{ round.length ? '再练一轮' : '开始练习' }}</button><button
          v-if="wrong.length"
          @click="start(true)"
        >
          复习错题（{{ wrong.length }}）
        </button>
      </div>
      <small
        >{{
          persistent ? '成绩和错题只保存在当前浏览器。' : '当前浏览器无法保存成绩。'
        }}当场重试不计分，下次首答正确后移出错题。</small
      >
    </template>
    <template v-else>
      <div class="pp-between">
        <b>{{ index + 1 }} / {{ round.length }} · {{ titles[now.kind] }}</b
        ><button @click="round = []">结束练习</button>
      </div>
      <strong>{{
        now.kind === 2 ? '点出' + item[0] + '所在的编号。' : now.kind === 3 ? item[1] : '图中是哪款表？'
      }}</strong>
      <small v-if="context && now.kind < 2">{{ context(now.id) }}</small>
      <div class="quiz" :class="{ 'pp-pair': now.kind === 2 }">
        <FocusPhoto
          v-for="(id, i) in shown"
          :key="id"
          :frame="frame(id, now.kind === 1 ? landmark[id] : undefined)"
          :target="now.kind === 1 ? targets(id)[landmark[id]] : undefined"
          alt="识图题照片"
          hide-mark
        >
          <template v-if="now.kind === 2">
            <button
              v-for="spot in spots[i]"
              :key="spot.number"
              class="pp-pin spot"
              :class="{ below: spot.pos[1] < 60 }"
              :style="{ left: spot.pos[0] / 2 + '%', top: spot.pos[1] / 1.74 + '%' }"
              :disabled="!!answer"
              :aria-pressed="answer === spot.number"
              @click="check(spot.number)"
            >
              <span>{{ spot.number }}</span>
            </button>
          </template>
        </FocusPhoto>
      </div>
      <div v-if="context && now.kind === 2" class="pp-pair">
        <small v-for="id in shown" :key="id">{{ context(id) }}</small>
      </div>
      <div v-if="now.kind !== 2" class="pp-pair">
        <button
          v-for="option in options"
          :key="option"
          :disabled="!!answer"
          :aria-pressed="answer === option"
          @click="check(option)"
        >
          {{ option }}
        </button>
      </div>
      <template v-if="answer">
        <div class="pp-note" role="status">
          <strong
            >{{ answer === correct ? '答对了' : '再看这里' }} ·
            {{ now.kind === 2 ? '位置 ' + correct : correct }}</strong
          >
          <div class="evidence">
            <FocusPhoto
              :frame="frame(now.id, landmark[now.id])"
              :target="targets(now.id)[landmark[now.id]]"
              :alt="label(now.id) + ' 辨认位置'"
            />
            <div>{{ label(now.id) }}<br />{{ clue(now.id) }}</div>
          </div>
          <div>{{ item[4] }}</div>
          <a :href="withBase(single(now.id, now.kind === 3))">回单表核对</a>
          <a v-if="!scoped && compare(now.id)" :href="withBase(compare(now.id))"> · 查看对比</a>
        </div>
        <div class="pp-row">
          <button v-if="answer !== correct" @click="answer = ''">重试这题</button
          ><button @click="next">{{ index + 1 === round.length ? '查看成绩' : '下一题 →' }}</button>
        </div>
      </template>
    </template>
    <a v-if="scoped && !now" :href="withBase(allUrl)">去练全部 {{ count }} 款 →</a>
  </section>
</template>
<style scoped>
.photo-practice {
  scroll-margin-top: 90px;
}
.quiz {
  width: 100%;
  max-width: 310px;
  margin: auto;
}
.quiz.pp-pair {
  max-width: 640px;
  gap: 6px;
}
.photo-practice .spot {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  display: grid;
  place-content: center;
  background: none;
  color: white;
  font-size: 15px;
  font-weight: bold;
}
.photo-practice .spot[aria-pressed='true'] {
  opacity: 1;
  color: white;
  background: none;
}
.spot::after {
  content: '';
  display: block;
  position: absolute;
  inset: 24%;
  border-radius: 50%;
  border: 2px solid #ffd056;
  box-shadow: 0 0 0 1px #523a13;
}
.spot span {
  position: absolute;
  bottom: 66%;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 50%;
  width: 20px;
  line-height: 20px;
  background: #173e58;
  color: white;
  z-index: 1;
  box-shadow: 0 0 0 1px white;
}
.spot.below span {
  top: 66%;
  bottom: auto;
}
.spot[aria-pressed='true'] span {
  background: #854c11;
}
.evidence {
  display: grid;
  grid-template-columns: minmax(90px, 36%) 1fr;
  align-items: center;
  gap: 10px;
  margin: 8px 0;
  max-width: 560px;
}
</style>
