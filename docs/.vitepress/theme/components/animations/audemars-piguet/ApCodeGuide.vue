<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ view: 'metals' | 'finishes' | 'straps' | 'traps' }>()
const id = useId()
const metal = ref(0)
const finish = ref(0)
const strap = ref(0)
const gold = 'Au750+AP'
const plain = '无印记'
const ceramic = '无贵金属印记 · 底盖框材质按具体完整型号核对（钛或玫瑰金）。'
const metals = [
  ['ST', '精钢 316L', '#99acbd', plain, '15510ST', 'royal-oak/15510'],
  ['OR', '18K 玫瑰金', '#d68c69', gold, '15510OR', 'royal-oak/15510'],
  ['BA', '18K 黄金', '#dfae42', gold, '16202BA', 'royal-oak/16202'],
  ['BC', '18K 白金', '#c4bfb6', gold, '15407BC', 'royal-oak/15407'],
  ['PT', '950 铂金', '#c5d9e6', 'Pt950+AP', '16202PT', 'royal-oak/16202'],
  ['TI', '钛金属', '#77828c', plain, '离岸材质对照 · 26238', 'royal-oak-offshore/26238'],
  [
    'XT',
    '钛金属＋钯基 BMG 块状金属玻璃',
    '#77828c',
    'Pd500（含钯量不低于 50%）· 2021 Only Watch 15202XT 首用，2023 16202XT 首款量产。',
    '16202XT',
    'royal-oak/16202',
  ],
  [
    'SG',
    '18K 沙金 · Sand Gold',
    '#d6ad91',
    gold + ' · 2024 年首秀于 26735SG 镂空陀飞轮的金铜钯合金，随光线冷暖切换。',
    '白金对照 · 15407BC',
    'royal-oak/15407',
  ],
  ['CE', '黑陶瓷', '#20242b', ceramic, '15416CE', 'royal-oak/15416'],
  ['CB', '白陶瓷', '#f3f4f7', ceramic, '15416CB', 'royal-oak/15416'],
  ['CD', '云夜蓝 50 陶瓷（2025 · 另含 26420SO 钢陶款）', '#122e58', ceramic, '15416CD', 'royal-oak/15416'],
  ['FC / FO / AU', '碳纤维与老离岸锻造碳复合码', '#373d43', '官方历史码：FC=碳纤维、FO=锻造碳+陶瓷、OS=锻造碳+钢、AU=三材以上复合（如 15706AU）。', '新款离岸对照 · 26238', 'royal-oak-offshore/26238'],
] as const
const finishes = [
  ['.OO', '常规素圈（无镶钻/霜金）', '常规款为拉丝配抛光倒角；注意 16202XT 的 .OO 为镜面 BMG 素圈。'],
  [
    '.ZZ',
    '原厂镶钻圈',
    '37/34mm 皇橡（15551/77451）每边 5 颗共 40 钻；37mm 离岸 26231 每边 4 颗共 32 钻。亦有长方钻款。',
  ],
  ['.GG', '佛罗伦萨锤击霜金 · Frosted Gold', '锤击形成细密凹痕，转动时可见细碎反光，严禁抛光。'],
  ['.YY', '原厂彩色宝石／彩虹圈', '逐段核对长方宝石的色序与原厂配置。'],
] as const
const straps = [
  [
    '金属/陶瓷链带',
    [
      ['1240', '2012+ Jumbo 超薄（早期 15202 用 0944）'],
      ['1220', '旧代 41mm · 15500 / 26331 / 26239'],
      ['1320', '2022 年起 41mm 递减薄 · 15510 / 26240'],
      ['1225', '41mm 全陶瓷 · 15416 / 26240CE'],
      ['1356 / 1361', '37mm / 34mm 递减薄'],
      ['1266', '34mm 陶瓷 · 77350（部分型号可带 .A 后缀）'],
      ['2000 / 1300', '42mm 离岸 · 全金快拆 / 全陶（CE/CD）无快拆'],
    ],
  ],
  [
    '皮带/胶带',
    [
      ['D315CR / D002CR', '蓝色 / 黑色鳄鱼皮示例'],
      ['A052CA / A085CA', '现行离岸原配胶带示例（快拆须核对表耳版本）'],
      ['D010CA', '2018 年早期离岸 26231ST 胶带示例（传统螺丝杆无快拆）'],
    ],
  ],
] as const
const traps = [
  [
    '50 周年蓝盘、常规蓝盘与黑盘',
    [
      ['15510ST.OO.1320ST', '.01', '2022 年 50 周年蓝盘'],
      ['15510ST.OO.1320ST', '.06', '2023 年起常规蓝盘'],
      ['15510ST.OO.1320ST', '.07', '常规黑盘'],
    ],
    '按完整型号核对配置与盘色，绝不盲猜尾码！部分型号末尾还会带 .A 后缀（如 77350CE...01.A）。',
  ],
  [
    '同表头，不同链带价差巨大',
    [
      ['15510OR.OO.', '1320OR.03', '蓝盘 · 全玫瑰金链带'],
      ['15510OR.OO.', 'D315CR.02', '蓝盘 · 蓝色鳄鱼皮带'],
    ],
    '先确认原配链带，再比价。',
  ],
  [
    '无秒针双针防错价',
    [
      ['67650', 'ST', '33mm 石英密底 · 12 点 AP 标'],
      ['2012+ 15202', ' / 16202', '39mm 机械背透 · 6 点 AP 标（早期 15202 曾为 12 点 AP 标）'],
    ],
    '两针款先看尺寸、底盖与世代 AP 标位置。',
  ],
  [
    '电子绿保卡不印尾码',
    [
      ['DESCRIPTION', '', '绿卡背面仅印 Royal Oak 等系列泛称'],
      ['AP Account', ' ＋ 原始凭证', '核查原厂盘色、钻圈和链带'],
    ],
    '仅凭绿卡无法确认四段完整配置。',
  ],
] as const
const material = computed(() => metals[metal.value])
const selected = computed(() => finishes[finish.value])
const mirror = computed(() => material.value[0] === 'XT')
const highlight = computed(() => {
  switch (material.value[0]) {
    case 'SG': return '#e5e6ed'
    case 'CE': return '#555d66'
    case 'CD': return '#40648c'
    case 'FC / FO / AU': return '#626971'
    case 'TI':
    case 'XT': return '#a5b0ba'
    default: return '#fff'
  }
})
const bezel = 'M-41.42-100H41.42L100-41.42V41.42L41.42 100H-41.42L-100 41.42V-41.42Z'
const rainbow = ['#bc3861', '#ed6639', '#ffab32', '#eaca47', '#86b344', '#22987d', '#189cc9', '#3467cc', '#674fc3', '#a638a4']
</script>

