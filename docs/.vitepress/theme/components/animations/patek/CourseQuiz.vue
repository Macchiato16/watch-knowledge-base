<script setup lang="ts">
import { computed, nextTick, onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import Photo from './Photo.vue'
import { shuffled } from './shuffle'
import { banks } from './courseQuestions'
import './reader.css'

const props = withDefaults(
  defineProps<{
    mode?: keyof typeof banks
    questions?: import('./courseQuestions').Question[]
    storageKey?: string
    onlyWrong?: boolean
  }>(),
  { mode: 'exam' },
)
const bank = props.questions ?? banks[props.mode]
const storage = props.storageKey ?? 'wkb-patek-quiz-' + props.mode
const patek = storage.startsWith('wkb-patek-quiz-')
const originalOrder = [0, 1, 2]
const order = ref(originalOrder)
function arrange(saved?: number[]) {
  if (!patek) return
  order.value =
    Array.isArray(saved) && saved.length === 3 && originalOrder.every((i) => saved.includes(i))
      ? saved
      : shuffled(originalOrder)
}
const panel = ref<HTMLElement>()
const wrong = ref<string[]>([])
const review = ref(false)
const round = ref(bank)
const index = ref(0)
const choice = ref(-1)
const score = ref(0)
const item = computed(() => round.value[index.value])

function refresh() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage) || '[]')
    if (Array.isArray(saved)) wrong.value = bank.filter((q) => saved.includes(q.key)).map((q) => q.key)
  } catch {
    /* In-memory scoring remains available. */
  }
}
onBeforeUnmount(() => window.removeEventListener('course-results', refresh))
onMounted(() => {
  window.addEventListener('course-results', refresh)
  refresh()
  arrange()
  try {
    if (props.onlyWrong) {
      start(true)
      return
    }
    const attempt = JSON.parse(sessionStorage.getItem(storage) || 'null')
    if (!Array.isArray(attempt?.keys)) return
    const questions = bank.filter((q) => attempt.keys.includes(q.key))
    if (questions.length !== attempt.keys.length || !questions[attempt.index]) return
    if (patek) arrange(attempt.order)
    round.value = questions
    index.value = attempt.index
    choice.value = attempt.choice
    score.value = attempt.score
    review.value = attempt.review
  } catch {
    /* Keep this round in memory. */
  }
})

// Return to the same question after following the link to its chapter.
function saveAttempt() {
  if (props.onlyWrong) return
  try {
    if (!item.value) return sessionStorage.removeItem(storage)
    sessionStorage.setItem(
      storage,
      JSON.stringify({
        keys: round.value.map((q) => q.key),
        index: index.value,
        choice: choice.value,
        ...(patek ? { order: order.value } : {}),
        score: score.value,
        review: review.value,
      }),
    )
  } catch {
    /* Keep the current attempt in memory. */
  }
}

function answer(i: number) {
  if (choice.value !== -1) return
  refresh()
  const q = item.value
  choice.value = i
  wrong.value = wrong.value.filter((id) => id !== q.key)
  if (i === q.correct) score.value++
  else wrong.value.push(q.key)
  saveAttempt()
  try {
    localStorage.setItem(storage, JSON.stringify(wrong.value))
    window.dispatchEvent(new Event('course-results'))
  } catch {
    /* Review still works within this page. */
  }
}

function show(indexToShow: number) {
  choice.value = -1
  arrange()
  index.value = indexToShow
  saveAttempt()
  nextTick(() => {
    const el = panel.value
    if (!el) return
    el.focus({ preventScroll: true })
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
  })
}

function start(mistakes: boolean) {
  round.value = mistakes ? bank.filter((q) => wrong.value.includes(q.key)) : bank
  review.value = mistakes
  score.value = 0
  show(0)
}
</script>
<template>
  <section
    ref="panel"
    class="pp-lab pp-stack course-quiz"
    :aria-label="mode === 'intake' ? '5726 交接练习' : '答题练习'"
    tabindex="-1"
  >
    <div class="pp-between">
      <strong
        >{{ review ? '错题重练' : mode === 'intake' ? '5726 交接练习' : '单选题' }} ·
        {{ Math.min(index + 1, round.length) }} / {{ round.length }}</strong
      >
      <span>答对 {{ score }} 题</span>
    </div>
    <progress :value="index + Number(choice !== -1)" :max="round.length" aria-label="答题进度" />
    <template v-if="item">
      <div :class="item.photo ? 'pp-split' : 'pp-stack'">
        <Photo
          v-if="item.photo"
          :key="item.key"
          :src="item.photo.src"
          :focus="item.photo.crop"
          :highlights="choice === -1 ? undefined : item.photo.highlights"
          label="题图"
        />
        <div class="pp-stack">
          <strong>{{ item.ask }}</strong>
          <button
            v-for="(i, position) in order"
            :key="item.key + i"
            class="option"
            :aria-pressed="i === choice"
            :aria-disabled="choice !== -1"
            @click="answer(i)"
          >
            {{ 'ABC'[position] }}　{{ item.answers[i] }}
          </button>
        </div>
      </div>
      <template v-if="choice !== -1">
        <div class="pp-note" role="status">
          <strong
            >{{ choice === item.correct ? '答对了' : '再核对一下' }} · {{ item.answers[item.correct] }}</strong
          >
          <div>{{ item.why }}</div>
          <a :href="withBase(item.chapter.link + (item.anchor ? '#pp-' + item.anchor : ''))"
            >回看{{ item.chapter.text }} →</a
          >
        </div>
        <button class="active" @click="show(index + 1)">
          {{ index + 1 === round.length ? '查看成绩' : '下一题 →' }}
        </button>
      </template>
    </template>
    <div v-else class="pp-note" role="status">
      <strong
        >本轮答对 {{ score }} / {{ round.length }} 题，正确率
        {{ Math.round((100 * score) / (round.length || 1)) }}%</strong
      >
      <div>
        {{ wrong.length ? '还有 ' + wrong.length + ' 道错题，重练答对后就能从错题中移除。' : '全部答对了！' }}
      </div>
    </div>
    <div v-if="!item || (index === 0 && choice === -1 && wrong.length && !review)" class="pp-row">
      <button v-if="wrong.length" @click="start(true)">错题重练 · {{ wrong.length }}</button>
      <button v-if="!item && !props.onlyWrong" @click="start(false)">重新答题</button>
    </div>
  </section>
</template>
<style scoped>
.course-quiz {
  scroll-margin-top: 88px;
}
progress {
  width: 100%;
  height: 6px;
  accent-color: var(--vp-c-brand-1);
  border-radius: 4px;
}
.option {
  text-align: left;
}
.option[aria-disabled='true'] {
  cursor: default;
}
.course-quiz .pp-photo {
  width: 100%;
  max-width: 335px;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  margin: auto;
}
</style>
