<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

defineProps<{ cards?: boolean }>()
const filters = ['全部材质', '金属壳链（可谨慎专业修整）', '不可抛补或不可逆损耗（胶带/珐琅/稀有钛）']
const filter = ref(0)
const rows = [
  [
    '316L 精钢 (A)',
    '5711/1A · 5212A',
    '外科级 316L 精钢，无贵金属印记。产量严控，二手热门钢款常见价格反超金款。',
    '先核型号后缀，再用斜光看表圈拉丝和倒角是否被磨圆。',
  ],
  [
    '18K 白金 (G)',
    '5811/1G · 5740/1G',
    '外观与精钢极近，同体积的白金明显更重。称重时须对齐表带配置和链节数。',
    '先查表背 Au750、圣伯纳犬头、天平和 PPCo，再称重对照同款原装表。',
  ],
  [
    '18K 黄金与玫瑰金 (J / R)',
    '5711J · 5711/1R',
    '5711J 为黄金壳配皮带。5711/1R 的表壳与整条链带均为 18K 玫瑰金。',
    '分别核验表壳与表扣的贵金属印记，再看表耳厚度。',
  ],
  [
    '钢金间金 (AR)',
    '5980/1AR · 5821/1AR',
    '八角壳与方壳均有钢金分区，表圈、中节和表冠为玫瑰金。',
    '逐区核对五处用料，再看钢金交界有无过抛或换节。',
  ],
  [
    '950 铂金 (P)',
    '5711/1P · 5822P · 6301P',
    '银白色，密度高于精钢和常见 18K 白金。暗钻位置与形状随型号变化。',
    '按型号找暗钻，再核 Pt950、同配置克重与出生纸。',
  ],
  [
    '极罕见钛金属 (T · Only Watch/孤品)',
    '5208T · 5524T',
    '轻盈，孤品的原始表面与来源记录尤其重要。',
    '先查拍卖档案与来源文件，核对原始纹理，勿自行抛磨。',
  ],
  [
    'Tropical 复合胶带与大明火珐琅盘',
    '5167A · 5168G（胶带）／ 5370P（珐琅）',
    '胶带裁短不可接回，珐琅裂纹与崩边无法抛补。',
    '胶带先量合扣腕围并数两侧余格。珐琅盘用斜光放大查裂纹与边缘缺口。',
  ],
]
const modes = [rows[0][0], rows[1][0], '18K 黄金 / 玫瑰金 (J / R)', rows[3][0], '950 铂金 (P) 与暗钻位', 'Tropical 复合胶带']
const selected = ref(0)
const mode = computed(() => rows[selected.value])
const parts = ['八角／方壳表圈', '链带中节', '表冠', '中壳与护耳', '两侧外链节']
const pins = [[206, 67], [160, 235], [254, 128], [75, 128], [121, 235]]
const diamonds = [
  ['传统 6 点壳缘圆钻 (5236P / 5370P 等)', '稍倾表壳，在 6 点两表耳之间的表壳下缘找隐蔽圆钻（注：5711/1P 40 周年款圆钻在 6 点表圈上）。', '6 点壳缘'],
  ['Cubitus 6 点表圈长方钻 (5822P)', '沿 6 点表圈下侧边缘找长阶梯方钻，注意它在表圈上。', '6 点表圈'],
  ['大自鸣 12 点圆钻 (6301P)', '6 点两表耳间留给自鸣／静音滑块，圆钻移至 12 点两表耳之间。', '12 点壳缘'],
]
const diamond = ref(0)
const platinum = computed(() => selected.value === 4)
const chime = computed(() => platinum.value && diamond.value === 2)
const square = computed(() => platinum.value && diamond.value === 1)
const uid = useId()
const metals = {
  silver: ['#828e99', '#edf2f5', '#a3afba', '#fafafa', '#87949e'],
  rose: ['#a96046', '#ffddbd', '#ce8662', '#ffe6d0', '#aa6044'],
}
const paint = (i: number) =>
  'url(#' + uid + (selected.value === 2 || (selected.value === 3 && i < 3) ? 'rose' : 'silver') + ')'
</script>