<template>
  <section class="ap-visual">
    <template v-if="view === 'traps'">
      <strong>二手读码四大高频防坑特例</strong>
      <div class="tiles">
        <article v-for="[title, rows, note] in traps" :key="title">
          <strong>{{ title }}</strong>
          <div v-for="[base, diff, label] in rows" :key="base + diff" class="row">
            <b>{{ base }}<span class="accent">{{ diff }}</span></b>
            <small>{{ label }}</small>
          </div>
          <div class="warning">{{ note }}</div>
        </article>
      </div>
    </template>
    <template v-else-if="view === 'straps'">
      <strong>第三段 · 链带与表带密码对照</strong>
      <div class="choices">
        <button v-for="([name], i) in straps" :key="name" :aria-pressed="strap === i" @click="strap = i">
          {{ name }}
        </button>
      </div>
      <article aria-live="polite" aria-atomic="true">
        <svg v-if="strap === 0" viewBox="0 0 300 94" role="img" aria-label="1220 等厚，1320 从表头向表扣逐节减薄">
          <text x="92" y="15">表头</text>
          <text x="272" y="15">表扣</text>
          <g v-for="(code, i) in ['1220', '1320']" :key="code" :transform="'translate(0 ' + (26 + i * 36) + ')'">
            <text x="34" y="16">{{ code }}</text>
            <g v-for="(_, j) in 7" :key="j" :transform="'translate(' + (76 + j * 30) + ' 0)'">
              <rect width="28" :height="22 - i * j * 2" rx="3" fill="#98a9ba" stroke="#566675" />
              <path d="M3 3H25" stroke="#eef6ff" stroke-width="2" />
              <circle cx="14" :cy="11 - i * j" r="2.5" fill="#475564" />
            </g>
          </g>
        </svg>
        <svg v-else viewBox="0 0 300 100" role="img" aria-label="离岸表耳背面的两个快拆按钮">
          <rect x="77" y="40" width="146" height="56" rx="5" fill="#26394b" />
          <path d="M55 6H245V64H202V34H98V64H55Z" fill="#98a9ba" stroke="#536675" />
          <g v-for="x in [77, 223]" :key="x" :transform="'translate(' + x + ' 46)'">
            <rect x="-13" y="-10" width="26" height="20" rx="6" fill="#293c51" />
            <rect x="-10" y="-7" width="20" height="14" rx="4" fill="#f2c46c" />
            <path d="M-6 0H6" stroke="#825429" stroke-width="2" />
          </g>
          <text x="150" y="73" fill="white">表耳背面双键</text>
        </svg>
        <div v-if="strap === 0" class="warning">1220 等厚，1320 逐节减薄，余节不通用！</div>
        <div v-for="[code, label] in straps[strap][1]" :key="code" class="band">
          <b class="accent">{{ code }}</b>
          <span>{{ label }}</span>
        </div>
      </article>
    </template>
    <template v-else>
      <strong>{{ view === 'metals' ? '第一段 · 表壳材质字母全谱速查' : '第二段 · 外观与表圈修饰码' }}</strong>
      <div class="choices codes" :class="{ metals: view === 'metals' }">
        <button
          v-for="([code], i) in view === 'metals' ? metals : finishes"
          :key="code"
          :aria-pressed="(view === 'metals' ? metal : finish) === i"
          @click="view === 'metals' ? (metal = i) : (finish = i)"
        >
          {{ code }}
        </button>
      </div>
      <article class="result" aria-live="polite" aria-atomic="true">
        <svg v-if="view === 'metals'" viewBox="-135 -148 270 296" role="img" :aria-label="material[1] + ' 配色示意'">
          <defs>
            <linearGradient :id="id + 'body'" x2="100%" y2="20%">
              <stop :stop-color="material[2]" />
              <stop offset=".36" :stop-color="material[2]" />
              <stop offset=".52" :stop-color="highlight" />
              <stop offset=".75" :stop-color="material[0] === 'SG' ? '#b9bdc8' : material[2]" />
              <stop offset="1" :stop-color="material[2]" />
            </linearGradient>
            <linearGradient :id="id + 'mirror'" x2="80%" y2="60%">
              <stop stop-color="#394459" />
              <stop offset=".38" stop-color="white" />
              <stop offset=".42" stop-color="#475363" />
              <stop offset=".8" stop-color="#f8fcff" />
              <stop offset="1" stop-color="#596879" />
            </linearGradient>
          </defs>
          <g :fill="'url(#' + id + 'body)'" stroke="#536172">
            <g v-for="side in [0, 180]" :key="side" :transform="'rotate(' + side + ')'">
              <g v-for="y in [103, 125]" :key="y">
                <rect x="-56" :y="y" width="112" height="21" rx="4" />
                <rect v-for="x in [-34, 18]" :key="x" :x="x" :y="y - 7" width="16" height="14" rx="2"
                  :fill="mirror ? 'url(#' + id + 'mirror)' : material[2]" />
              </g>
            </g>
            <rect x="104" y="-14" width="16" height="28" rx="5" />
            <path :d="bezel" transform="scale(1.075)" />
            <path :d="bezel" :fill="mirror ? 'url(#' + id + 'mirror)' : undefined" stroke-width="2" />
            <circle r="81" :fill="mirror ? '#502032' : '#152c41'" stroke-width="4" />
          </g>
          <g stroke="#eef6ff" stroke-linecap="round">
            <path v-for="i in 12" :key="i" :transform="'rotate(' + i * 30 + ')'" d="M0-71V-60" stroke-width="4" />
            <path d="M-32-18L0 0L47-27" fill="none" stroke-width="5" />
            <circle r="4" fill="#ddb674" />
          </g>
          <text y="42" fill="white" style="font-size: 18px">{{ material[0] }}</text>
          <g v-for="(_, i) in 8" :key="i" :transform="'rotate(' + (22.5 + i * 45) + ') translate(0 -96)'">
            <path d="M-8 0L-4-7H4L8 0L4 7H-4Z" fill="#eef2f6" stroke="#394759" />
            <path d="M-6 0H6" stroke="#354253" stroke-width="2" />
          </g>
        </svg>
        <svg v-else viewBox="-56 -112 168 92" role="img" :aria-label="selected[1] + ' · 两段表圈放大图'">
          <defs>
            <pattern :id="id + 'brush'" width="2" height="2" patternUnits="userSpaceOnUse">
              <rect width="2" height="2" fill="#afbecd" />
              <path d="M0 0V2" stroke="#e4edf4" stroke-width=".8" />
            </pattern>
            <pattern :id="id + 'frost'" width="7" height="6" patternUnits="userSpaceOnUse">
              <rect width="7" height="6" fill="#d5a283" />
              <path d="M1 2l1-1M4 5l1-2M6 1v1" stroke="#966449" />
              <path d="M1 3l2-1M4 6l2-2M6 2h1" stroke="#fff2d7" />
            </pattern>
          </defs>
          <path d="M-51-100H41.42L100-41.42V-25H77A81 81 0 0 0-51-63Z"
            :fill="'url(#' + id + (selected[0] === '.GG' ? 'frost' : 'brush') + ')'" stroke="#647689" />
          <path d="M-51-63A81 81 0 0 1 77-25L-51-25Z" fill="#172f45" stroke="#718297" stroke-width="2" />
          <g v-for="(angle, side) in [0, 45]" :key="angle" :transform="'rotate(' + angle + ')'">
            <g v-for="(x, j) in [-24, -12, 0, 12, 24]" :key="x" :transform="'translate(' + x + ' -91)'">
              <g v-if="selected[0] === '.ZZ'" stroke="#738da6" stroke-width=".55">
                <circle r="5.6" fill="#f4fcff" />
                <path d="M-5 0L0-5L5 0L0 5ZM-3-3H3V3H-3Z" fill="#d1ebff" />
              </g>
              <g v-if="selected[0] === '.YY'">
                <rect x="-5.6" y="-6.5" width="11.2" height="13" :fill="rainbow[side * 5 + j]" />
                <path d="M-5 6V-6H5L3-4H-3V4Z" fill="white" opacity=".5" />
              </g>
            </g>
          </g>
          <g v-for="angle in [-22.5, 22.5, 67.5]" :key="angle" :transform="'rotate(' + angle + ') translate(0 -96)'">
            <path d="M-7 0L-3.5-6H3.5L7 0L3.5 6H-3.5Z" fill="#eef2f6" stroke="#394759" />
            <path d="M-5 0H5" stroke="#354253" stroke-width="1.6" />
          </g>
        </svg>
        <div v-if="view === 'metals'">
          <strong class="accent">{{ material[0] }} · {{ material[1] }}</strong>
          <div>贵金属印记 · {{ material[3] }}</div>
          <a :href="withBase('/brands/audemars-piguet/' + material[5])">{{ material[4] }}</a>
          <small>仅示意材质配色，链带和印记以实款为准。</small>
        </div>
        <div v-else>
          <strong class="accent">{{ selected[0] }} · {{ selected[1] }}</strong>
          <div>{{ selected[2] }}</div>
        </div>
      </article>
      <div v-if="view === 'finishes'" class="warning">
        BC 是第一/三段的白金材质码，不要误当作第二段外观码；绿保卡背面不印四段尾码，防后镶必核 AP Account 或原厂凭证。
      </div>
    </template>
  </section>
</template>

<style scoped>
.choices,
.tiles,
.warning,
.row {
  margin-top: 8px;
}
.choices {
  grid-template-columns: repeat(2, 1fr);
}
.choices.codes {
  grid-template-columns: repeat(4, 1fr);
}
.result,
.band {
  display: grid;
  align-items: center;
  gap: 12px;
}
.result svg {
  max-width: 250px;
}
.result a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.band {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider);
  gap: 2px;
}
b,
.codes button {
  font-family: var(--vp-font-family-mono);
}
.row b {
  display: inline-block;
  padding: 2px 9px;
  background: var(--vp-c-bg-soft);
  border-radius: 20px;
  font-size: 0.88em;
}
.row .accent {
  background: var(--vp-c-brand-soft);
}
@container (min-width: 490px) {
  .result {
    grid-template-columns: 42% 1fr;
  }
  .band {
    grid-template-columns: 36% 1fr;
  }
  .choices.metals {
    grid-template-columns: repeat(6, 1fr);
  }
}
</style>
