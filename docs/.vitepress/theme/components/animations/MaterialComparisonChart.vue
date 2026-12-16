<script setup lang="ts">
import { computed, ref, nextTick, onMounted } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from '../StudyPanel.vue'
import MaterialRadar from './materials/MaterialRadar.vue'
import MaterialExperiments from './materials/MaterialExperiments.vue'
import MarkGuide from './materials/MarkGuide.vue'
import MaterialQuiz from './materials/MaterialQuiz.vue'
import {
  axes,
  metrics,
  materials,
  byId,
  interval,
  mid,
  maximum,
  value,
  presets,
  takeaway,
  type Id,
  type Material,
  type Metric
} from './materials/data'

const modes = ['总览', '排行', '对比', '实验', '练习']
const mode = ref(0)
const lab = ref<HTMLElement>()
const choice = ref<Id[]>([...presets[0]])
const pair = computed(() => choice.value.map((id) => byId[id]))
const first = ref<Id>()
const zoom = ref(1)
const closeup = ref(false)
const filter = ref(false)
const section = ref(0)
const dimension = ref<Metric>('density')
const high = ref(true)
const open = ref<Id>()
const numeric = computed(() => !!axes[dimension.value].unit)
const sorted = computed(() =>
  [...materials].sort((a, b) => (mid(b, dimension.value) - mid(a, dimension.value)) * (high.value ? 1 : -1))
)
const activePair = computed(() => mode.value === 2 || mode.value === 3)
const rows = computed(() => {
  const entries =
    section.value === 0
      ? metrics.map((k) => ({
          label: axes[k].label + (axes[k].unit ? ' · ' + axes[k].unit : ''),
          values: pair.value.map((m) => value(m, k))
        }))
      : (section.value === 1
          ? ([
              ['常见标识', 'mark'],
              ['核对线索', 'identification'],
              ['外观观察', 'feature'],
              ['日常养护', 'care']
            ] as const)
          : ([['沟通建议', 'preference']] as const)
        ).map(([label, k]) => ({ label, values: pair.value.map((m) => m[k]) }))
  return entries.filter((r) => section.value === 2 || !filter.value || r.values[0] !== r.values[1])
})
async function change(i: number) {
  mode.value = i
  first.value = undefined
  await nextTick()
  const el = lab.value
  const dialog = el?.closest('dialog')
  if (dialog) dialog.scrollTop = 0
  else if (el && el.getBoundingClientRect().top < 50) el.scrollIntoView({ block: 'start' })
}
function choose(id: Id) {
  if (id === first.value) {
    first.value = undefined
    return
  }
  if (!first.value) {
    first.value = id
    return
  }
  choice.value = [first.value, id]
  section.value = 0
  change(2)
}
function update(side: number, e: Event) {
  const id = (e.target as HTMLSelectElement).value as Id
  if (id === choice.value[1 - side]) choice.value.reverse()
  else choice.value[side] = id
}
function crop(m: Material) {
  const [, , , , x, y, preset] = m.photo
  const scale = zoom.value * (closeup.value ? preset : 1)
  const limit = 50 - 50 / scale
  const shift = (v: number) => (closeup.value ? Math.max(-limit, Math.min(limit, 50 - v)) : 0)
  return {
    objectFit: closeup.value ? ('cover' as const) : ('contain' as const),
    transform: 'scale(' + scale + ') translate(' + shift(x) + '%,' + shift(y) + '%)'
  }
}
function bar(m: Material) {
  const key = dimension.value
  const [lo, hi] = interval(m, key)
  return { '--lo': (lo / maximum(key)) * 100 + '%', '--hi': (hi / maximum(key)) * 100 + '%' }
}
function explain(m: Material) {
  switch (dimension.value) {
    case 'density':
      return '10 cm³ 样块约重 ' + Number((mid(m, 'density') * 10).toFixed(2)) + ' g，按密度中点估算。'
    case 'hardness':
      return m.id === 'ceramic'
        ? '上限以 1500 HV 为图示参考，部分配方可更高。'
        : m.name + '的硬度会随合金与工艺变化，抛光面仍可能出现细纹。'
    case 'thermal':
      return m.id === 'ceramic'
        ? '这里取氧化锆示例，其他陶瓷配方可能不同。'
        : '初戴时的冷暖还取决于腕表与皮肤的温差。'
    default:
      return m.care
  }
}
onMounted(() => {
  if (location.hash === '#material-lab') lab.value?.scrollIntoView({ block: 'start' })
})
function setAxis(key: Metric) {
  dimension.value = key
  open.value = undefined
}
function showDetails(detail: boolean) {
  zoom.value = 1
  closeup.value = detail
}
</script>
<template>
  <StudyPanel title="腕表材质实验室" class="material-room" v-slot="{ expanded, expand }">
    <section id="material-lab" class="mc" ref="lab" :class="{ expanded }" aria-label="腕表材质实验室">
      <div class="heading line" v-if="!expanded">
        <div><small>六种材质 · 交互教学</small><strong>腕表材质实验室</strong></div>
        <button class="study-expand" @click="expand">全屏观察 ↗</button>
      </div>
      <nav aria-label="材质学习模式">
        <button v-for="(name, i) in modes" :key="name" :aria-pressed="mode === i" @click="change(i)">
          {{ name }}
        </button>
      </nav>
      <div class="workspace" :class="{ split: activePair }">
        <div v-if="activePair" class="picker">
          <div class="selects">
            <template v-for="(m, i) in pair" :key="i">
              <button v-if="i" aria-label="交换左右材质" @click="choice.reverse()">⇄</button>
              <label
                ><i :style="{ background: m.color }" /><select
                  :aria-label="i ? '右侧材质' : '左侧材质'"
                  :value="m.id"
                  @change="update(i, $event)"
                >
                  <option v-for="opt in materials" :key="opt.id" :value="opt.id">{{ opt.name }}</option>
                </select></label
              >
            </template>
          </div>
          <div class="presets">
            <button
              v-for="ids in presets"
              :key="ids.join()"
              :aria-pressed="ids.every((id) => choice.includes(id))"
              @click="choice = [...ids]"
            >
              {{ byId[ids[0]].name }} · {{ byId[ids[1]].name }}
            </button>
          </div>
          <div class="side-note">
            <strong>先看哪里</strong>
            <div>{{ takeaway(pair[0], pair[1]) }}</div>
            <button @click="change(mode === 2 ? 3 : 2)">
              {{ mode === 2 ? '用这两种材质做实验' : '回到这两种材质对比' }} →
            </button>
          </div>
        </div>
        <div v-if="mode !== 4" class="mc-body" :key="mode">
          <template v-if="mode === 0">
            <div class="line prompt">
              <span aria-live="polite">{{
                first ? '已选' + byId[first].name + '，再选一种' : '任选两种材质，放大对照实拍'
              }}</span><button v-if="first" @click="first = undefined">取消</button
              ><button v-else @click="change(2)">{{ pair[0].name }}与{{ pair[1].name }} →</button>
            </div>
            <div class="overview">
              <article v-for="m in materials" :key="m.id" :class="{ chosen: first === m.id }">
                <button :aria-pressed="first === m.id" @click="choose(m.id)">
                  <div class="thumb">
                    <img data-no-zoom :src="withBase(m.src)" :alt="m.photo[1]" loading="lazy" /><span>{{
                      first === m.id ? '✓' : '＋'
                    }}</span>
                  </div>
                  <b><i :style="{ background: m.color }" />{{ m.name }}</b
                  ><small>{{ m.mark }}</small>
                </button>
                <div>{{ m.feature }}</div>
                <a :href="withBase(m.href)">{{ m.name }}专章 ↗</a>
              </article>
            </div>
            <small>观察表壳和表带。照片光线会影响颜色，识别时请结合型号与印记。</small>
          </template>
          <template v-else-if="mode === 1">
            <div class="choices metrics">
              <button v-for="k in metrics" :key="k" :aria-pressed="dimension === k" @click="setAxis(k)">
                {{ axes[k].label }}
              </button>
            </div>
            <div class="line">
              <b>{{ axes[dimension].label }} {{ axes[dimension].unit }}</b
              ><button @click="high = !high">{{ high ? '从高到低 ↓' : '从低到高 ↑' }}</button>
            </div>
            <small>{{ axes[dimension].description }}</small>
            <TransitionGroup tag="div" name="order" class="ranking">
              <div v-for="m in sorted" :key="m.id">
                <button
                  class="rank-row"
                  :aria-expanded="open === m.id"
                  @click="open = open === m.id ? undefined : m.id"
                >
                  <b><i :style="{ background: m.color }" />{{ m.name }}</b
                  ><span v-if="numeric" class="track" :style="bar(m)"></span>
                  <span>{{ value(m, dimension) }} {{ open === m.id ? '−' : '＋' }}</span>
                </button>
                <div v-if="open === m.id" class="annotation">
                  {{ explain(m) }} <a :href="withBase(m.href)">读专章 ↗</a>
                </div>
              </div>
            </TransitionGroup>
            <small>{{
              numeric
                ? '横轴从零开始，深色段标出原文参考范围，按中点排序。区间重叠时，实际次序可能不同。'
                : '按本页的定性分档排列，同档并列。点开材质查看养护建议。'
            }}</small>
          </template>
          <template v-else-if="mode === 2">
            <div class="two images">
              <div v-for="m in pair" :key="m.id">
                <button
                  class="frame"
                  :aria-label="'放大' + m.name + '实拍'"
                  @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
                >
                  <img :src="withBase(m.src)" :alt="m.photo[1]" :style="crop(m)" />
                </button>
                <small>{{ m.photo[1] }}</small><small v-if="closeup">{{ m.photo[3] }}</small>
              </div>
            </div>
            <div class="slider">
              <button :aria-pressed="closeup" @click="showDetails(!closeup)">
                {{ closeup ? '看整表' : '看细节' }}</button><input
                type="range"
                min="1"
                max="2.5"
                step="0.1"
                v-model.number="zoom"
                aria-label="同步放大照片"
              /><button aria-label="还原图片" @click="showDetails(false)">{{ zoom.toFixed(1) }}× ↺</button>
            </div>
            <div class="take mini">{{ takeaway(pair[0], pair[1]) }}</div>
            <div class="choices">
              <button
                v-for="(t, i) in ['性能', '识别与养护', '沟通']"
                :key="t"
                :aria-pressed="section === i"
                @click="section = i"
              >
                {{ t }}
              </button>
            </div>
            <label v-if="section !== 2" class="filter"
              ><input type="checkbox" v-model="filter" /> 只看不同项</label
            >
            <div class="compare-row" v-for="row in rows" :key="row.label">
              <small>{{ row.label }}</small>
              <div class="two">
                <div v-for="(v, i) in row.values" :key="i">{{ v }}</div>
              </div>
            </div>
            <small v-if="!rows.length">这一组信息相同。取消筛选可查看原文。</small>
            <MarkGuide v-if="section === 1" />
            <details v-if="section === 0">
              <summary>展开雷达图 · 点选维度</summary>
              <MaterialRadar :pair="pair" />
            </details>
            <div class="two chapters">
              <a v-for="m in pair" :key="m.id" :href="withBase(m.href)">{{ m.name }}专章 ↗</a>
            </div>
          </template>
          <MaterialExperiments v-else-if="mode === 3" :pair="pair" />
        </div>
        <div class="mc-body" v-show="mode === 4"><MaterialQuiz /></div>
      </div>
    </section>
  </StudyPanel>
</template>
<style src="./materials/lab.css"></style>
