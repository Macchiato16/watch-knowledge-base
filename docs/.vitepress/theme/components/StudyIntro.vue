<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as watches } from '../catalog.data'
import CourseNav from './animations/patek/CourseNav.vue'
import WatchFinder from './WatchFinder.vue'

const { page } = useData()
const path = page.value.relativePath
const home = path === 'index.md'
const guide = path === 'brands/index.md'
const brand = path.split('/')[1]
const coursePage = path.startsWith('brands/') && path.split('/').length === 3
const landing = path === 'brands/' + brand + '/index.md'
const identifier = path === 'brands/' + brand + '/comparisons/index.md'
const brands: Record<string, string> = {
  'patek-philippe': '百达翡丽',
  'richard-mille': '理查米尔',
  rolex: '劳力士',
  'audemars-piguet': '爱彼'
}
type Entry = { path: string; name: string }
type List = 'recent' | 'saved' | 'done'
const lists = ref<Record<List, Entry[]>>({ recent: [], saved: [], done: [] })
const labels: Record<List, string> = { recent: '最近阅读', saved: '我的收藏', done: '已学完' }
const current = ref<List>('recent')
const localOnly = ref(false)
const entry = { path, name: page.value.title }
function href(p: string) {
  return withBase('/' + p.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''))
}
function has(key: List) {
  return lists.value[key].some((e) => e.path === path)
}
function store(key: List, add: boolean) {
  const rest = lists.value[key].filter((e) => e.path !== path)
  lists.value[key] = add ? [entry, ...rest].slice(0, key === 'recent' ? 10 : Infinity) : rest
  try {
    localStorage.setItem('wkb-' + key, JSON.stringify(lists.value[key]))
  } catch {
    localOnly.value = true
  }
}
onMounted(() => {
  for (const k of Object.keys(labels) as List[]) {
    try {
      const rows = JSON.parse(localStorage.getItem('wkb-' + k) || '[]')
      if (Array.isArray(rows))
        lists.value[k] = rows.filter((e) => typeof e?.path === 'string' && typeof e?.name === 'string')
    } catch {
      localOnly.value = true
    }
  }
  if (!home) store('recent', true)
})
const tabs = Object.keys(labels) as List[]
function openIdentifier() {
  const h2 = document.querySelectorAll('.vp-doc h2')[1]
  h2?.querySelector<HTMLAnchorElement>('a.header-anchor')?.click()
}
</script>
<template>
  <div class="lesson-start">
    <div v-if="!home" class="actions">
      <a :href="withBase('/')">学习首页</a>
      <a v-if="brands[brand] && !landing" :href="withBase('/brands/' + brand + '/')">{{ brands[brand] }}</a>
      <span class="spacer"></span>
      <button :aria-pressed="has('saved')" @click="store('saved', !has('saved'))">
        {{ has('saved') ? '★ 已收藏' : '☆ 收藏' }}
      </button>
      <button :aria-pressed="has('done')" @click="store('done', !has('done'))">
        {{ has('done') ? '✓ 已学完' : '标记学完' }}
      </button>
    </div>
    <small v-if="localOnly">当前浏览器无法保存学习记录。</small>
    <nav v-if="guide" class="actions"><a :href="withBase('/brands/exam')">四品牌综合考核 →</a><a :href="withBase('/brands/exam#review')">错题中心</a><a :href="withBase('/brands/exam#materials')">材质对照</a></nav>
    <WatchFinder v-if="home || guide" :brands="brands" brand="" />
    <template v-if="home">
      <nav class="start-links">
        <a :href="withBase('/general/structure/')"><b>从腕表结构开始</b>通用知识 · 3D 拆解</a>
        <a :href="withBase('/brands/')"><b>按品牌学习</b>四大品牌 · {{ watches.length }} 款腕表</a>
      </nav>
      <div class="library">
        <div class="actions">
          <button v-for="k in tabs" :key="k" :aria-pressed="current === k" @click="current = k">
            {{ labels[k] }} {{ lists[k].length || '' }}
          </button>
        </div>
        <div v-if="lists[current].length" class="records">
          <a v-for="row in lists[current]" :key="row.path" :href="href(row.path)">{{ row.name }}</a>
        </div>
        <small v-else>{{
          current === 'recent'
            ? '打开文章后，可以从这里继续阅读。'
            : '在文章标题下点击「' +
              (current === 'saved' ? '收藏' : '标记学完') +
              '」，记录将保存在本浏览器。'
        }}</small>
      </div>
    </template>
    <nav v-if="home || guide" class="brands">
      <div v-for="(name, key) in brands" :key="key">
        <a :href="withBase('/brands/' + key + '/')"
          ><b>{{ name }}</b></a
        >
        <a :href="withBase('/brands/' + key + '/comparisons/')">看图识表 →</a>
      </div>
    </nav>
    <CourseNav v-if="coursePage" />
    <nav v-else-if="landing || identifier" class="actions topics">
      <button v-if="identifier" @click="openIdentifier">进入特征筛选 ↓</button>
      <a v-else :href="withBase('/brands/' + brand + '/comparisons/')">看图识表</a>
      <a
        v-for="(name, key) in {
          materials: '材质',
          craftsmanship: '工艺',
          'reference-guide': '型号',
          'warranty-evolution': '保卡'
        }"
        :key="key"
        :href="withBase('/brands/' + brand + '/' + key)"
        >{{ name }}</a
      >
    </nav>
    <details v-if="landing && coursePage" class="quick-finder">
      <summary>表款速查与看图自测</summary>
      <WatchFinder :brand="brand" :brands="brands" />
    </details>
    <WatchFinder v-else-if="landing || identifier" :brand="brand" :brands="brands" />
  </div>
</template>
<style scoped>
.lesson-start {
  font-size: var(--reading-font-size);
  margin: 12px 0 18px;
  line-height: 1.55;
}
.quick-finder summary { padding: 10px 0; cursor: pointer; color: var(--vp-c-brand-1); }
.lesson-start a {
  text-decoration: none;
}
.lesson-start :is(a, button):hover {
  text-decoration: underline;
}
.actions {
  display: flex;
  align-items: center;
  gap: 8px 16px;
  flex-wrap: wrap;
  font-size: 0.88em;
}
.spacer {
  flex: 1;
}
.actions button,
.actions a {
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  color: var(--vp-c-text-2);
}
.actions [aria-pressed='true'],
.topics a,
.topics button {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.start-links,
.brands {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 16px 0;
}
.start-links a,
.brands > div {
  border-radius: 10px;
  padding: 13px 15px;
  background: var(--vp-c-bg-soft);
  font-size: 0.9em;
}
.start-links b {
  display: block;
  font-size: 1.12em;
  margin-bottom: 6px;
  color: var(--vp-c-text-1);
}
.brands > div {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: space-between;
  align-items: center;
}
.brands a:last-child {
  font-size: 0.92em;
}
.library {
  border-block: 1px solid var(--vp-c-divider);
  padding: 6px 0 14px;
}
small {
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.records {
  max-height: 166px;
  overflow: auto;
}
.records a {
  display: block;
  padding: 9px 0;
  font-size: 0.92em;
}
@media (max-width: 540px) {
  .actions {
    gap: 4px 10px;
  }
  .start-links a,
  .brands > div {
    padding: 12px 10px;
  }
  .brands a {
    width: 100%;
  }
}
</style>
