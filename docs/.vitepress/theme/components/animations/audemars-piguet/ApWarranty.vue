<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

const tabs = ['保卡与表盒三阶段演变', '卡背三栏与 5 年/Coverage 权益判定', '分表款全套定级清点']
const tab = ref(0)
const eras = [
  ['2017 前', '纸质保修册', '多语种装订小册多配深绿烤漆实木盒（各市场切卡节奏存在过渡）。务必翻拍销售资料内页，逐项核对壳号、机芯号、店章和日期。基础保修 2 年，不适用现行 5 年在线延保。'],
  ['2017–2023', '绿卡＋2+3=5 年保修', '深绿电子保卡背面有三栏与 QR 码（并非仅凭外观照片即可断定全部批次含 NFC）。直营销售网络首购可自动延至 5 年；其他授权销售网络基础 2 年，原购 2 年内按 Hi-Care 注册延至 5 年。'],
  ['2024–2026', '5 年保修＋AP Coverage＋便携盒辨识', '沿用深绿保卡与 5 年保修体系。2024–2026 年经 AP 官方销售网络首次购入的符合条件腕表享 2 年免费 AP Coverage Service，保入室盗窃、抢劫及部分或全部意外功能性损毁。木盒与皮革便携盒须分别登记。'],
]
const era = ref(2)
const lacquer = useId()
const qr = useId()

const points = [
  ['SERIAL N°', 'K05••••', '将 K05… 等序列号与表背刻字逐位核对，留存同框照片。'],
  ['WARRANTY N°', '•••• •••• •••• ••••', '四组共 16 位保修号，用于官网 AP Account 注册与查询保修状态。'],
  ['DESCRIPTION', 'Royal Oak', '高危！仅印 Royal Oak 等系列泛称，不印完整四段尾码、盘色或钻圈。防后改盘钻，须交叉核对实表、原购凭证与 AP Account 记录。'],
  ['QR 码', '', '扫码（及部分批次芯片）仅作服务跳转入口，绝不能独立证明腕表真伪。'],
]
const point = ref(0)
const channel = ref(0)
const age = ref(0)
const transfer = ref(0)
const mechanical = computed(() => {
  if (age.value === 2) return '原购 5 年保期已届满。'
  if (channel.value === 0) return 'AP 直营销售网络首购自动延至 5 年国际销售保修（仍须在 AP Account 核实截止日）。'
  if (channel.value === 1) {
    return age.value === 0
      ? '授权销售网络首购基础保修 2 年，符合 Hi-Care 条件可在首售满 2 年前申请延至 5 年。'
      : '基础 2 年已结束，须在 AP Account 核实是否在原购 2 年内完成了 Hi-Care 延保。'
  }
  return '首售渠道不明，须先追溯原购凭证并在 AP Account 核实是否已生效 5 年保修。'
})
const coverage = computed(() => {
  if (age.value !== 0) return '首售已满 2 年，AP Coverage Service 两年窗口已关闭。'
  if (channel.value === 2) return '首售渠道不明，输出待核实：须先追溯首次销售是否经由 AP 官方销售网络并向官方核查资格。'
  return transfer.value === 0
    ? '实名保障不自动过户。若腕表属 2024–2026 官方销售网络首购且仍在原购 2 年窗口内，二手买家可重新向官方申请实名激活承接剩余期限（不重启 2 年）。'
    : '2024–2026 官方销售网络首购 2 年内，请在 AP Account 核对激活状态（保入室盗窃、抢劫及部分或全部意外功能性损毁，不含普通遗失与纯外观划痕）。'
})

