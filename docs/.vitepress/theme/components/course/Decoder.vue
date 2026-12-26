<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { data, type Variant } from './variants.data'
import { shuffled } from '../animations/patek/shuffle'
import { settingFocus, structureLabel } from '../animations/patek/structure'
import './course.css'

const brand = useData().page.value.relativePath.split('/')[1]
const rx = brand === 'rolex',
  ap = brand === 'audemars-piguet',
  rm = brand === 'richard-mille'
const catalog = data.filter((r) => r.brand === brand)
const labels = rm
  ? ['系列', '版本号']
  : ap
    ? ['基础型号', '表壳', '外观', '表带', '尾码']
    : rx
      ? ['基础型号', '材质位', '外圈', '配置']
      : ['基础型号', '结构码', '材质', '尾码']
const modes = ['查型号', '反向找表', '比编号', '补全编号']
const fields = { metal: '表壳', strap: '表带', color: rm ? '外观配色' : '盘面', series: '系列' }
const filters = ref({ metal: '', strap: '', color: '', series: '' })
const modesIndex = ref(0),
  q = ref(''),
  part = ref(-1)
const norm = (str: string) =>
  str
    .trim()
    .toUpperCase()
    .replace(/^REF\.?\s*/i, '')
    .replace(/[\W_]/g, '')
    .replace(/^M(?=\d{6})/, '')
    .replace(/^RM0(?=\d\d$)/, 'RM')
function pieces(v: Variant) {
  const c = v.code
  if (rm) {
    const [series, suffix] = c.split('-')
    return [series, suffix ? '-' + suffix : '']
  }
  if (ap) {
    const [head, a = '', b = '', d = ''] = c.split('.')
    const [, num = head, mat = ''] = head.match(/^(\d+)([A-Z]+)$/) || []
    return [num, mat, a ? '.' + a : '', b ? '.' + b : '', d ? '.' + d : '']
  }
  if (rx) return [c.slice(0, 5), c[5], v.base.slice(6), c.slice(v.base.length)]
  const match = c.match(/^(\d{2,4})(\/\d+)?([A-Z]+)(-\d+)?$/)
  if (!match) return [v.base, '', '', '']
  const [, a, b, d, e] = match
  return [a, b || '', d, e || '']
}
function explanation(v: Variant, i: number) {
  const s = pieces(v)
  const coating: Record<string, string> = {
    '.OO': '常规外观',
    '.ZZ': '镶钻配置',
    '.GG': '霜金表面',
    '.YY': '彩宝镶嵌',
    LN: '黑色陶瓷圈',
    LV: '绿色陶瓷圈',
    BLNR: '蓝黑圈',
    BLRO: '蓝红圈',
    CHNR: '棕黑圈',
    GRNR: '灰黑圈',
    VTNR: '绿黑圈',
    RBOW: '彩虹宝石圈',
  }
  const desc = rm
    ? [v.series + ' · ' + (s[1] ? '分组编号' : '早期连写编号'), v.name + ' · ' + v.metal]
    : ap
      ? [v.series, v.metal, coating[s[2]] || s[2], v.strap, v.name]
      : rx
        ? [v.base + ' · ' + v.series, v.metal, coating[s[2]] || '此款无字母后缀', v.name + ' · ' + v.strap]
        : [
            v.series,
            structureLabel(v.base, s[1], v.strap),
            v.metal,
            v.name,
          ]
  return i < 0 ? v.metal + ' · ' + v.strap + ' · ' + v.name : desc[i]
}
const presets: Record<string, string[]> = {
  'patek-philippe': ['5726A-001', '5726/1A-001'],
  rolex: ['126710BLNR-0002', '126710BLNR-0003'],
  'audemars-piguet': ['15510OR.OO.1320OR.03', '15510OR.OO.D315CR.02'],
  'richard-mille': ['RM 35-02', 'RM 35-03'],
}
const pair = presets[brand].map((c) => catalog.find((v) => v.code === c)!)
const primary = shallowRef(brand === 'patek-philippe' ? catalog.find((v) => v.code === '5711/1A-010')! : pair[0]),
  secondary = shallowRef(pair[1])
