<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { history, samples } from './recognition'
import { shuffled } from '../animations/patek/shuffle'
import './course.css'
const props = defineProps<{ intro?: boolean }>()
const brand = useData().page.value.relativePath.split('/')[1],
  rows = props.intro ? samples(brand).slice(0, 3) : samples(brand),
  dates = history[brand]
const patek = brand === 'patek-philippe'
const initialLeft = patek && !props.intro ? rows.findIndex((row) => row.id === '6119') : 0
const initialRight = patek ? rows.findIndex((row) => row.id === (props.intro ? '5821' : '5236')) : 1
let deck: number[] = []
function draw() {
  if (!deck.length) {
    deck = shuffled(rows.map((_, i) => i))
    if (asked.value && deck.at(-1) === a.value) deck.reverse()
  }
  return deck.pop()!
}
const a = ref(initialLeft),
  b = ref(initialRight),
  year = ref(-1),
  spot = ref(0),
  answer = ref(-1),
  blind = ref(false),
  asked = ref(0),
  score = ref(0)
const choices = ['整表', '表壳', '表耳', '盘面', '表带']
const view = computed(() => (blind.value ? [rows[a.value]] : [rows[a.value], rows[b.value]]))
function date(i: number) {
  year.value = i
  a.value = dates[i][2]
  b.value = (a.value + 1) % rows.length
  spot.value = 0
}
function next() {
  a.value = patek ? draw() : (a.value + 1) % rows.length
  answer.value = -1
  spot.value = 0
}
function toggle() {
  blind.value = !blind.value
  year.value = -1
  asked.value = score.value = 0
  deck = []
  answer.value = -1
  spot.value = 0
  a.value = blind.value ? (patek ? draw() : Math.floor(Math.random() * rows.length)) : initialLeft
  b.value = initialRight
}
function choose(i: number) {
  if (answer.value >= 0) return
  answer.value = i
  asked.value++
  if (i === a.value) score.value++
  spot.value = 0
}
function pos(id: string) {
  const scale = id.startsWith('RM') || brand === 'rolex' ? 0.73 : 1
  const [x, y] = [
    [0, 0],
    [24, 0],
    [-15, -25],
    [0, 0],
    [0, 33],
  ][spot.value]
  return {
    transform: 'scale(' + (spot.value ? (scale < 1 ? 2.5 : 1.95) : 1) + ')',
    transformOrigin: 50 + scale * x + '% ' + (50 + scale * y) + '%',
  }
}
function selectModel(k: number, event: Event) {
  const value = Number((event.target as HTMLSelectElement).value)
  if (k) b.value = value
  else a.value = value
  year.value = -1
}
function compareAnswer() {
  b.value = answer.value
  blind.value = false
  spot.value = 0
}
</script>
<template>
  <section class="pp-lab pp-stack academy" :aria-label="intro ? '三款运动表对照与盲认' : '系列局部对照与盲认'">
    <template v-if="dates && !blind">
      <div class="pp-row">
        <button v-for="([n], i) in dates" :key="n" :aria-pressed="year === i" @click="date(i)">{{ n }}</button>
      </div>
      <div v-if="year >= 0" class="pp-note">{{ dates[year][1] }} 左图为对照款。</div>
    </template>
    <div class="pp-row">
      <button v-for="(c, i) in choices" :key="c" :aria-pressed="spot === i" @click="spot = i">{{ c }}</button>
    </div>
    <div :class="blind ? 'stack' : 'twins'">
      <div v-for="(v, k) in view" :key="k" class="stack">
        <select
          v-if="!blind"
          :value="k ? b : a"
          :aria-label="k ? '右图' : '左图'"
          @change="selectModel(k, $event)"
        >
          <option
            v-for="(r, i) in rows"
            :key="r.id"
            :value="i"
            :selected="patek ? i === (k ? b : a) : undefined"
          >
            {{ r.series }}
          </option>
        </select>
        <button class="frame pp-photo" @click="spot = (spot + 1) % 5" aria-label="切换观察部位">
          <img :alt="blind ? '题图' : v.id" :src="withBase(v.src)" :style="pos(v.id)" />
          <span
            v-if="blind && answer >= 0 && !spot"
            class="area"
            :style="{ left: v.x + '%', top: v.y + '%' }"
          ></span>
        </button>
        <template v-if="!blind"
          ><a :href="withBase(v.url)">{{ v.id }} →</a><span>{{ v.cue }}</span></template
        >
      </div>
    </div>
    <template v-if="blind">
      <div class="pp-between"><b>看图选系列或款式</b>答对 {{ score }} / {{ asked }}</div>
      <div class="pp-row">
        <button
          v-for="(r, i) in rows"
          :key="i"
          :disabled="answer !== -1"
          :aria-pressed="answer === i"
          @click="choose(i)"
        >
          {{ r.series }}
        </button>
      </div>
      <template v-if="answer >= 0"
        ><div class="pp-note" role="status">
          {{ answer === a ? '答对了' : '看图中圈出的位置' }} · {{ rows[a].series }} {{ rows[a].id }}<br />{{
            rows[a].cue
          }}
          <template v-if="answer !== a"><br />你选的{{ rows[answer].series }} · {{ rows[answer].cue }}</template>
        </div>
        <div class="pp-row">
          <button v-if="answer !== a" @click="compareAnswer()">并排看这两款</button
          ><button @click="next">下一题 →</button>
        </div>
      </template>
    </template>
    <button @click="toggle">{{ blind ? '回到对照' : '遮住名称，开始盲认' }}</button>
  </section>
</template>
