<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from '../FocusPhoto.vue'
import type { Position } from '../modelCompare'
import { data } from './audemars-piguet/references.data'
import { profiles, dials, link, offshore } from './audemars-piguet/catalog'
import { variants } from './audemars-piguet/photos'
import './patek/reader.css'

type CategoryKey = 'all' | 'ro-core' | 'ro-special' | 'offshore-ladies'

const categoryTabs: { id: CategoryKey; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'ro-core', label: '经典皇橡' },
  { id: 'ro-special', label: '特殊材质与霜金' },
  { id: 'offshore-ladies', label: '离岸型与中小号' },
]

const referenceCases = [
  { ref: '15510ST.OO.1320ST.01', category: 'ro-core', tip: '对照常规蓝盘与五十周年摆陀，翻面查 50 字样。' },
  { ref: '16202XT.OO.1240XT.01', category: 'ro-special', tip: '看 BMG 表圈和钛壳的反光，再沿表链找 BMG 连接节。' },
  { ref: '15550BA.GG.1356BA.01', category: 'ro-special', tip: '放大霜金表面，找凹点、光亮区和转角。' },
  { ref: '15551OR.ZZ.1356OR.05', category: 'offshore-ladies', tip: '沿着八角表圈找镶口，核对钻圈和型号。' },
  { ref: '15416CD.OO.1225CD.01', category: 'ro-special', tip: '陶瓷链节要检查销孔边缘，另查背面扣座。' },
  { ref: '26240OR.OO.D315CR.02', category: 'ro-core', tip: 'D315CR 是这只表的蓝色鳄鱼皮带。与金链款核对端粒。' },
  {
    ref: '15720ST.OO.A052CA.01',
    category: 'offshore-ladies',
    tip: '看 10 点的内圈表冠和背面释放片，清点备用带。',
  },
  {
    ref: '67650OR.OO.1261OR.01',
    category: 'offshore-ladies',
    tip: '33 mm 石英双针，与 34 mm 自动三针的 77350 对照。',
  },
] as const
const materials: Record<string, string> = {
  ST: '精钢',
  OR: '玫瑰金',
  BA: '黄金',
  BC: '白金',
  CE: '黑陶瓷',
  CB: '白陶瓷',
  CD: '蓝陶瓷',
  PT: '铂金',
  XT: '钛金属与块状金属玻璃',
  CA: '橡胶',
  CR: '鳄鱼皮',
}
const finishes: Record<string, string> = { OO: '标准无宝石圈', ZZ: '镶钻表圈', GG: '霜金工艺' }
const selectedCategory = ref<CategoryKey>('all')
const query = ref('')
const selected = ref<string>(referenceCases[0].ref)
const index = ref(0)
const normal = (s: string) => s.toUpperCase().replace(/[.\s-]/g, '')
function category(code: string): CategoryKey {
  const id = code.slice(0, 5)
  const preset = referenceCases.find((c) => c.ref === code)
  if (preset) return preset.category
  if (offshore(id) || profiles[id].size <= 37) return 'offshore-ladies'
  return /XT|CE|CB|CD|GG|PT/.test(code) ? 'ro-special' : 'ro-core'
}
const choices = computed(() =>
  data.filter(
    (row) =>
      (selectedCategory.value === 'all' || category(row.ref) === selectedCategory.value) &&
      (normal(row.ref).includes(normal(query.value)) || row.name.includes(query.value.trim())),
  ),
)
const current = computed(() => choices.value.find((c) => c.ref === selected.value) ?? choices.value[0])
const id = computed(() => current.value.ref.slice(0, 5))
const example = computed(() => referenceCases.find((r) => r.ref === current.value.ref))
const segments = computed(() => {
  const { ref: code, name } = current.value
  const [head, bezel, strap, tail] = code.split('.')
  const material = head.slice(5)
  const p = profiles[id.value]
  return [
    {
      code: id.value,
      label: '基础型号',
      meaning: (offshore(id.value) ? '皇家橡树离岸型' : '皇家橡树') + ' · ' + p.size + ' mm · Cal. ' + p.cal,
    },
    {
      code: material,
      label: '表壳材质',
      meaning: materials[material] + '。首段末两位表示壳体材质，表带另读第三段。',
    },
    { code: bezel, label: '表圈工艺', meaning: finishes[bezel] + '。还需将实物与原始出厂资料比对。' },
    {
      code: strap,
      label: '表带',
      meaning:
        strap.slice(0, -2) +
        ' 表示这组表带的款式，' +
        strap.slice(-2) +
        ' 对应' +
        materials[strap.slice(-2)] +
        '。',
    },
    { code: '.' + tail, label: '配置尾码', meaning: name + '。尾码要与前三段合读，不能跨型号推算盘色。' },
  ]
})
const targets: (Position | undefined)[] = [undefined, [149, 47], [76, 34], [100, 152], [96, 89]]
const target = computed(() => targets[index.value])
const photo = computed(() => {
  const { image, ref: code } = current.value
  // Leave enough of the strap in view to distinguish leather, rubber and bracelet links.
  if (index.value === 3) return { src: image, crop: image.includes('.png') ? [50, 50, 1.18] : [48, 50, 1.09] }
  if (dials[id.value].code === code) return dials[id.value]
  if (variants[id.value]?.code === code) return variants[id.value]
  return { src: image, crop: image.includes('.png') ? [49, 45, 1.52] : [48, 43.5, 1.54] }
})
watch(current, () => {
  index.value = 0
})
function reset() {
  selectedCategory.value = 'all'
  query.value = ''
  selected.value = referenceCases[0].ref
  index.value = 0
}
</script>
<template>
  <section class="pp-lab pp-stack decoder" aria-label="爱彼四段式型号拆解">
    <div class="pp-between">
      <b>查配置 · {{ choices.length }} / {{ data.length }}</b
      ><button @click="reset">重置</button>
    </div>
    <input
      v-model="query"
      type="search"
      placeholder="试试 15510、ZZ、D315CR 或蓝盘"
      aria-label="按型号、材质和盘色检索"
    />
    <div class="pp-row">
      <button
        v-for="tab in categoryTabs"
        :key="tab.id"
        :aria-pressed="selectedCategory === tab.id"
        @click="selectedCategory = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    <template v-if="current">
      <select
        aria-label="选择完整型号"
        :value="current.ref"
        @change="selected = ($event.target as HTMLSelectElement).value"
      >
        <option v-for="row in choices" :value="row.ref" :key="row.ref">{{ row.ref }} · {{ row.name }}</option>
      </select>
      <div class="pp-split">
        <FocusPhoto :frame="photo" :target="target" :zoom="index ? 1.64 : 1" :alt="current.name" />
        <div class="pp-stack">
          <div>
            <strong>{{ current.ref }}</strong><small>{{ current.name }}</small>
          </div>
          <div class="pp-row">
            <button v-for="(s, i) in segments" :key="i" :aria-pressed="index === i" @click="index = i">
              {{ s.code }}
            </button>
          </div>
          <div class="pp-note" aria-live="polite">
            <b>{{ segments[index].label }}</b><br />{{ segments[index].meaning }}
          </div>
          <div class="pp-between">
            <button @click="index = (index + 1) % segments.length">
              {{ index === 4 ? '回到首段' : '下一段 →' }}</button><a :href="withBase(link(id))"
              >看 {{ id }} 图鉴</a
            >
          </div>
        </div>
      </div>
      <details v-if="example" :key="example.ref">
        <summary>本款核对要点</summary>
        {{ example.tip }}
      </details>
    </template>
    <div v-else class="pp-note">本库没有匹配项。可清空筛选，再输入前五位基础型号。</div>
  </section>
</template>
<style scoped>
.decoder :is(input, select) {
  width: 100%;
  text-overflow: ellipsis;
}
.decoder .focus-frame {
  max-width: 360px;
  margin: auto;
}
.decoder strong {
  font-variant-numeric: tabular-nums;
}
.decoder .pp-row button {
  overflow-wrap: anywhere;
}
</style>
