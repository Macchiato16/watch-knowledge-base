<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  kind: 'calendar' | 'waterfall' | 'weights' | 'service'
}>()

// 1. Annual industry calendar
const calendarIdx = ref(1)
const calendarNodes = [
  {
    month: '1 月',
    x: 34,
    short: '公价调价窗',
    title: '年初品牌公价与汇率调整窗口',
    primary: '多家瑞士品牌习惯在年初（或年中汇率剧烈波动时）同步调整全球建议零售价（RRP），贵金属款受金价影响尤为敏感。',
    secondary: '热门超公价款公价上调后，二级市场心理锚点常随之抬高；但常规折价款未必同步跟涨，反而可能拉大公价与市价落差。'
  },
  {
    month: '3–4 月',
    x: 112,
    short: '日内瓦表展',
    title: '日内瓦“钟表与奇迹”（Watches & Wonders）新品与停产潮',
    primary: '全年最核心发布节点：劳力士、百达翡丽等集中公布新款、换代机芯与新盘面，同时官方目录悄然下架停产旧款。',
    secondary: '停产传闻期往往先引发一波提前炒作，官宣当日冲高最剧烈，随后随着余货与获利盘释放逐步回归真实供需——最忌在情绪最高点盲目高价追收。'
  },
  {
    month: '5 月',
    x: 190,
    short: '日内瓦春拍',
    title: '日内瓦与香港春季顶级钟表拍卖',
    primary: 'Phillips、佳士得、苏富比等在日内瓦与香港集中上拍稀缺百达翡丽、早期理查米尔与博物馆级古董劳力士。',
    secondary: '确立全年高端收藏风向标。读新闻必须把“含佣总价”换算回“落槌价”，并区分孤品/特殊出处与常规流通款。'
  },
  {
    month: '9–10 月',
    x: 268,
    short: '下半场新品',
    title: '独立发布、区域特别版与旺季备货',
    primary: '理查米尔、爱彼等不固定绑定单一表展的品牌常在全年分散发布联名或限量款；欧美与亚洲进入节庆季前备货。',
    secondary: '同行调货与备货需求回温，热门现货流转加快，同时也是清理滞销库存、优化账期结构的关键窗口。'
  },
  {
    month: '11 月',
    x: 346,
    short: '日内瓦/港秋拍',
    title: '日内瓦与香港秋拍收官 + 年底盘点',
    primary: '年度压轴拍卖季（含不定期 Only Watch 等慈善孤品大事件），叠加年底企业采购与送礼消费高峰。',
    secondary: '快周转硬通货年底需求旺盛，但高客单藏家往往会参考秋拍结果重新校准明年预算与心理价位。'
  }
] as const
const activeCalendar = computed(() => calendarNodes[calendarIdx.value])

// 2. Price waterfall
const marketType = ref<'premium' | 'discount'>('premium')
const waterfallConfig = computed(() =>
  marketType.value === 'premium'
    ? {
        rrpLineX: 242,
        rrpLabel: '官方公价 RRP（排队 / 配额门槛）',
        bars: [
          { label: '① 平台公开挂牌价', sub: 'Asking · 含议价与税运', w: 230, tone: 'var(--vp-c-text-2)' },
          { label: '② 二级真实零售价', sub: 'Retail · 含检测与售后', w: 196, tone: 'var(--vp-c-brand-1)' },
          { label: '③ 同行批发基准价', sub: 'Trade · B2B 流转锚点', w: 174, tone: 'var(--vp-c-yellow-1)' },
          { label: '④ 客户现金回收价', sub: 'Buy-in · 扣资金与回调风险', w: 154, tone: 'var(--vp-c-green-1)' }
        ],
        note: '热门超公价款（如热门钢迪、鹦鹉螺主力款、核心 RM）：官方公价落在二级成交价左侧，溢价买的是“零等待现货与确定性”，绝不是专柜就能按标价随便提货。'
      }
    : {
        rrpLineX: 348,
        rrpLabel: '官方公价 RRP（专柜易现货购得）',
        bars: [
          { label: '① 平台公开挂牌价', sub: 'Asking · 卖方期望价', w: 180, tone: 'var(--vp-c-text-2)' },
          { label: '② 二级真实零售价', sub: 'Retail · 折价流通带', w: 152, tone: 'var(--vp-c-brand-1)' },
          { label: '③ 同行批发基准价', sub: 'Trade · 需控周转周期', w: 130, tone: 'var(--vp-c-yellow-1)' },
          { label: '④ 客户现金回收价', sub: 'Buy-in · 预留较宽安全边际', w: 110, tone: 'var(--vp-c-green-1)' }
        ],
        note: '常规折价款（如非热门正装或产能宽裕贵金属款）：专柜无需漫长等待即可买到，一旦离柜便按高端耐用品折旧，官方公价高于整个二级价格瀑布。'
      }
)

