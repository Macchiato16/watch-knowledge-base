<script setup lang="ts">
import { computed, ref, defineAsyncComponent } from 'vue'
import { withBase } from 'vitepress'
import VisualCompare from './VisualCompare.vue'
import type { Lesson } from './comparisons'
import { data, type Watch } from '../catalog.data'

const props = defineProps<{ brand: string; brands: Record<string, string> }>()
const ApCompare = defineAsyncComponent(() => import('./animations/audemars-piguet/ApCompare.vue'))
const RolexCompare = defineAsyncComponent(() => import('./animations/rolex/RolexCompare.vue'))
const PatekCompare = defineAsyncComponent(() => import('./animations/patek/PatekCompare.vue'))
const RmCompare = defineAsyncComponent(() => import('./animations/richard-mille/RmCompare.vue'))
const pool = computed(() => data.filter((w) => !props.brand || w.brand === props.brand))
const text = ref('')
const quiz = ref(false)
const pair = ref<Watch[]>([])
const different = ref(false)
function compare(w: Watch) {
  if (pair.value.some((x) => x.url === w.url)) pair.value = pair.value.filter((x) => x.url !== w.url)
  else pair.value = pair.value.length === 2 ? [w, pair.value[1]] : [...pair.value, w]
  if (pair.value.length === 2) text.value = ''
}
const comparison = computed<Lesson>(() => ({
  title: '自选对照',
  folder: '',
  fixedPair: true,
  note: '图片按画面适配，实物大小请核对尺寸与测量方式。机芯与防水标称可能因年份不同。',
  items: pair.value.map((w) => [
    w.ref,
    props.brands[w.brand] + ' · ' + w.series,
    w.photo,
    w.alias,
    50,
    50,
    1.8
  ])
}))
const fields = {
  series: '系列',
  size: '尺寸（mm）',
  calibre: '机芯系列',
  reserve: '动储参考',
  rating: '防水标称'
}
const rows = computed(() =>
  Object.entries(fields)
    .map(([key, label]) => ({
      label,
      values: pair.value.map((w) => w[key as keyof typeof fields])
    }))
    .filter((r) => !different.value || r.values[0] !== r.values[1])
)

const compact = (s: string) => s.toLowerCase().replace(/[\s./·-]/g, '')
const results = computed(() => {
  const words = text.value.trim().split(/\s+/).map(compact).filter(Boolean)
  if (!words.length) return []
  return pool.value
    .filter((w) => {
      const haystack = compact(
        [props.brands[w.brand], w.brand, w.series, w.alias, w.title, w.ref, w.calibre, ...w.codes].join(' ')
      )
      return words.every((word) => haystack.includes(word))
    })
    .sort((a, b) => Number(compact(b.ref).startsWith(words[0])) - Number(compact(a.ref).startsWith(words[0])))
})
const choices = ref<Watch[]>([])
const answer = ref<Watch>()
const picked = ref('')
const seen = ref<string[]>([])
const score = ref(0)
const total = computed(() => Math.min(10, pool.value.length))
function sample<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}
function next() {
  if (seen.value.length >= total.value) {
    seen.value = []
    score.value = 0
  }
  picked.value = ''
  const watch = sample(pool.value.filter((w) => !seen.value.includes(w.ref)))
  answer.value = watch
  const other = pool.value.filter((w) => w.brand === watch.brand && w.ref !== watch.ref)
  const same = other.filter((w) => w.series === watch.series)
  const options = [watch]
  while (options.length < 4) {
    const close = same.filter((w) => !options.includes(w))
    const remaining = other.filter((w) => !options.includes(w))
    if (!remaining.length) break
    options.push(sample(close.length ? close : remaining))
  }
  choices.value = []
  while (options.length) choices.value.push(options.splice(Math.floor(Math.random() * options.length), 1)[0])
}
function choose(w: Watch) {
  if (picked.value || !answer.value) return
  picked.value = w.ref
  seen.value.push(answer.value.ref)
  if (w.ref === answer.value.ref) score.value++
}
function toggle() {
  quiz.value = !quiz.value
  if (quiz.value && !answer.value) next()
}
</script>