const watches = [
  ['15510', '钢链大三针', '核对烤漆木盒与绿卡双号，确认 50 周年或常规摆陀与版本一致。点清 1320 余节，另记有无 1.5 倍节。'],
  ['15720', '离岸双带潜水', '核对绿卡双号。说明书应对应 4308，警惕错装 4302。逐件查验现装胶带、原厂备用副带与快拆扣。'],
  ['15416CE', '全黑陶瓷镂空', '核对绿卡双号，点清全陶 1225CE 余节与 1.5 倍节。用 10 倍镜检查销孔边与八角有无微崩。'],
  ['15202', '跨年代老表', '按首售年代核对 2017 前纸质保修册销售内页或后期绿卡。无原卡仅持档案摘录须单列定级。'],
]
const selected = ref(0)
const watch = computed(() => watches[selected.value])
type Finding = '未核' | '已核有' | '确认无'
const findings: Finding[] = ['未核', '已核有', '确认无']
const records = ref(watches.map(() => ({
  box: '未核' as Finding, card: '未核' as Finding, matched: false,
  account: false, extract: false, accessories: false, risk: false,
})))
const record = computed(() => records.value[selected.value])
const essentials = ['box', 'card'] as const
function setFinding(key: typeof essentials[number], state: Finding) {
  record.value[key] = state
  if (key === 'card') {
    if (state !== '已核有') record.value.matched = false
    if (state !== '确认无') record.value.extract = false
  }
}
const grade = computed(() => {
  const current = record.value
  if (current.risk) return '高危停单复核'
  if (current.box === '未核' || current.card === '未核') return '待核清'
  if (current.card === '确认无') {
    if (current.box === '已核有') return '有盒无卡'
    return current.extract ? '单表＋档案摘录' : '单表'
  }
  if (!current.matched) return '待核清'
  if (current.box === '确认无') return '有卡缺盒'
  return current.account && current.accessories ? '标准大全套' : '待核清'
})
</script>