// 3. Five-dimension valuation weights
const weightType = ref<'rolex' | 'pp' | 'rm'>('pp')
const weightProfiles = {
  rolex: {
    name: '热门钢款运动表（如劳力士钢迪 / 水鬼）',
    bars: [
      { label: '附件与原卡完整度', val: 72, hint: '单表仍能快转，大全套溢价清晰可控' },
      { label: '壳形骨相与抛光', val: 84, hint: '看表耳对称、陶瓷圈刻度、测速/潜水圈与表扣皇冠深浅' },
      { label: '原装对期与防改件', val: 86, hint: '严防后改盘面、后镶钻与非原厂圈片' },
      { label: '机芯走时与整备费', val: 68, hint: '劳服标准透明，常规保养成本相对可控' },
      { label: '稀缺符号与出处', val: 60, hint: '特殊盘色、稀有配置与停产末期年份额外加分' }
    ]
  },
  pp: {
    name: '顶奢复杂与收藏款（如百达翡丽）',
    bars: [
      { label: '附件与原卡完整度', val: 95, hint: '原始出生纸极其关键，档案摘录不能替代' },
      { label: '壳形骨相与抛光', val: 94, hint: '未抛原装倒角与金标印记决定藏家是否出手' },
      { label: '原装对期与防改件', val: 92, hint: '老款换现代服务盘针会明显拉低收藏溢价' },
      { label: '机芯走时与整备费', val: 88, hint: '复杂芯官服周期长、费用高，须提前计提' },
      { label: '稀缺符号与出处', val: 90, hint: '蒂芙尼双签、珍稀珐琅与名家出处溢价巨大' }
    ]
  },
  rm: {
    name: '先锋复合材质款（如理查米尔）',
    bars: [
      { label: '附件与原卡完整度', val: 94, hint: '按型号与年份核对原配保修凭证、服务册及适用的数字建档' },
      { label: '壳形骨相与抛光', val: 96, hint: 'TPT 分层、陶瓷崩角、035 露白皆不可抛补' },
      { label: '原装对期与防改件', val: 98, hint: '严防“素壳改碳”、后钻与非原厂表带扣' },
      { label: '机芯走时与整备费', val: 92, hint: '高度绑定官服，花键螺丝拧花即高危红线' },
      { label: '稀缺符号与出处', val: 84, hint: '限量序号、运动员联名与热门配色拉动显著' }
    ]
  }
} as const
const activeWeights = computed(() => weightProfiles[weightType.value])

// 4. After-sales routing decision
const serviceIdx = ref(0)
const serviceCases = [
  {
    short: '走快 / 疑似受磁',
    route: '合作技师初测 + 消磁',
    tone: 'var(--vp-c-green-1)',
    steps: ['先上测表仪读日差、摆幅与偏振', '日快几十秒多为游丝受磁，规范消磁即可恢复', '消磁后摆幅仍偏低或走时不稳，再安排进厂保养'],
    warning: '无线充、手机磁吸壳、平板皮套与手包磁扣是最常见受磁源，交付客户时务必提前提示。'
  },
  {
    short: '日常防水 / 截表带',
    route: '规范合作技师（专用工装）',
    tone: 'var(--vp-c-brand-1)',
    steps: ['常规钢款截表带、测干式防水与换老化胶圈可由可靠合作技师处理', '务必确认工具贴合螺丝规格，防止滑牙划伤链节', '理查米尔花键螺丝与爱彼陶瓷链带建议交由官方或具备专用工装机构'],
    warning: '切勿凭“表壳标 100M”就向客户口头承诺可游泳，须以当期实测密封状态为准，严禁热水淋浴与桑拿。'
  },
  {
    short: '复杂芯 / RM / 在保故障',
    route: '优先品牌官方售后（RSC / 官服）',
    tone: 'var(--vp-c-yellow-1)',
    steps: ['在保故障、理查米尔全系、百达翡丽复杂款、爱彼陶瓷与镂空款优先送官服', '先做内部原装与权属初筛，确认无后改/后钻或报失风险再送检', '保留完整官服受理单、报价单与结案服务保证卡，作为后续流通加分项'],
    warning: '官方售后 ≠ 商业鉴真机构：仅凭受理、建档或测防水不能等同于官方认定全原装。'
  },
  {
    short: '停产老表 / 收藏级送修',
    route: '书面锁定保留方案后送官服',
    tone: 'var(--vp-c-purple-1)',
    steps: ['送修前以书面明确“只做机芯洗油保养，不抛光表壳、不更换对期盘针与圈片”', '收到官方正式检测报价单后，逐项核查是否有强制更换部件', '若官方出于安全要求必须换掉关键老件，先评估收藏折损再决定是否同意维修'],
    warning: '一次盲目勾选“外观全面翻新”，就可能把高溢价未抛老表直接洗成普通翻新价。'
  }
] as const
const activeService = computed(() => serviceCases[serviceIdx.value])
</script>