<template>
  <section v-if="cards" class="pp-visual">
    <strong>百达翡丽七大材质收表决策卡</strong>
    <div class="choices filters">
      <button v-for="(label, i) in filters" :key="label" :aria-pressed="filter === i" @click="filter = i">
        {{ label }}
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <template v-for="([name, models, feature, check], i) in rows" :key="name">
        <article v-if="!filter || filter === (i < 5 ? 1 : 2)">
          <b>{{ name }}</b>
          <small>{{ models }}</small>
          <div>{{ feature }}</div>
          <small><b :class="i < 5 ? 'accent' : 'red'">验货第一步</b> {{ check }}</small>
        </article>
      </template>
    </div>
  </section>
  <section v-else class="pp-visual">
    <strong>壳料分区、银白三兄弟鉴别与铂金暗钻全景图</strong>
    <div class="choices modes">
      <button v-for="(name, i) in modes" :key="name" :aria-pressed="selected === i" @click="selected = i">
        {{ name }}
      </button>
    </div>
    <div v-if="platinum" class="choices filters">
      <button v-for="([label], i) in diamonds" :key="label" :aria-pressed="diamond === i" @click="diamond = i">
        {{ label }}
      </button>
    </div>
    <div class="tiles detail" aria-live="polite">
      <svg v-if="selected === 5" viewBox="0 0 320 216" role="img" aria-label="Tropical 胶带经纬格纹、裁切格线与复合胶层剖面">
        <defs>
          <pattern :id="uid + 'grid'" width="24" height="18" patternUnits="userSpaceOnUse">
            <rect width="24" height="18" fill="var(--vp-c-text-1)" />
            <rect x="1" y="1" width="22" height="16" rx="3" fill="var(--vp-c-text-2)" />
          </pattern>
        </defs>
        <text x="82" y="22">经纬格纹</text>
        <text x="232" y="22">背面裁切格线</text>
        <rect x="14" y="36" width="136" height="90" rx="7" :fill="'url(#' + uid + 'grid)'" />
        <rect x="170" y="36" width="124" height="90" rx="7" fill="var(--vp-c-text-2)" />
        <path v-for="i in 4" :key="i" :d="'M170 ' + (36 + i * 18) + 'h124'" stroke="var(--vp-c-bg)" />
        <path d="M160 90H304" stroke="var(--vp-c-danger-1)" stroke-width="3" stroke-dasharray="7 3" />
        <g transform="translate(14 154)">
          <rect width="292" height="24" rx="6" />
          <path d="M0 12H292" stroke="var(--vp-c-text-2)" stroke-width="10" />
          <path d="M0 12H292" stroke="var(--vp-c-bg)" stroke-dasharray="3 5" />
        </g>
        <text x="160" y="202">复合橡胶剖面 · 示意</text>
      </svg>
      <svg v-else viewBox="0 0 320 316" role="img" :aria-label="platinum ? diamonds[diamond][1] : mode[0] + '用料与验货示意'">
        <defs>
          <linearGradient v-for="(colors, metal) in metals" :key="metal" :id="uid + metal">
            <stop
              v-for="(color, i) in colors"
              :key="i" :offset="i / 4" :stop-color="color"
            />
          </linearGradient>
          <g :id="uid + 'gem'" fill="#e5faff" stroke="#146991" stroke-width="1.2">
            <path v-if="square" d="M-18 -7H18V7H-18ZM-13 -4H13V4H-13ZM-18 -7L-13 -4M18 -7L13 -4M18 7L13 4M-18 7L-13 4" />
            <g v-else>
              <circle r="10" />
              <path d="M0 -10L10 0 0 10 -10 0ZM-7 -7H7V7H-7Z" fill="none" />
            </g>
          </g>
        </defs>
        <g stroke="#505c68" stroke-width="1">
          <g v-for="side in [1, -1]" :key="side" :transform="'translate(160 128) scale(1 ' + side + ')'">
            <rect v-if="chime || square" x="-40" y="80" width="80" height="46" rx="3" fill="var(--vp-c-text-2)" />
            <g v-else v-for="i in 3" :key="i" :transform="'translate(0 ' + (65 + i * 20) + ')'">
              <rect v-for="x in [-52, 22]" :key="x" :x="x" y="-11" width="30" height="20" rx="4" :fill="paint(4)" />
              <rect x="-22" y="-8" width="44" height="20" rx="5" :fill="paint(1)" />
            </g>
            <path d="M-72 0L-58 92H-40V78H40V92H58L72 0" :fill="paint(3)" />
          </g>
          <rect :x="chime ? 240 : 230" y="115" :width="chime ? 27 : 37" height="26" rx="5" :fill="paint(2)" />
          <path v-for="i in 5" :key="i" :d="'M244 ' + (116 + i * 4) + 'h21'" />
          <rect v-if="!chime" x="64" y="105" width="177" height="46" rx="9" :fill="paint(3)" />
          <g transform="translate(160 128)" :fill="paint(3)">
            <circle v-if="chime" r="84" />
            <rect v-else x="-81" y="-84" width="162" height="168" :rx="square ? 24 : 55" />
            <g v-for="i in [1, .83]" :key="i" :transform="'scale(' + i + ')'" :fill="i === 1 ? paint(0) : '#19364b'">
              <circle v-if="chime" r="75" />
              <rect v-else-if="square" x="-75" y="-75" width="150" height="150" rx="20" />
              <path v-else d="M-30 -75H30Q43 -75 52 -65L66 -50Q75 -40 75 -28V28Q75 40 66 50L52 65Q43 75 30 75H-30Q-43 75 -52 65L-66 50Q-75 40 -75 28V-28Q-75 -40 -66 -50L-52 -65Q-43 -75 -30 -75Z" />
            </g>
          </g>
        </g>
        <g transform="translate(160 128)" stroke="#eef6fa">
          <path v-for="i in 12" :key="i" :transform="'rotate(' + i * 30 + ')'" d="M0 -57v10" stroke-width="4" />
          <path d="M-26 -16L0 0 36 -21" fill="none" stroke-width="5" stroke-linecap="round" />
          <circle r="4" fill="#eef6fa" />
          <text y="32" stroke="none" fill="#eef6fa">{{ ['A', 'G', 'R', 'AR', 'P'][selected] }}</text>
        </g>
        <g v-if="selected === 3">
          <g v-for="([x, y], i) in pins" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
            <circle r="11" :fill="i < 3 ? '#803c28' : '#26394a'" stroke="white" />
            <text y="5" fill="white" font-weight="bold">{{ i + 1 }}</text>
          </g>
          <text x="160" y="289">①–③ 玫瑰金 · ④–⑤ 精钢</text>
        </g>
        <g v-else-if="platinum">
          <g v-if="chime">
            <rect x="133" y="204" width="54" height="14" rx="7" fill="#334556" stroke="white" />
            <rect x="136" y="206" width="24" height="10" rx="5" :fill="paint(3)" />
            <path d="M187 211H230L246 226" stroke="currentColor" fill="none" />
            <text x="257" y="244">自鸣／静音</text>
          </g>
          <g :transform="'translate(160 ' + (chime ? 44 : square ? 200 : 211) + ')'">
            <use :href="'#' + uid + 'gem'" transform="scale(.55)" />
            <path d="M12 0H130" stroke="currentColor" stroke-dasharray="3 3" />
            <circle cx="119" r="26" fill="var(--vp-c-bg)" stroke="currentColor" />
            <use :href="'#' + uid + 'gem'" x="119" />
          </g>
          <rect x="30" y="271" width="128" height="26" rx="9" :fill="paint(3)" stroke="#505c68" />
          <use :href="'#' + uid + 'gem'" x="94" y="284" />
          <text x="230" y="289">{{ diamonds[diamond][2] }} · 侧视</text>
        </g>
        <g v-else-if="selected">
          <g v-for="(mark, i) in ['Au750', '圣伯纳犬头', '天平', 'PPCo']" :key="mark" :transform="'translate(' + [40, 126, 207, 278][i] + ' 285)'">
            <rect :x="i === 1 ? -43 : -32" y="-14" :width="i === 1 ? 86 : 64" height="28" rx="6" fill="none" stroke="currentColor" />
            <text y="5">{{ mark }}</text>
          </g>
        </g>
        <text v-else x="160" y="289">316L 精钢 · 无贵金属印记</text>
      </svg>
      <article v-if="selected === 5">
        <b>5167A · 5168G</b>
        <small>翻到胶带背面，从表扣向表耳逐格清点，左右分开记录。</small>
        <strong class="red">按腕围裁剪后不可接回，收表必测合扣腕围与两侧剩余格数。</strong>
      </article>
      <article v-else>
        <b>{{ mode[1] }}</b>
        <small>{{ mode[2] }}</small>
        <template v-if="selected === 3">
          <div v-for="(name, i) in parts" :key="name" class="part">
            <span>{{ i + 1 }} {{ name }}</span><b>{{ i < 3 ? '18K 玫瑰金' : '316L 精钢' }}</b>
          </div>
        </template>
        <template v-if="platinum">
          <div>{{ diamonds[diamond][1] }}</div>
          <strong class="red">6 点有钻 ≠ 铂金铁证，须叠核 Pt950 印记＋克重＋出生纸，严防白金壳后打孔镶假暗钻。</strong>
        </template>
        <strong v-else class="accent">{{ mode[3] }}</strong>
      </article>
    </div>
  </section>
</template>

<style scoped>
.choices {
  margin-top: 8px;
}
.pp-visual .modes {
  grid-template-columns: repeat(2, 1fr);
}
.pp-visual .filters,
.pp-visual .detail {
  grid-template-columns: 1fr;
}
.detail svg {
  max-width: 360px;
}
.part {
  display: flex;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 0;
  border-top: 1px solid var(--vp-c-divider);
}
article small {
  margin: 6px 0;
}
strong.red {
  display: block;
  margin-top: 8px;
  padding: 8px;
  border-left: 3px solid;
  background: var(--vp-c-danger-soft);
}
@container (min-width: 540px) {
  .pp-visual .modes,
  .pp-visual .filters {
    grid-template-columns: repeat(3, 1fr);
  }
  .pp-visual .detail {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}
</style>
