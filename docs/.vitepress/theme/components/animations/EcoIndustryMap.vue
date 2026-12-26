<script setup lang="ts">
import { computed, ref } from 'vue'

type Tab = 'chain' | 'matrix'
const tab = ref<Tab>('chain')

const layers = [
  {
    id: 'upstream',
    step: '01',
    title: '上游核心元件与特种毛坯',
    short: '游丝 · 摆轮 · 红宝石 · 特种坯料',
    examples: 'Nivarox 游丝 / 硅游丝专利联盟 / TPT® 复合坯料 / 合成蓝宝石毛坯',
    detail: '顶级机械表最卡脖子的环节往往在最上游。摆轮游丝（调速机构）技术壁垒极高，过去高度集中在斯沃琪集团旗下 Nivarox；此后百达翡丽、劳力士、爱彼等独立大厂通过自研或联合研发硅游丝/专利游丝，才逐步摆脱单一供应链依赖。理查米尔的 Carbon/Quartz TPT® 与整块蓝宝石毛坯也属于高废品率上游壁垒。',
    takeaway: '二手启示：核心元件越稀缺专用（如特种复合壳体、专利硅游丝），越离不开原厂售后配件体系。'
  },
  {
    id: 'craft',
    step: '02',
    title: '机芯工坊与外观件制造',
    short: '基础机芯 · 复杂模块 · 表壳 · 表盘 · 表链',
    examples: '垂直自产产线 vs Vaucher / Dubois Dépraz / APRP 等顶级专业工坊',
    detail: '瑞士制表史本身就是高度专业化的分工史（Établissage）。劳力士做到几乎全链路垂直整合（自建铸造厂、陶瓷与机芯线）；百达翡丽高度垂直自产并保留日内瓦珍稀手工艺；理查米尔则走“F1 赛车架构”——早期与 Vaucher、Dubois Dépraz、APRP 深度共研复杂芯，近年同步推出 CRMA / CRMC 自产线，并自控高难度三明治壳体制造。',
    takeaway: '二手启示：外协共研绝不等于廉价代工，关键看机芯架构、定制深度、打磨标准与品牌背书。'
  },
  {
    id: 'assembly',
    step: '03',
    title: '品牌总装、精修与认证印记',
    short: '手工倒角 · 装配调校 · 整表认证',
    examples: '百达翡丽印记 / 日内瓦印记 / COSC 天文台 / 劳力士超卓天文台（-2/+2 秒）',
    detail: '同样印着“Swiss Made”（2017 年起要求至少 60% 制造成本产生于瑞士、采用符合规定的瑞士机芯并在瑞士完成装壳与最终检验；2019 年起技术研发也须在瑞士完成），工业入门表与日内瓦顶奢的工时与检验标准天差地别。百达翡丽与爱彼投入大量手工倒角与装调工时；劳力士则在百万枚工业规模下坚持整表 -2/+2 秒/天与严苛防水品控。',
    takeaway: '二手启示：验表时看的壳形倒角、桥板亮边与走时精度，本质上就是在复核这一层的出厂门槛。'
  },
  {
    id: 'market',
    step: '04',
    title: '全球一级零售与二级流通闭环',
    short: '直营沙龙 / AD → 二手商 / CPO / 拍卖行 → 官服',
    examples: '专柜配额筛选 → 香港/东京/迪拜/欧美集散流转 → 官方保养与档案延寿',
    detail: '表厂出厂只是腕表生命周期的起点。顶级腕表设计寿命以数十年计，一只百达翡丽或劳力士在生命周期内往往历经多名藏家：一级渠道负责首售筛选与形象定价，二级表商、CPO 与国际拍行承担存量流转、发现真实供需与历史价值，官方售后则兜底长期运行。',
    takeaway: '二手启示：一二级市场并非对立，而是共同支撑顶级腕表高残值与全球流通共识的同一套生态。'
  }
] as const