<template>
  <section class="ap-visual warranty" aria-label="爱彼保卡、权益与附件核验工作台">
    <div class="choices tabs">
      <button v-for="(title, index) in tabs" :key="title" type="button" :aria-pressed="tab === index" @click="tab = index">{{ title }}</button>
    </div>
    <template v-if="tab === 0">
      <div class="choices eras">
        <button v-for="([period, title], index) in eras" :key="period" type="button" :aria-pressed="era === index" @click="era = index">{{ period }}<small>{{ title }}</small></button>
      </div>
      <article aria-live="polite">
        <svg viewBox="0 0 344 222" role="img" :aria-label="`${eras[era][1]} · 包装与首售起算年限示意`">
          <defs>
            <linearGradient :id="lacquer" x2="1" y2="1">
              <stop stop-color="#10382f" /><stop offset=".42" stop-color="#396b54" /><stop offset=".5" stop-color="#164635" /><stop offset="1" stop-color="#09281f" />
            </linearGradient>
            <g :id="qr" fill="#163c30">
              <path d="M0 0h7v7H0zM13 0h7v7h-7zM0 13h7v7H0zM9 0h2v5H9zM0 9h5v2H0zM7 9h4v6H9v-4H7zM13 9h7v2h-5v4h-2zM17 13h3v7h-2v-4h-1zM9 17h6v3H9z" />
              <path d="M2 2h3v3H2zM15 2h3v3h-3zM2 15h3v3H2z" fill="white" />
            </g>
          </defs>
          <g v-if="!era">
            <rect x="5" y="11" width="164" height="98" rx="5" fill="#123e31" />
            <path d="M9 8Q48 2 87 12Q126 2 165 8V102Q126 96 87 106Q48 96 9 102Z" fill="#faf3e0" stroke="#baab8c" />
            <path d="M87 12V106M19 43H77M19 79H77M99 79H155" stroke="#baab8c" />
            <g fill="#493e2d">
              <text x="48" y="33">壳号</text><text x="48" y="69">机芯号</text>
              <text x="127" y="40">店章</text><text x="127" y="71">日期</text>
              <ellipse cx="127" cy="35" rx="23" ry="15" fill="none" stroke="#af6253" />
            </g>
          </g>
          <g v-else>
            <rect x="4" y="6" width="166" height="104" rx="8" fill="#103d30" />
            <g v-for="([name], index) in points.slice(0, 3)" :key="name" :transform="`translate(13 ${17 + index * 28})`">
              <rect width="110" height="22" rx="2" fill="white" />
              <text x="55" y="15" font-size="11" fill="#103d30">{{ name }}</text>
            </g>
            <path d="M141 27q5 6 0 12m5-16q9 10 0 20m5-24q13 14 0 28" fill="none" stroke="white" stroke-width="2" />
            <rect x="130" y="63" width="32" height="32" fill="white" />
            <use :href="`#${qr}`" transform="translate(134 67) scale(1.2)" />
          </g>
          <g v-if="era < 2" stroke="#69846e" stroke-linejoin="round">
            <path d="M191 37L221 12H335L307 37Z" :fill="`url(#${lacquer})`" />
            <path d="M191 37H307V105H191Z" :fill="`url(#${lacquer})`" />
            <path d="M307 37L335 12V80L307 105Z" fill="#0b2c22" />
            <path d="M191 61H307L335 36" fill="none" stroke="#cfb67c" />
            <rect x="240" y="57" width="18" height="9" rx="2" fill="#cfb67c" />
          </g>
          <g v-else>
            <rect x="190" y="20" width="145" height="82" rx="22" fill="#285344" />
            <rect x="196" y="26" width="133" height="70" rx="17" fill="none" stroke="#c0bea1" stroke-dasharray="3 3" />
            <path d="M190 46Q190 20 215 20H310Q335 20 335 46V55Q263 85 190 55Z" fill="#366956" />
            <path d="M194 51Q263 80 331 51" fill="none" stroke="#d5ceaa" stroke-dasharray="3 3" />
            <circle cx="263" cy="56" r="5" fill="#d5bc83" />
          </g>
          <text x="87" y="130">{{ era ? '深绿电子卡背' : '保修册 · 销售内页' }}</text>
          <text x="263" y="130">{{ era === 2 ? '粒面皮革便携盒' : '深绿烤漆实木盒' }}</text>
          <path d="M12 158H332" stroke="var(--vp-c-divider)" stroke-width="24" />
          <rect x="12" y="146" width="128" height="24" fill="var(--vp-c-green-soft)" />
          <text x="76" y="163" class="green">2 年基础</text>
          <rect v-if="era" x="140" y="146" width="192" height="24" fill="var(--vp-c-brand-soft)" />
          <text x="236" y="163" :class="era ? 'accent' : ''">{{ era ? '+3 年延保' : '不适用在线延保' }}</text>
          <g v-if="era === 2" class="blue">
            <path d="M12 184H140" stroke="currentColor" stroke-width="6" />
            <text x="151" y="189" text-anchor="start">2 年 AP Coverage</text>
          </g>
          <text x="12" y="211" text-anchor="start">首售</text><text x="140" y="211">2 年</text><text x="332" y="211" text-anchor="end">5 年</text>
        </svg>
        <b>{{ eras[era][0] }} · {{ eras[era][1] }}</b>
        <small>{{ eras[era][2] }}</small>
      </article>
    </template>
    <template v-else-if="tab === 1">
      <article>
        <div class="card" role="group" aria-label="点选深绿保卡背面字段">
          <button v-for="([name, sample], index) in points" :key="name" type="button" :aria-pressed="point === index" @click="point = index">
            <svg v-if="index === 3" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M4 4h14v14H4zM30 4h14v14H30zM4 30h14v14H4z" fill="none" stroke="currentColor" stroke-width="4" />
              <path d="M8 8h6v6H8zM34 8h6v6h-6zM8 34h6v6H8zM22 2h4v12h-4zM2 22h12v4H2zM18 22h8v12h-4v-8h-4zM30 22h16v4H34v8h-4zM38 30h8v16h-4V34h-4zM22 38h12v8H22z" />
            </svg>
            {{ name }}<small v-if="sample">{{ sample }}</small>
          </button>
        </div>
        <small aria-live="polite" :class="{ red: point === 2 }">{{ points[point][2] }}</small>
      </article>
      <article>
        <b>首购渠道</b>
        <div class="choices finding" role="group" aria-label="首购渠道">
          <button v-for="(name, index) in ['AP 直营渠道', '其他授权网络', '非官方/不明']" :key="name" type="button" :aria-pressed="channel === index" @click="channel = index">{{ name }}</button>
        </div>
        <b>距首售时间</b>
        <div class="choices finding" role="group" aria-label="距首售时间">
          <button v-for="(name, index) in ['2 年内', '2–5 年', '超 5 年']" :key="name" type="button" :aria-pressed="age === index" @click="age = index">{{ name }}</button>
        </div>
        <b>已发生二手转手</b>
        <div class="choices" role="group" aria-label="已发生二手转手">
          <button v-for="(name, index) in ['是', '否']" :key="name" type="button" :aria-pressed="transfer === index" @click="transfer = index">{{ name }}</button>
        </div>
      </article>
      <div class="tiles" aria-live="polite" aria-atomic="true">
        <article>
          <b class="accent">机械保修</b>
          <small>{{ mechanical }}二手转手不重启保期，是否享 5 年保修以 AP Account 实时截止日为准。</small>
        </article>
        <article>
          <b class="blue">AP Coverage Service</b>
          <small>{{ coverage }}</small>
          <small v-if="transfer === 0" class="red">核实原购凭证、卖方来源及当前账户权益；存在报失或所有权疑点时通过 AP 官方渠道核查，不以账户正常显示作为无失窃证明。</small>
        </article>
      </div>
      <article>
        <b class="warning">档案摘录 vs 真实性证书（均不等同原始保卡）</b>
        <small>Extract from the Archives 仅据档案提供历史出厂记录，不能独立证真；Certificate of Authenticity 须经布拉苏丝制表师实物检查出具。两者均不能替代原卡全套估价，也不重启原购保修。</small>
      </article>
    </template>
    <template v-else>
      <div class="choices models">
        <button v-for="([reference, name], index) in watches" :key="reference" type="button" :aria-pressed="selected === index" @click="selected = index">{{ reference }}<small>{{ name }}</small></button>
      </div>
      <small aria-live="polite">四款分别记录。{{ watch[2] }}</small>
      <article v-for="key in essentials" :key="key">
        <b>{{ key === 'box' ? '原装表盒' : '原始保卡/保修册' }}</b>
        <div class="choices finding" role="group" :aria-label="key === 'box' ? '原装表盒' : '原始保卡/保修册'">
          <button v-for="state in findings" :key="state" type="button" :aria-pressed="record[key] === state" @click="setFinding(key, state)">{{ state }}</button>
        </div>
      </article>
      <article>
        <label><input v-model="record.matched" type="checkbox" :disabled="record.card !== '已核有'" />表背序列号与卡/册一致</label>
        <label><input v-model="record.account" type="checkbox" />原购凭证、卖方来源与 AP Account 权益状态已核实</label>
        <label><input v-model="record.extract" type="checkbox" :disabled="record.card !== '确认无'" />仅持后补档案摘录（无原卡）</label>
        <label><input v-model="record.accessories" type="checkbox" />专属余节/备用带/对应说明书齐备</label>
        <label class="red"><input v-model="record.risk" type="checkbox" />说明书/摆陀错配 / 仅便携皮盒冒充木盒 / 疑有报失或后改盘钻</label>
      </article>
      <article aria-live="polite" aria-atomic="true">
        <b class="badge" :class="record.risk ? 'red' : grade === '标准大全套' ? 'green' : 'warning'">{{ watch[0] }} · {{ grade }}</b>
        <small>{{ record.risk ? '暂停交易，留存实表、凭证与包装照片，交专业人员复核。' : grade === '待核清' ? '先核盒卡，有卡须对号。盒卡齐全后再核权益与专属附件。' : '附件定级不代表鉴真或在保结论。档案摘录单列，不能替代原卡。' }}</small>
      </article>
    </template>
  </section>
