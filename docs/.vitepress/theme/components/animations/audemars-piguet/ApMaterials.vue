<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

defineProps<{ cards?: boolean }>()
const filters = ['全部材质与工艺', '浅痕可谨慎官方精修', '严禁普通抛光 / 不可抛补']
const filter = ref(0)
const rows = [
  ['ST', '316L 精钢', '斜光看八角尖端和拉丝交界，查倒角是否磨圆。'],
  ['BA / OR / BC', '18K 三金', '先核壳、扣的 Au750 印记，再对照黄金、玫瑰金或白金的型号后缀。'],
  ['SG', '18K 沙金', '转动表壳，比较表圈与链节在同一角度下的色差。'],
  ['PT', '950 铂金', '先找 Pt950 印记，再按相同链节数对照原装克重。'],
  ['TI', '钛金属', '斜看中壳拉丝，查局部亮斑与棱线塌陷。'],
  ['XT', 'BMG 块状金属玻璃（含钯 ≥50%）', '用直线光源扫过表圈、短连接粒和底盖外框，查镜面变形与 Pd500 印记。'],
  ['CE / CB / CD', '三色氧化锆陶瓷', '放大检查八角、链节销孔有无崩口或放射状细裂，并按具体型号核底盖/扣材。'],
  ['FO / OS / AU / FC', '锻造碳与碳纤维复合壳', '老离岸锻造碳编码并非全写 FC（如 15706AU）；侧光查壳角纤维起毛或发白。'],
  ['.GG.', '霜金锤击表面工艺', '底材看金属代码。先用放大镜找锤击凹点被磨平的亮斑。'],
]
const modes = ['16202XT · 钛＋BMG', '全陶瓷家族 · CE / CB / CD', '银白四兄弟 · ST / BC / PT / TI', '18K 沙金 SG vs 玫瑰金 OR', '老离岸锻造碳（FO/OS/AU/FC）']
const selected = ref(0)
const ceramics = [
  ['黑陶 CE', '15416CE / 77350CE', '#15171b', '#555b63'],
  ['白陶 CB', '77350CB', '#c9cdd2', '#ffffff'],
  ['2025 云夜蓝 50 蓝陶 CD', '15416CD / 26238CD（同发钢陶 26420SO）', '#102139', '#496990'],
]
const ceramic = ref(0)
const tile = computed(() => ceramics[ceramic.value])
const white = computed(() => selected.value === 1 && ceramic.value === 1)
const parts = ['① 八角表圈', '② 链带短连接粒', '③ 表背底盖外框', '④ 中壳', '⑤ 链带主节']
const pins = [[35, 65, 52, 79], [24, 28, 68, 28], [333, 62, 304, 82], [18, 167, 40, 159], [144, 213, 86, 222]]
const weights = [
  ['TI 五级钛 · 最轻', '无贵金属印记', 21],
  ['ST 精钢', '无贵金属印记', 37],
  ['BC 18K 白金', 'Au750 + AP', 75],
  ['PT 950 铂金 · 最重', 'Pt950 + AP', 100],
] as const
const angle = ref(45)
const uid = useId()
const paint = (name: string) => 'url(#' + uid + name + ')'
const metals = computed(() => ({
  mirror: ['#67717d', '#fff', '#a1abb6', '#f8fafc', '#53606b'],
  titanium: ['#78828a', '#abb4bb', '#949fa8', '#bbc3ca', '#747e86'],
  ceramic: [tile.value[2], tile.value[3], tile.value[2], tile.value[3], tile.value[2]],
  rose: ['#a15e42', '#ffd4b3', '#ce835f', '#ffdec7', '#a85e43'],
  sand: ['#85858b', '#f5f5f6', '#b9bbc2', '#fff', '#929498'],
  warm: ['#ac826e', '#ffe1ce', '#d5aa93', '#ffede0', '#ac826e'],
}))
const body = computed(() => paint(selected.value ? 'ceramic' : 'titanium'))
const bezel = computed(() => paint(selected.value ? 'ceramic' : 'mirror'))
const frame = computed(() => white.value ? paint('rose') : selected.value ? paint('titanium') : paint('mirror'))
const octagon = 'M-23 -55H23L55 -23V23L23 55H-23L-55 23V-23Z'
</script>