<template>
  <!-- 1. Industry Calendar -->
  <section v-if="kind === 'calendar'" class="eco-viz" aria-label="全球腕表年度行情节点时间轴">
    <div class="viz-head">
      <strong>年度五大行情“开关”节点（点击月份看影响）</strong>
    </div>
    <svg viewBox="0 0 380 96" role="img" aria-label="1月公价调价、3到4月日内瓦表展、5月春拍、9到10月下半场新品、11月秋拍">
      <line x1="28" y1="42" x2="352" y2="42" stroke="var(--vp-c-divider)" stroke-width="4" stroke-linecap="round" />
      <g
        v-for="(node, idx) in calendarNodes"
        :key="node.month"
        class="click-node"
        role="button"
        tabindex="0"
        :aria-label="node.month + ' ' + node.short"
        @click="calendarIdx = idx"
        @keydown.enter.prevent="calendarIdx = idx"
        @keydown.space.prevent="calendarIdx = idx"
      >
        <circle
          :cx="node.x"
          cy="42"
          :r="calendarIdx === idx ? 10 : 7"
          :fill="calendarIdx === idx ? 'var(--vp-c-brand-1)' : 'var(--vp-c-bg)'"
          stroke="var(--vp-c-brand-1)"
          stroke-width="2.5"
        />
        <text
          :x="node.x"
          y="22"
          text-anchor="middle"
          font-size="12"
          :font-weight="calendarIdx === idx ? '700' : '600'"
          :fill="calendarIdx === idx ? 'var(--vp-c-brand-1)' : 'var(--vp-c-text-1)'"
        >
          {{ node.month }}
        </text>
        <text
          :x="node.x"
          y="72"
          text-anchor="middle"
          font-size="10.5"
          :fill="calendarIdx === idx ? 'var(--vp-c-text-1)' : 'var(--vp-c-text-2)'"
        >
          {{ node.short }}
        </text>
      </g>
    </svg>
    <article class="viz-card" aria-live="polite">
      <strong>{{ activeCalendar.month }} · {{ activeCalendar.title }}</strong>
      <p><b>一级市场动作：</b>{{ activeCalendar.primary }}</p>
      <p><b>对二级收售的影响：</b>{{ activeCalendar.secondary }}</p>
    </article>
  </section>

  <!-- 2. Four-Layer Price Waterfall -->
  <section v-else-if="kind === 'waterfall'" class="eco-viz" aria-label="四层价格瀑布对比图">
    <div class="viz-choices" role="group" aria-label="切换溢价款或折价款">
      <button type="button" :aria-pressed="marketType === 'premium'" @click="marketType = 'premium'">热门超公价款（供不应求）</button>
      <button type="button" :aria-pressed="marketType === 'discount'" @click="marketType = 'discount'">常规折价款（专柜易购）</button>
    </div>
    <svg viewBox="0 0 380 206" role="img" :aria-label="marketType === 'premium' ? '热门超公价款的四层价格瀑布，官方公价低于二级成交价' : '常规折价款的四层价格瀑布，官方公价高于二级成交价'">
      <g v-for="(bar, idx) in waterfallConfig.bars" :key="bar.label" :transform="`translate(0 ${30 + idx * 42})`">
        <text x="6" y="13" font-size="11.5" font-weight="700" fill="var(--vp-c-text-1)">{{ bar.label }}</text>
        <text x="6" y="28" font-size="10" fill="var(--vp-c-text-2)">{{ bar.sub }}</text>
        <rect x="132" y="2" :width="bar.w" height="24" rx="6" :fill="bar.tone" fill-opacity="0.22" :stroke="bar.tone" stroke-width="1.5" />
      </g>
      <!-- RRP Reference Line -->
      <line
        :x1="waterfallConfig.rrpLineX"
        y1="20"
        :x2="waterfallConfig.rrpLineX"
        y2="196"
        stroke="var(--vp-c-red-1)"
        stroke-width="2"
        stroke-dasharray="5 4"
      />
      <rect
        :x="Math.min(188, Math.max(132, waterfallConfig.rrpLineX - 94))"
        y="2"
        width="188"
        height="18"
        rx="4"
        fill="var(--vp-c-bg)"
        stroke="var(--vp-c-red-1)"
      />
      <text
        :x="Math.min(188, Math.max(132, waterfallConfig.rrpLineX - 94)) + 94"
        y="14"
        text-anchor="middle"
        font-size="10"
        font-weight="700"
        fill="var(--vp-c-red-1)"
      >
        {{ waterfallConfig.rrpLabel }}
      </text>
    </svg>
    <p class="viz-note" aria-live="polite">{{ waterfallConfig.note }}</p>
  </section>

  <!-- 3. Valuation Weights -->
  <section v-else-if="kind === 'weights'" class="eco-viz" aria-label="不同品类的五维估值敏感度对比">
    <div class="viz-choices three" role="group" aria-label="切换腕表品类">
      <button type="button" :aria-pressed="weightType === 'rolex'" @click="weightType = 'rolex'">热门钢款（劳力士等）</button>
      <button type="button" :aria-pressed="weightType === 'pp'" @click="weightType = 'pp'">顶奢复杂（百达翡丽等）</button>
      <button type="button" :aria-pressed="weightType === 'rm'" @click="weightType = 'rm'">先锋复合（理查米尔等）</button>
    </div>
    <div class="weights-list" aria-live="polite">
      <div class="weights-title">{{ activeWeights.name }} · 五维敏感度示意</div>
      <div v-for="item in activeWeights.bars" :key="item.label" class="weight-row">
        <div class="weight-head">
          <b>{{ item.label }}</b>
          <span>{{ item.val >= 92 ? '极高敏感' : item.val >= 80 ? '高敏感' : '中高敏感' }}</span>
        </div>
        <div class="weight-track" aria-hidden="true">
          <div class="weight-fill" :style="{ width: item.val + '%' }" />
        </div>
        <small>{{ item.hint }}</small>
      </div>
    </div>
  </section>

  <!-- 4. Service Routing -->
  <section v-else class="eco-viz" aria-label="腕表售后与送修分流决策图">
    <div class="viz-choices four" role="group" aria-label="选择售后场景">
      <button
        v-for="(item, idx) in serviceCases"
        :key="item.short"
        type="button"
        :aria-pressed="serviceIdx === idx"
        @click="serviceIdx = idx"
      >
        {{ item.short }}
      </button>
    </div>
    <article class="viz-card" aria-live="polite">
      <div class="route-badge" :style="{ color: activeService.tone }">推荐路径：{{ activeService.route }}</div>
      <ol class="route-steps">
        <li v-for="step in activeService.steps" :key="step">{{ step }}</li>
      </ol>
      <div class="route-warn"><b>避坑提示：</b>{{ activeService.warning }}</div>
    </article>
  </section>