const results = computed(() =>
  catalog.filter((v) => {
    if (modesIndex.value === 1)
      return (Object.keys(fields) as (keyof typeof fields)[]).every(
        (k) => !filters.value[k] || filters.value[k] === v[k],
      )
    const key = q.value
      .trim()
      .normalize('NFKC')
      .replace(/^ref\.?\s*/i, '')
      .replace(/双时区/g, '两地时')
    if (!key) return true
    const materialAlias: Record<string, string> = {
      TI: '钛金属',
      RG: '红金',
      WG: '白金',
      FQ: 'Quartz TPT',
      CA: 'Carbon TPT',
      ATZ: '白陶瓷',
      TZP: '黑陶瓷',
    }
    const [number, alias] = key
      .toUpperCase()
      .replace(/^RM\s*/, '')
      .trim()
      .split(/\s+/)
    if (rm && alias && materialAlias[alias])
      return norm(v.code).includes(norm(number)) && v.metal.includes(materialAlias[alias])
    if (rm && materialAlias[number]) return v.metal.includes(materialAlias[number])
    const upper = key.toUpperCase()
    if (brand === 'patek-philippe' && /[/-]/.test(upper) && !/\s/.test(upper))
      return v.code.toUpperCase().includes(upper)
    const seriesAlias: Record<string, string> = {
      NAUTILUS: '鹦鹉螺',
      AQUANAUT: '手雷',
      CALATRAVA: '卡拉卓华',
      'ROYAL OAK': '皇家橡树',
      ROYAL: '皇家橡树',
      OFFSHORE: '离岸型',
      ROO: '离岸型',
      JUMBO: '1240',
      DIVER: '15720',
      FROSTED: '霜金',
    }
    const mapped = seriesAlias[upper] || upper
    const hay = [v.name, v.metal, v.strap, v.series, v.color + '盘', v.code].join(' ').toUpperCase()
    if (/\s/.test(mapped))
      return mapped.split(/\s+/).every((part) => hay.includes(seriesAlias[part] || part))
    return (norm(mapped) && norm(v.code).includes(norm(mapped))) || hay.includes(mapped)
  }),
)
const diff = computed(() => pieces(primary.value).map((s, i) => s !== pieces(secondary.value)[i]))
function different(column: number, j: number) {
  const [a, b] = [pieces(primary.value), pieces(secondary.value)]
  return modesIndex.value === 2 && a[column][j] !== b[column][j]
}
const shown = computed(() => (modesIndex.value === 2 ? [primary.value, secondary.value] : [primary.value]))
function enter(i: number) {
  modesIndex.value = i
  reset()
  part.value = -1
  if (i === 2) {
    primary.value = pair[0]
    secondary.value = pair[1]
    part.value = diff.value.indexOf(true)
  }
}
function reset() {
  q.value = ''
  filters.value = { metal: '', strap: '', color: '', series: '' }
}
watch(results, (rows) => {
  if (modesIndex.value < 2 && rows.length && !rows.includes(primary.value)) primary.value = rows[0]
})
watch([primary, secondary], () => {
  part.value = modesIndex.value === 2 ? diff.value.indexOf(true) : -1
})
function position(v: Variant) {
  const i = part.value
  if (brand === 'patek-philippe' && i === 1) {
    const focus = settingFocus(v.code)
    if (focus) {
      const [x, y, scale] = focus
      return { transform: `scale(${scale}) translate(${50 - x}%, ${50 - y}%)` }
    }
  }
  const band = ap
    ? i === 3
    : rx
      ? i === 3 && (v.base.startsWith('1267') || v.base === '126334')
      : !rm && i === 1 && (!pieces(v)[1] || pieces(v)[1] === '/1' || pieces(v)[1] === '/60')
  const [x, y] = band
    ? [50, 78]
    : i === (ap ? 1 : rx ? 1 : 2)
      ? [80, 50]
      : (i === 2 && rx) || (i === 2 && ap) || (i === 1 && !rm)
        ? [50, 28]
        : [50, 50]
  return { transform: i < 0 ? 'none' : 'scale(1.9)', transformOrigin: x + '% ' + y + '%' }
}
const drills = catalog
  .filter((v) => v.image && !v.name.includes('背透') && !v.name.includes('微距'))
  .filter((v, i, all) => all.findIndex((w) => w.code === v.code) === i)