<template>
  <section class="finder" aria-label="表款检索和自测">
    <div class="line">
      <b>{{ quiz ? '看图选型号' : '表款速查' }} · {{ pool.length }} 款</b>
      <a v-if="brand === 'richard-mille'" :href="withBase('/brands/richard-mille/comparisons/#rm-quiz')">
        看图练习 →
      </a>
      <a v-else-if="brand === 'patek-philippe'" :href="withBase('/brands/patek-philippe/comparisons/#pp-quiz')">
        看图练习 →
      </a>
      <a v-else-if="brand === 'audemars-piguet'" :href="withBase('/brands/audemars-piguet/comparisons/#ap-quiz')">看图练习 →</a>
      <a v-else-if="brand === 'rolex'" :href="withBase('/brands/rolex/comparisons/#rolex-quiz')">看图练习 →</a>
      <button v-else @click="toggle">{{ quiz ? '返回速查' : '看图自测 →' }}</button>
    </div>
    <template v-if="!quiz">
      <input
        v-model="text"
        type="search"
        :placeholder="brand ? '输入型号、系列或机芯' : '试试黑水鬼、5711、RM 055 或 3235'"
        aria-label="搜索表款"
      />
      <div class="line selected" v-if="pair.length">
        <button v-for="w in pair" :key="w.url" @click="compare(w)" :aria-label="'移除 ' + w.ref">
          {{ w.ref }} ×
        </button>
        <small v-if="pair.length === 1">再选一款进行对照</small>
      </div>
      <div v-if="text.trim()" class="matches">
        <small role="status">{{
          results.length ? '找到 ' + results.length + ' 款' : '未匹配表款，可用顶部搜索查全文。'
        }}</small>
        <div v-for="w in results" :key="w.url" class="match">
          <a :href="withBase(w.url)">
            <img data-no-zoom loading="lazy" :src="withBase(w.photo)" alt="" />
            <div>
              <b>{{ w.ref }} · {{ w.series }}</b
              ><br />{{ brands[w.brand] }}　{{ w.alias }}
            </div>
          </a>
          <button @click="compare(w)">
            {{ pair.some((x) => x.url === w.url) ? '移除' : pair.length === 2 ? '替换左款' : '＋对比' }}
          </button>
        </div>
      </div>
      <div v-if="pair.length === 2 && !text.trim()">
        <PatekCompare v-if="pair.every((w) => w.brand === 'patek-philippe')" :ids="pair.map((w) => w.ref)" />
        <ApCompare v-else-if="pair.every((w) => w.brand === 'audemars-piguet')" :ids="pair.map((w) => w.ref)" />
        <RolexCompare v-else-if="pair.every((w) => w.brand === 'rolex')" :ids="pair.map((w) => w.ref.toLowerCase())" />
        <RmCompare v-else-if="pair.every((w) => w.brand === 'richard-mille')" :ids="pair.map((w) => w.ref.slice(3))" />
        <VisualCompare v-else :study="comparison" />
        <label class="difference"><input type="checkbox" v-model="different" /> 只看参数差异</label>
        <div class="compare-row" v-for="row in rows" :key="row.label">
          <span>{{ row.values[0] }}</span><small>{{ row.label }}</small
          ><span>{{ row.values[1] }}</span>
        </div>
        <small v-if="!rows.length">速查参数相同，配置差异请查阅专章。</small>
        <div class="line">
          <a v-for="w in pair" :key="w.url" :href="withBase(w.url)">{{ w.ref }} 专章</a>
        </div>
      </div>
    </template>
    <template v-else-if="answer">
      <div class="question">
        <img :src="withBase(answer.photo)" alt="本题腕表，点击放大" />
        <div>
          <small
            >第 {{ Math.min(seen.length + (picked ? 0 : 1), total) }} / {{ total }} 题 · 答对
            {{ score }} 题</small
          >
          <div class="picks">
            <button
              v-for="w in choices"
              :key="w.ref"
              :disabled="!!picked"
              @click="choose(w)"
              :class="{
                correct: picked && w.ref === answer.ref,
                wrong: picked === w.ref && w.ref !== answer.ref
              }"
            >
              {{ w.ref }}
            </button>
          </div>
          <div v-if="picked" aria-live="polite">
            <b>{{ picked === answer.ref ? '答对了' : '正确型号是' }} {{ answer.ref }}</b>
            <div>{{ answer.series }} · {{ answer.alias }} · {{ answer.size }} mm</div>
            <div class="line">
              <a :href="withBase(answer.url)">复习专章</a>
              <button @click="next">{{ seen.length === total ? '再练一组' : '下一题 →' }}</button>
            </div>
          </div>
          <small v-else>按题图对应的专章选择。相近代际需结合规格和实物进一步确认。</small>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.finder {
  padding: 14px 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  margin: 14px 0 24px;
}
.line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.line button {
  color: var(--vp-c-brand-1);
  min-height: 42px;
  font-size: 0.92em;
}
input[type='search'] {
  width: 100%;
  background: var(--vp-c-bg-soft);
  min-height: 46px;
  border-radius: 8px;
  padding: 8px 12px;
  color: inherit;
  font-size: 16px;
}
.matches {
  max-height: 320px;
  overflow: auto;
  margin-top: 10px;
}
.matches a {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 0.9em;
  text-decoration: none;
}
.matches a:hover {
  background: var(--vp-c-brand-soft);
}
.matches img {
  width: 52px;
  height: 60px;
  object-fit: contain;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  cursor: pointer;
  border-radius: 6px;
}
.matches img[data-photo-kind='transparent'] {
  background: var(--reading-photo-neutral, var(--vp-c-bg-soft));
}
.question {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 16px;
  align-items: center;
}
.question img {
  width: 100%;
  height: 250px;
  object-fit: contain;
  cursor: zoom-in;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 10px;
}
.question img[data-photo-kind='transparent'] {
  background: var(--reading-photo-neutral, var(--vp-c-bg-soft));
}
.picks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;
}
.picks button {
  padding: 8px 2px;
  min-height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 0.92em;
}
.picks button:hover:not(:disabled),
.picks .correct {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
}
.picks .wrong {
  text-decoration: line-through;
}
small {
  color: var(--vp-c-text-2);
  font-size: 0.86em;
}
@media (max-width: 580px) {
  .question {
    grid-template-columns: 1fr;
  }
  .question img {
    height: 215px;
  }
}
.match {
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.match a {
  flex: 1;
  min-width: 0;
  border: 0;
}
.match button,
.selected button {
  font-size: 0.86em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  padding: 8px;
  min-height: 42px;
}
.selected {
  margin-top: 10px;
}
.compare-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 8px;
  text-align: center;
  padding: 10px 0;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.92em;
  align-items: center;
}
.difference {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-size: 0.9em;
}
.difference input {
  appearance: auto;
  accent-color: var(--vp-c-brand-1);
}
</style>