const activeLayer = ref(0)

const players = [
  {
    id: 'rm',
    label: '理查米尔',
    x: 100,
    y: 44,
    r: 14,
    tone: 'var(--vp-c-red-1)',
    scale: '约五千余枚 / 年',
    price: '百万级为主（数十万至千万级）',
    liquidity: '精准圈层流通 · 单笔客单天花板',
    note: '极低年产量＋先锋材质高废品率＋全球单一品牌精品店高度控盘。收表对数字建档、保修纸、花键螺丝状态及防“改碳/后钻”极其苛刻。'
  },
  {
    id: 'indie',
    label: '顶流独立制表',
    x: 68,
    y: 108,
    r: 11,
    tone: 'var(--vp-c-purple-1)',
    scale: '个位数至约千枚 / 年',
    price: '数十万至数千万级（跨度极大）',
    liquidity: '小众低频 · 拍场高溢价但变现慢',
    note: '如 F.P. Journe、Philippe Dufour、MB&F、De Bethune 等，极度依赖创始人美学与藏家社群共识，普通表商通常以寄售或定向寻货为主，少做大额压资买断。'
  },
  {
    id: 'pp',
    label: '百达翡丽',
    x: 168,
    y: 74,
    r: 16,
    tone: 'var(--vp-c-brand-1)',
    scale: '数万枚级 / 年',
    price: '二十万至千万级（跨度最完整）',
    liquidity: '热门运动快周转 · 复杂款高客单收藏',
    note: '传统高级制表终极标杆。不做官方 CPO 零售，高度依赖专业表商与国际拍行流转；极看重原装出生纸、未重抛壳形与珍稀复杂功能传承。'
  },
  {
    id: 'ap',
    label: '爱彼',
    x: 196,
    y: 126,
    r: 13,
    tone: 'var(--vp-c-yellow-1)',
    scale: '约五万枚级 / 年',
    price: '二十万至数百万级',
    liquidity: '高度集中在皇家橡树与离岸型热款',
    note: '直营化转型极彻底（精品店＋AP House），已推出 The Watch Keepers 官方认证二手。二手估值极度敏感八角表圈棱线、原厂钻圈及双编码核对。'
  },
  {
    id: 'rolex',
    label: '劳力士',
    x: 306,
    y: 156,
    r: 20,
    tone: 'var(--vp-c-green-1)',
    scale: '百万枚量级 / 年',
    price: '数万至百万级（主力十万至数十万）',
    liquidity: '全球成交体量最大 · 分钟级询价基准',
    note: '垂直工业整合与控量平衡的典范。二级价格最透明、换手最快，是新人学习定级、判抛光与算价差的最佳参照基准；2022 年底起推出 RCPO 官方二手。'
  },
  {
    id: 'groups',
    label: '上市集团常规线',
    x: 256,
    y: 192,
    r: 13,
    tone: 'var(--vp-c-text-2)',
    scale: '数万至数十万枚 / 品牌',
    price: '数万至数十万为主（高端线另计）',
    liquidity: '系列分化极大 · 多数常规在产款折价',
    note: '历峰、斯沃琪、LVMH 旗下涵盖大量优秀历史名厂（如朗格、江诗丹顿、卡地亚、欧米茄、宝玑等），但受上市公司渠道广度与产能策略影响，除少数顶流或停产限量外，收售置换须严控周转周期。'
  }
] as const

const activePlayer = ref(2) // default PP
const currentLayer = computed(() => layers[activeLayer.value])
const currentPlayer = computed(() => players[activePlayer.value])
</script>