</template>

<style scoped>
.eco-viz {
  margin: 1.15em 0;
  padding: clamp(12px, 2vw, 18px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  font-size: var(--reading-font-size, 16px);
  line-height: 1.6;
}
.viz-head {
  margin-bottom: 8px;
  font-size: 0.95em;
}
.eco-viz svg {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto 10px;
}
.click-node {
  cursor: pointer;
}
.viz-choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.viz-choices.three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.viz-choices.four {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.eco-viz button {
  min-height: 44px;
  padding: 6px 10px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 0.86em;
  font-weight: 600;
  cursor: pointer;
}
.eco-viz button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.eco-viz button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.viz-card {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}
.viz-card strong {
  display: block;
  margin-bottom: 6px;
}
.viz-card p {
  margin: 4px 0;
  font-size: 0.92em;
}
.viz-note {
  margin: 0;
  font-size: 0.9em;
  color: var(--vp-c-text-2);
}
.weights-list {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}
.weights-title {
  font-weight: 700;
  margin-bottom: 10px;
  font-size: 0.96em;
}
.weight-row + .weight-row {
  margin-top: 10px;
}
.weight-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.9em;
  margin-bottom: 4px;
}
.weight-head span {
  font-size: 0.85em;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.weight-track {
  height: 9px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  margin-bottom: 4px;
}
.weight-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  transition: width 0.3s ease;
}
.weight-row small {
  display: block;
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.route-badge {
  font-weight: 700;
  font-size: 0.98em;
  margin-bottom: 6px;
}
.route-steps {
  margin: 0 0 10px;
  padding-left: 1.3em;
  font-size: 0.92em;
}
.route-steps li + li {
  margin-top: 4px;
}
.route-warn {
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  font-size: 0.88em;
  color: var(--vp-c-text-2);
}
@media (max-width: 680px) {
  .viz-choices.three,
  .viz-choices.four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 460px) {
  .viz-choices {
    grid-template-columns: 1fr;
  }
}
</style>