<template>
  <section v-if="cards" class="ap-visual">
    <strong>爱彼八大材质与霜金工艺收表决策卡</strong>
    <div class="choices filters">
      <button v-for="(label, i) in filters" :key="label" :aria-pressed="filter === i" @click="filter = i">
        {{ label }}
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <template v-for="([code, name, check], i) in rows" :key="code">
        <article v-if="!filter || filter === (i < 5 ? 1 : 2)">
          <b>{{ code }} · {{ name }}</b>
          <small><b class="badge" :class="i < 5 ? 'accent' : 'red'">{{ i < 5 ? filters[1] : ['严禁普通抛光', '不可抛补', '不可打磨翻新', '严禁抛光'][i - 5] }}</b></small>
          <div><b>验货第一步</b> {{ check }}</div>
        </article>
      </template>
    </div>
  </section>
  <section v-else class="ap-visual">
    <strong>爱彼五大高危材质结构交互解剖图</strong>
    <div class="choices modes">
      <button v-for="(label, i) in modes" :key="label" :aria-pressed="selected === i" @click="selected = i">
        {{ label }}
      </button>
    </div>
    <div v-if="selected === 1" class="choices filters">
      <button v-for="([label], i) in ceramics" :key="label" :aria-pressed="ceramic === i" @click="ceramic = i">
        {{ label }}
      </button>
    </div>
    <div aria-live="polite">
      <article v-if="selected === 2">
        <b>同体积相对重量 · 表背印记</b>
        <div v-for="[name, mark, width] in weights" :key="name" class="weight">
          <div class="pair"><b>{{ name }}</b><span>{{ mark }}</span></div>
          <div class="track"><div :style="{ width: width + '%' }" /></div>
        </div>
        <small>条长仅示意轻重。实表称重须对齐型号、机芯与链节数。</small>
      </article>
      <div v-else class="tiles detail">
        <svg :viewBox="selected < 2 ? '0 0 356 260' : '0 0 356 168'" role="img" :aria-label="selected === 1 ? tile[0] + '正背面材质分区' : modes[selected]">
          <defs>
            <linearGradient v-for="(colors, metal) in metals" :key="metal" :id="uid + metal" x2="100%" y2="30%">
              <stop v-for="(color, i) in colors" :key="i" :offset="i / 4" :stop-color="color" />
            </linearGradient>
            <pattern :id="uid + 'brush'" width="3" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 0V3" stroke="white" opacity=".28" />
            </pattern>
            <g :id="uid + 'bolts'" stroke="#515862" stroke-width=".8">
              <g v-for="i in 8" :key="i" :transform="'rotate(' + (i * 45 + 22.5) + ') translate(0 -52)'">
                <path d="M-4 0L-2 -3.5H2L4 0 2 3.5H-2Z" />
                <path d="M-3 0H3" />
              </g>
            </g>
            <pattern v-if="selected === 4" :id="uid + 'carbon'" width="89" height="71" patternUnits="userSpaceOnUse">
              <rect width="89" height="71" fill="#181b20" />
              <g v-for="i in 36" :key="i" :transform="'translate(' + (i * 43 % 89) + ' ' + (i * 19 % 71) + ') rotate(' + i * 137 + ')'">
                <path d="M-23 0Q-4 -9 21 2L7 5Z" :fill="['#373c43', '#595e64', '#0d1015'][i % 3]" />
                <path d="M-16 0Q0 -4 15 2" stroke="#92999e" opacity=".42" fill="none" />
              </g>
            </pattern>
          </defs>
          <g v-if="selected < 2">
            <g v-for="(x, back) in [86, 268]" :key="x" :transform="'translate(' + x + ' 120)'">
              <g stroke="#515862" :fill="body">
                <g v-for="side in [-1, 1]" :key="side" :transform="'scale(1 ' + side + ')'">
                  <g v-for="y in [72, 92, 112]" :key="y" :transform="'translate(0 ' + y + ')'">
                    <rect x="-36" y="-16" width="72" height="16" rx="3" />
                    <rect v-if="!selected" x="-35" y="-15" width="70" height="14" :fill="paint('brush')" stroke="none" />
                    <rect v-for="dx in [-24, 12]" :key="dx" :x="dx" y="-7" width="12" height="16" rx="2" :fill="bezel" />
                  </g>
                </g>
                <rect :x="back ? -71 : 57" y="-9" width="14" height="18" rx="3" />
                <path d="M-62 -24L-39 -68H39L62 -24V24L39 68H-39L-62 24Z" />
                <path :d="octagon" :fill="back ? frame : bezel" stroke-linejoin="round" stroke-width="2" />
                <circle r="43" :fill="back ? '#303b46' : '#153957'" />
              </g>
              <use :href="'#' + uid + 'bolts'" :fill="white ? paint('rose') : '#e3e6e9'" />
              <g v-if="back" stroke="#acb6c0" fill="none">
                <circle r="36" />
                <circle cx="-13" cy="-12" r="14" stroke-dasharray="3 2" stroke-width="4" />
                <circle cx="13" cy="-9" r="10" />
                <path d="M-36 0A36 36 0 0 0 36 0L22 0A22 22 0 0 1 -22 0Z" fill="#bf9966" />
                <circle r="6" fill="#bf9966" />
              </g>
              <g v-else stroke="#f5f6fa">
                <path v-for="i in 12" :key="i" :transform="'rotate(' + i * 30 + ')'" d="M0 -39v8" stroke-width="3" />
                <path d="M-18 -11L0 0 24 -14" fill="none" stroke-width="3" />
              </g>
              <text y="134">{{ back ? '表背' : '正面' }}</text>
            </g>
            <g v-if="!selected">
              <g v-for="([x, y, tx, ty], i) in pins" :key="i" :fill="i < 3 ? '#87411e' : '#174e75'">
                <line :x1="x" :y1="y" :x2="tx" :y2="ty" stroke="currentColor" stroke-width="1.5" />
                <circle :cx="tx" :cy="ty" r="3" stroke="white" />
                <circle :cx="x" :cy="y" r="11" stroke="white" />
                <text :x="x" :y="y + 5" fill="white" font-weight="bold">{{ i + 1 }}</text>
              </g>
            </g>
            <path v-else d="M299 81L331 49H350" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="2" />
            <text v-if="selected" x="333" y="42" class="accent">{{ white ? '玫瑰金' : '钛' }}</text>
          </g>
          <g v-else-if="selected === 3">
            <g v-for="(metal, i) in ['sand', 'rose']" :key="metal" :transform="'translate(' + (89 + i * 178) + ' 72)'">
              <path :d="octagon" :fill="paint(metal)" stroke="#897f79" />
              <path v-if="!i" :d="octagon" :fill="paint('warm')" :opacity="angle / 90" />
              <use :href="'#' + uid + 'bolts'" fill="#f2f2f2" />
              <circle r="42" fill="var(--vp-c-bg-soft)" stroke="#897f79" />
              <text y="5">{{ i ? 'OR' : 'SG' }}</text>
              <text y="84">{{ i ? '玫瑰金' : '沙金' }}</text>
            </g>
          </g>
          <g v-else transform="translate(178 84) scale(1.35)">
            <path d="M-92 -18L-62 -51H62L92 -18V18L62 51H-62L-92 18Z" :fill="paint('carbon')" stroke="#777" />
            <path :d="octagon" fill="#25282c" stroke="#848b90" />
            <use :href="'#' + uid + 'bolts'" fill="#b7bdc2" />
            <circle r="43" :fill="paint('carbon')" stroke="#797f85" />
          </g>
        </svg>
        <article v-if="!selected">
          <b>16202XT · 正背面用料</b>
          <div v-for="(part, i) in parts" :key="part" class="pair">
            <span>{{ part }}</span><b>{{ i === 0 ? '镜面钯基 BMG (Pd500)' : i < 3 ? '镜面 BMG' : '拉丝五级钛' }}</b>
          </div>
        </article>
        <article v-else-if="selected === 1">
          <b>{{ tile[1] }}</b>
          <div>八角表圈、中壳与链带均为{{ tile[0] }}（2025 蓝陶三部曲另含钢壳配蓝陶件的 26420SO）。</div>
          <strong class="accent">{{ white ? '77350CB 配 18K 玫瑰金底盖框、玫瑰金螺栓与黑色抛光精钢扣' : '金属底盖外框（77350CE / 26238CD 官方明确钛金属底盖；其他按完整型号核查）' }}</strong>
          <strong class="red">陶瓷极脆硬，八角磕崩或销孔微裂不可抛补！</strong>
        </article>
        <article v-else-if="selected === 3">
          <b>2024 沙金 · 金铜钯 18K 专利合金（首发 26735SG）</b>
          <label>光照角度 {{ angle }}°
            <input v-model.number="angle" type="range" min="0" max="90" :aria-valuetext="angle + '°'" />
          </label>
          <small class="pair"><span>0° 冷白金色</span><span>90° 暖淡玫瑰色</span></small>
          <div>拖动滑块观察 SG 色调变化，右侧 OR 保持暖玫瑰色作对照。</div>
        </article>
        <article v-else>
          <b>锻造碳材质 · 历史编号常见 FO / OS / AU（FC 为碳纤维）</b>
          <small>如经典锻造碳离岸潜水表 15706AU 即采用 AU 复合码。斜光看壳角，分辨深浅交错的锻造纹路与碰伤后翘起的纤维。</small>
          <strong class="red">轻盈且每壳纹路独一，但边角尖锐磕碰易起毛发白，完全不可打磨翻新！</strong>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.choices {
  margin-top: 8px;
}
.ap-visual .modes {
  grid-template-columns: repeat(2, 1fr);
}
.ap-visual .filters,
.ap-visual .detail {
  grid-template-columns: 1fr;
}
.pair,
.ap-visual small.pair {
  display: flex;
  justify-content: space-between;
  gap: 6px;
}
div.pair {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--vp-c-divider);
}
.pair b:last-child {
  text-align: right;
}
article small,
label {
  display: block;
  margin: 8px 0;
}
.badge {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
}
strong.red,
.badge.red {
  background: var(--vp-c-danger-soft);
}
strong.red {
  display: block;
  margin-top: 8px;
  padding: 8px;
  border-left: 3px solid;
}
.track,
.track div {
  height: 9px;
  border-radius: 5px;
  background: var(--vp-c-brand-soft);
}
.track div {
  background: var(--vp-c-brand-1);
}
input {
  display: block;
  width: 100%;
  height: 44px;
  accent-color: var(--vp-c-brand-1);
}
@container (min-width: 540px) {
  .ap-visual .modes,
  .ap-visual .filters {
    grid-template-columns: repeat(3, 1fr);
  }
  .ap-visual .detail {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}
</style>