<template>
  <section class="eco-map" aria-label="腕表产业链与品牌生态坐标图解">
    <div class="eco-map-tabs" role="group" aria-label="切换生态视角">
      <button type="button" :aria-pressed="tab === 'chain'" @click="tab = 'chain'">瑞士产业链四层分工</button>
      <button type="button" :aria-pressed="tab === 'matrix'" @click="tab = 'matrix'">产量 × 客单价生态坐标</button>
    </div>

    <template v-if="tab === 'chain'">
      <div class="chain-layout">
        <svg viewBox="0 0 360 236" role="img" aria-label="瑞士制表产业链四层架构：上游元件、专业工坊、品牌总装认证、全球一二级流通">
          <g
            v-for="(layer, idx) in layers"
            :key="layer.id"
            class="layer-node"
            :class="{ active: activeLayer === idx }"
            role="button"
            tabindex="0"
            :aria-label="`${layer.step} ${layer.title}`"
            @click="activeLayer = idx"
            @keydown.enter.prevent="activeLayer = idx"
            @keydown.space.prevent="activeLayer = idx"
          >
            <rect
              :x="12 + idx * 6"
              :y="10 + idx * 56"
              :width="336 - idx * 12"
              height="44"
              rx="10"
              :fill="activeLayer === idx ? 'var(--vp-c-brand-soft)' : 'var(--vp-c-bg)'"
              :stroke="activeLayer === idx ? 'var(--vp-c-brand-1)' : 'var(--vp-c-divider)'"
              :stroke-width="activeLayer === idx ? 2 : 1.2"
            />
            <text
              :x="30 + idx * 6"
              :y="37 + idx * 56"
              font-size="13"
              font-weight="700"
              :fill="activeLayer === idx ? 'var(--vp-c-brand-1)' : 'var(--vp-c-text-2)'"
            >
              {{ layer.step }}
            </text>
            <text
              :x="58 + idx * 6"
              :y="29 + idx * 56"
              font-size="13"
              font-weight="700"
              fill="var(--vp-c-text-1)"
            >
              {{ layer.title }}
            </text>
            <text
              :x="58 + idx * 6"
              :y="46 + idx * 56"
              font-size="11"
              fill="var(--vp-c-text-2)"
            >
              {{ layer.short }}
            </text>
            <path
              v-if="idx < layers.length - 1"
              :d="`M180 ${54 + idx * 56}V${66 + idx * 56}`"
              stroke="var(--vp-c-brand-1)"
              stroke-width="2"
              stroke-dasharray="3 2"
            />
          </g>
        </svg>

        <article class="eco-detail" aria-live="polite">
          <div class="eco-kicker">第 {{ currentLayer.step }} 层 · 点击左侧任意层级切换</div>
          <strong>{{ currentLayer.title }}</strong>
          <p class="eco-sub"><b>代表环节：</b>{{ currentLayer.examples }}</p>
          <p>{{ currentLayer.detail }}</p>
          <div class="eco-tip">{{ currentLayer.takeaway }}</div>
        </article>
      </div>
    </template>

    <template v-else>
      <div class="matrix-layout">
        <svg viewBox="0 0 360 250" role="img" aria-label="腕表品牌年产量与主流客单价生态坐标图，点选圆点查看各阵营特征">
          <!-- Axes -->
          <line x1="36" y1="220" x2="346" y2="220" stroke="var(--vp-c-divider)" stroke-width="1.5" />
          <line x1="36" y1="18" x2="36" y2="220" stroke="var(--vp-c-divider)" stroke-width="1.5" />
          <!-- Subtle grid -->
          <line x1="36" y1="74" x2="346" y2="74" stroke="var(--vp-c-divider)" stroke-dasharray="3 4" />
          <line x1="36" y1="148" x2="346" y2="148" stroke="var(--vp-c-divider)" stroke-dasharray="3 4" />
          <line x1="142" y1="18" x2="142" y2="220" stroke="var(--vp-c-divider)" stroke-dasharray="3 4" />
          <line x1="250" y1="18" x2="250" y2="220" stroke="var(--vp-c-divider)" stroke-dasharray="3 4" />
          <!-- Axis labels -->
          <text x="42" y="28" font-size="11" fill="var(--vp-c-text-2)">↑ 高客单 / 极度稀缺</text>
          <text x="344" y="238" text-anchor="end" font-size="11" fill="var(--vp-c-text-2)">年产量级（对数示意）→</text>
          <text x="46" y="238" font-size="10" fill="var(--vp-c-text-2)">百~千枚</text>
          <text x="168" y="238" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">数万枚</text>
          <text x="304" y="238" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">百万级</text>

          <g
            v-for="(p, idx) in players"
            :key="p.id"
            class="bubble"
            role="button"
            tabindex="0"
            :aria-label="p.label"
            @click="activePlayer = idx"
            @keydown.enter.prevent="activePlayer = idx"
            @keydown.space.prevent="activePlayer = idx"
          >
            <circle
              v-if="activePlayer === idx"
              :cx="p.x"
              :cy="p.y"
              :r="p.r + 6"
              fill="none"
              :stroke="p.tone"
              stroke-width="2"
              stroke-dasharray="4 3"
            />
            <circle
              :cx="p.x"
              :cy="p.y"
              :r="p.r"
              :fill="p.tone"
              :fill-opacity="activePlayer === idx ? 0.3 : 0.16"
              :stroke="p.tone"
              :stroke-width="activePlayer === idx ? 2.5 : 1.5"
            />
            <text
              :x="p.x"
              :y="p.y + p.r + 14"
              text-anchor="middle"
              font-size="11.5"
              :font-weight="activePlayer === idx ? '700' : '600'"
              :fill="activePlayer === idx ? p.tone : 'var(--vp-c-text-1)'"
            >
              {{ p.label }}
            </text>
          </g>
        </svg>

        <div class="player-chips" role="group" aria-label="快捷选择阵营或品牌">
          <button
            v-for="(p, idx) in players"
            :key="p.id"
            type="button"
            :aria-pressed="activePlayer === idx"
            @click="activePlayer = idx"
          >
            {{ p.label }}
          </button>
        </div>

        <article class="eco-detail" aria-live="polite">
          <strong>{{ currentPlayer.label }}</strong>
          <div class="eco-stats">
            <span><b>年产量级：</b>{{ currentPlayer.scale }}</span>
            <span><b>主力客单：</b>{{ currentPlayer.price }}</span>
            <span><b>二级流动性：</b>{{ currentPlayer.liquidity }}</span>
          </div>
          <p>{{ currentPlayer.note }}</p>
        </article>
      </div>
    </template>
  </section>