</template>

<style scoped>
.warranty { display: grid; gap: 10px; }
.warranty .choices { margin: 0; }
.warranty .tabs, .warranty .eras { grid-template-columns: 1fr; }
.warranty .models { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.warranty .finding { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.warranty article .choices { margin-top: 6px; }
.warranty .choices + b { display: block; margin-top: 10px; }
.warranty small { margin-top: 4px; }
.warranty .card { display: grid; grid-template-columns: minmax(0, 2fr) minmax(64px, 1fr); gap: 8px; max-width: 390px; margin: 0 auto 10px; padding: 14px; background: #103d30; border-radius: 12px; }
.warranty .card button { padding: 5px; font-size: .85em; background: #fff; color: #103d30; border: 2px solid transparent; }
.warranty .card button[aria-pressed='true'] { background: #fff1c9; border-color: #dfa945; }
.warranty .card button:focus-visible { outline-color: white; }
.warranty .card button:last-child { grid-area: 1 / 2 / 4 / 3; }
.warranty .card svg { max-width: 64px; margin-bottom: 8px; }
.warranty .card small { color: inherit; margin: 0; }
.warranty label { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 8px 0; cursor: pointer; }
.warranty label + label { border-top: 1px solid var(--vp-c-divider); }
.warranty input { flex: none; width: 19px; height: 19px; accent-color: var(--vp-c-brand-1); }
.warranty .red input { accent-color: var(--vp-c-danger-1); }
.warranty input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.warranty .badge { display: inline-block; padding: 3px 10px; border: 1px solid currentColor; border-radius: 20px; }
@container (min-width: 601px) {
  .warranty .tabs, .warranty .eras { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .warranty .models { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
