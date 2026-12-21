<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { banks, type Question } from '../animations/patek/courseQuestions'
import CourseQuiz from '../animations/patek/CourseQuiz.vue'
import { build, mixed } from './bank'
import { brands } from './recognition'
import './course.css'
interface Entry {
  key: string
  title: string
  list?: Question[]
  link?: string
  count: number
}
const rows = ref<Entry[]>([]),
  active = ref<Entry>(),
  missing = ref(false)
function read() {
  const entries: Entry[] = []
  function get(name: string) {
    try {
      return JSON.parse(localStorage.getItem(name) || 'null')
    } catch {
      missing.value = true
    }
  }
  function list(key: string, title: string, qs: Question[]) {
    const saved = get(key)
    if (!Array.isArray(saved)) return
    const count = qs.filter((q) => saved.includes(q.key)).length
    if (count) entries.push({ key, title, list: qs, count })
  }
  list('academy-all', '四品牌综合考核', mixed())
  for (const [i, brand] of Object.keys(brands).entries()) {
    const set = i ? build(brand) : banks
    for (const [mode, qs] of Object.entries(set)) {
      list(
        (i ? 'academy-' + brand + '-' : 'wkb-patek-quiz-') + mode,
        brands[brand] +
          ' · ' +
          (mode === 'exam'
            ? '综合考核'
            : mode === 'intake'
              ? '5726 交接练习'
              : mode === 'cases'
                ? '实战案例'
                : qs[0].chapter.text),
        qs,
      )
    }
    const prefix = ['pp', 'rm', 'rolex', 'ap'][i],
      key = prefix + '-practice-v1'
    const wrong = get(key)?.missed
    if (Array.isArray(wrong) && wrong.length)
      entries.push({
        key,
        title: brands[brand] + ' · 识图错题',
        count: wrong.length,
        link: '/brands/' + brand + '/comparisons/#' + prefix + '-quiz',
      })
  }
  rows.value = entries
}
onMounted(() => {
  read()
  window.addEventListener('course-results', read)
  window.addEventListener('storage', read)
})
onBeforeUnmount(() => {
  window.removeEventListener('course-results', read)
  window.removeEventListener('storage', read)
})
</script>
<template>
  <div class="pp-lab pp-stack academy">
    <strong>本机待复习 · {{ rows.reduce((n, r) => n + r.count, 0) }} 题</strong>
    <div v-if="!rows.length">
      {{ missing ? '浏览器无法读取记录。' : '这里会收集各章小测、看图识表和综合考核里的错题。' }}
    </div>
    <template v-for="row in rows" :key="row.key">
      <a v-if="row.link" :href="withBase(row.link)">{{ row.title }}（{{ row.count }}）→</a>
      <button
        v-else
        :aria-pressed="active?.key === row.key"
        @click="active = active?.key === row.key ? undefined : row"
      >
        {{ row.title }}（{{ row.count }}）
      </button>
    </template>
  </div>
  <template v-if="active">
    <CourseQuiz :key="active.key" :questions="active.list" :storage-key="active.key" only-wrong />
    <button @click="active = undefined">收起复习</button>
  </template>
</template>