</template>

<style scoped>
.eco-map {
  margin: 1.2em 0;
  padding: clamp(12px, 2vw, 18px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  font-size: var(--reading-font-size, 16px);
  line-height: 1.6;
}
.eco-map-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}
.eco-map button {
  min-height: 44px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 0.9em;
  font-weight: 600;
  cursor: pointer;
}
.eco-map button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.eco-map button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.chain-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}
.eco-map svg {
  display: block;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
}
.layer-node,
.bubble {
  cursor: pointer;
}
.eco-detail {
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}
.eco-kicker {
  font-size: 0.8em;
  color: var(--vp-c-text-2);
  margin-bottom: 4px;
}
.eco-detail strong {
  display: block;
  font-size: 1.04em;
  margin-bottom: 6px;
}
.eco-sub {
  font-size: 0.88em;
  color: var(--vp-c-text-2);
  margin: 0 0 8px;
}
.eco-detail p {
  margin: 0 0 8px;
  font-size: 0.92em;
}
.eco-detail p:last-child {
  margin-bottom: 0;
}
.eco-tip {
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.88em;
  font-weight: 600;
}
.player-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0;
}
.player-chips button {
  flex: 1 1 92px;
  font-size: 0.84em;
}
.eco-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-bottom: 8px;
  font-size: 0.86em;
  color: var(--vp-c-text-2);
}
@media (max-width: 720px) {
  .chain-layout {
    grid-template-columns: 1fr;
  }
}
</style>