const round = ref(0),
  picked = ref(''),
  done = ref(false)
const target = computed(() => drills[round.value % drills.length])
const blank = computed(() => {
  const parts = pieces(target.value)
  return parts
    .map((s, i) => s && i)
    .filter((i) => i !== '' && new Set(drills.map((v) => pieces(v)[Number(i)])).size >= 3)
    .map(Number)
})
const gap = computed(() => {
  const eligible = blank.value.filter(
    (i) => !!pieces(target.value)[i] && !((rx || brand === 'patek-philippe') && i === 3) && !(ap && i === 4),
  )
  return eligible[round.value % eligible.length] ?? 0
})
const options = computed(() => {
  const group = new Set(drills.map((v) => pieces(v)[gap.value]).filter(Boolean))
  const ans = pieces(target.value)[gap.value]
  group.delete(ans)
  if (brand === 'patek-philippe' || rx || ap) {
    const near = drills
      .filter((v) => v.base === target.value.base)
      .map((v) => pieces(v)[gap.value])
      .filter((x) => group.has(x))
    const distractors = [...new Set([...shuffled(near), ...shuffled([...group])])].slice(0, 2)
    return shuffled([...distractors, ans])
  }
  const list = Array.from(group).slice(0, 2)
  list.splice((round.value + 1) % 3, 0, ans)
  return list
})
function answer(x: string) {
  picked.value = x
  done.value = x === pieces(target.value)[gap.value]
}
function name(r: Variant) {
  return r.code + (rm ? ' · ' + r.name : '')
}
function nextRound() {
  round.value++
  picked.value = ''
  done.value = false
}
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="配置检索与编号对照">
    <div class="pp-nav">
      <button v-for="(m, i) in modes" :key="m" :aria-pressed="i === modesIndex" @click="enter(i)">{{ m }}</button>
    </div>
    <template v-if="modesIndex !== 3">
      <div v-if="modesIndex === 0" class="pp-row">
        <input
          v-model="q"
          class="query"
          type="search"
          aria-label="查完整型号或特征"
          placeholder="输入编号、材质或系列名"
        /><button @click="reset">清空</button>
      </div>
      <template v-if="modesIndex === 1">
        <div class="twins">
          <label v-for="(text, k) in fields" :key="k"
            >{{ text
            }}<select v-model="filters[k]">
              <option value="">全部</option>
              <option v-for="x in [...new Set(catalog.map((v) => v[k]))]" :key="x">{{ x }}</option>
            </select></label
          >
        </div>
        <button @click="reset">重置条件</button>
      </template>
      <small v-if="modesIndex < 2"
        >{{ results.length }} / {{ catalog.length }} 个{{ rm ? '版本示例' : '配置' }} ·
        {{ results.length ? '点编号分段看实物' : '没有匹配项，请调整条件' }}</small
      >
      <template v-if="results.length">
        <div :class="[modesIndex === 2 ? 'twins' : 'pp-stack', { 'pp-references': brand === 'patek-philippe' }]">
          <select v-model="primary" aria-label="选择型号">
            <option v-for="(row, i) in results" :key="i" :value="row">{{ name(row) }}</option>
          </select>
          <select v-if="modesIndex === 2" v-model="secondary" aria-label="右侧型号">
            <option v-for="(row, i) in catalog" :key="i" :value="row">{{ name(row) }}</option>
          </select>
        </div>
        <div class="pp-row" :class="{ 'pp-fields': brand === 'patek-philippe' }">
          <button :aria-pressed="part === -1" @click="part = -1">全表</button
          ><button v-for="(l, i) in labels" :key="l" :aria-pressed="part === i" @click="part = i">
            {{ l }}{{ modesIndex === 2 && diff[i] ? ' · 异' : '' }}
          </button>
        </div>
        <div :class="modesIndex === 2 ? 'twins' : 'pp-split'">
          <div v-for="(v, k) in shown" :key="k" class="stack">
            <button
              v-if="v.image"
              class="frame pp-photo"
              aria-label="切换全表和局部"
              @click="part = part < 0 ? 0 : -1"
            >
              <img loading="lazy" :src="withBase(v.image)" :style="position(v)" :alt="v.code" />
            </button>
            <div v-else class="pp-note">{{ v.name }}<br />专章文字记录</div>
            <div class="segments">
              <button
                v-for="(s, i) in pieces(v)"
                :key="i"
                :class="{ delta: modesIndex === 2 && diff[i] }"
                :aria-pressed="i === part"
                @click="part = i"
              >
                <template v-if="s"
                  ><span v-for="(ch, j) in s" :key="j" :class="{ changed: different(i, Number(j)) }">{{
                    ch
                  }}</span></template
                ><template v-else>—</template>
              </button>
            </div>
            <div aria-live="polite">{{ explanation(v, part) }}</div>
            <a :href="withBase(v.url)">看 {{ v.base }} 专章 →</a>
          </div>
          <div v-if="modesIndex !== 2" class="stack">
            <span v-for="(s, i) in pieces(primary)" :key="i"
              ><b
                ><template v-if="s"
                  ><span v-for="(ch, j) in s" :key="j" :class="{ changed: different(i, Number(j)) }">{{
                    ch
                  }}</span></template
                ><template v-else>—</template></b
              >　{{ explanation(primary, i) }}</span
            >
          </div>
        </div>
        <small v-if="modesIndex === 2">{{
          diff.some(Boolean)
            ? '橙色标出变化的字符。点下划线处，两张照片一起切换。'
            : '两边编号相同，继续比较盘面与现配表带。'
        }}</small>
      </template>
    </template>
    <div v-else class="pp-split">
      <div class="frame"><img loading="lazy" :src="withBase(target.image)" alt="编号练习题图" /></div>
      <div class="stack">
        <b>补全{{ labels[gap] }} · {{ (round % drills.length) + 1 }} / {{ drills.length }}</b>
        <span>{{ target.name }} · {{ target.metal }} · {{ target.strap }}</span>
        <strong>{{
          pieces(target)
            .map((s, i) => (i === gap ? ' 〔 ？ 〕 ' : s))
            .join('')
        }}</strong>
        <div class="pp-row">
          <button v-for="x in options" :key="x" :disabled="done" :aria-pressed="x === picked" @click="answer(x)">
            {{ x }}
          </button>
        </div>
        <div role="status" v-if="picked">
          {{ done ? '答对了 · ' + target.code : '再看' + labels[gap] + '，对照同款的' + target.name }}
        </div>
        <button @click="nextRound()">
          {{ done ? '下一题 →' : '换一题' }}
        </button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.query {
  flex: 1;
}
.academy .pp-fields button {
  padding-inline: 5px;
}
@container (max-width: 21em) {
  .academy .twins.pp-references {
    grid-template-columns: 1fr;
  }
}
.changed {
  color: #934a11;
  background: #ffdfa9;
  border-radius: 2px;
  font-weight: 700;
}
.segments {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}
.academy .segments button {
  padding: 4px;
  font-family: var(--vp-font-family-mono);
  font-size: max(13px, 0.85em);
}
.segments .delta {
  text-decoration: underline 2px var(--vp-c-brand-1);
  text-underline-offset: 4px;
}
</style>
