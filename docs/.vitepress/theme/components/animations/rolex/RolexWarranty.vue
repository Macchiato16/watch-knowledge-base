<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

const tabs = ['五代保卡与双吊牌反查', '防伪点选与三端核对', '分表款全套定级清点']
const tab = ref(0)
const eras = [
  ['2007 前', '纸质出生纸', '看打孔或打印编号、经销章与销售日期。', '常见红牌，后期通常为 2 年保；早期以原保证书为准。'],
  ['2007–2013', '一代绿金卡', '正面查地区码，如 838（中国内地）、888（香港），翻面看经销商和购表日期。', '常见红牌 · 原为 2 年保。2013 年 7 月起首售的适用腕表延至 3 年。'],
  ['2014–2020', '二代白底绿边卡', '部分美版卡左下方另印表带、盘色信息。核对销售记录，不能只看卡色。', '红牌转绿牌：2013 年 7 月至 2015 年 6 月首售的适用腕表延至 3 年；2015 年 7 月起新表 5 年保。'],
  ['2020–2026.04', '三代光面深绿 NFC', '正面光滑亮面，无地区码。全息效果背面分三行读型号、序列号和购表日期。', '白色流水号吊牌 ＋ 天文台绿标 · 5 年保。'],
  ['2026.04 起', '四代雾面木纹深绿卡', '斜看雾面木纹与微金色压印，细看日期栏防篡改精细底纹，辅查 NFC 和紫光暗记。', '绿色木纹二维码流水号吊牌 ＋ 雾面木纹绿标 · 5 年保。'],
]
const era = ref(4)
const cpo = ref(false)
const points = [
  ['型号表头', '两版深绿卡通常只列 126710BLNR 等表头，不印 -00xx 配置尾码。不能据此认定原配表带或盘色。'],
  ['随机序列号', '逐位核对八位随机序列号，连同表身、吊牌一起拍照。不要用随机号倒推出厂年份。'],
  ['日期栏', '2026 版增加防篡改精细底纹。斜光检查底纹中断、擦改或补写；不要用新版标准要求旧卡。'],
  ['NFC 与紫光', 'NFC 跳页、二维码与 365 nm 紫光暗记都只能辅助筛查，不能独立鉴真。还要核对销售凭证、表身及机芯。'],
]
const point = ref(0)
const fields = ['内影圈 6 点随机 8 位', '保卡背面序列号', '白/绿吊牌完整 -00xx 尾码', 'NFC 跳页即真表']
const tasks = ['找表身身份基准', '找卡上配对号码', '查原配盘面与表带']
const answers = ref([-1, -1, -1])
const feedback = computed(() => {
  if (answers.value.includes(3)) return 'NFC 跳页不能证明真伪，请重新选择。'
  if (answers.value.some((answer, index) => answer !== -1 && answer !== index)) return '再看字段来源：区分实表、凭证和配置。'
  return answers.value.includes(-1) ? '请为三个用途各选一个字段。' : '三端匹配正确。再核对吊牌流水号与实表、保卡是否一致。'
})

const watches = [
  ['钢水鬼', '126610LN', 'S', '蚝式带：在表与余节合计，常按 11 全节＋半节核对，另查 Glidelock。'],
  ['双带 GMT', '126710BLNR', 'S', '按尾码核对原配五珠带或蚝式带，并非标配两条。按带型清点满节与余节，五珠带常按 22 节核对（不含端粒）。'],
  ['全金 DD', '228238', 'M', '元首带常按约 24 节（含两端粒）核对。点清拆下金节，有 1.25 倍节则单列。'],
  ['胶带迪', '126518LN', 'M', '抄录 Oysterflex 的 6 点、12 点两段内侧 C–H 字母码，核对端件与约 15 mm Glidelock 行程。'],
]
const selected = ref(0)
const watch = computed(() => watches[selected.value])
type Finding = '未核' | '已核有' | '确认无'
const findings: Finding[] = ['未核', '已核有', '确认无']
const records = ref(watches.map(() => ({
  box: '未核' as Finding, card: '未核' as Finding, matched: false,
  tag: false, seal: false, bracelet: false, risk: false,
})))
const record = computed(() => records.value[selected.value])
const essentials = ['box', 'card'] as const
function setFinding(key: typeof essentials[number], state: Finding) {
  record.value[key] = state
  if (key === 'card' && state !== '已核有') record.value.matched = false
}
const checks = computed(() => [
  ['tag', '白色或绿色木纹流水号吊牌齐备，已核序列号和完整配置尾码。'],
  ['seal', '对应年代的天文台吊牌、说明书及服务册齐备。'],
  ['bracelet', watch.value[3]],
] as const)
const grade = computed(() => {
  const current = record.value
  if (current.risk) return '高危停单复核'
  if (current.box === '未核' || current.card === '未核') return '待核清'
  if (current.card === '已核有' && !current.matched) return '待核清'
  if (current.card === '确认无') return current.box === '确认无' ? '单表' : '有盒无卡'
  if (current.box === '确认无') return '有卡缺盒'
  return checks.value.every(([key]) => current[key]) ? '标准大全套' : '待核清'
})
</script>

<template>
  <section class="rlx-visual warranty" aria-label="保卡、吊牌与附件核验工作台">
    <div class="choices tabs">
      <button v-for="(title, index) in tabs" :key="title" type="button" :aria-pressed="tab === index" @click="tab = index">{{ title }}</button>
    </div>
    <template v-if="tab === 0">
      <div class="choices eras">
        <button v-for="([period, title], index) in eras" :key="period" type="button" :aria-pressed="era === index" @click="era = index">{{ period }}<small>{{ title }}</small></button>
      </div>
      <article aria-live="polite">
        <svg viewBox="0 0 324 158" role="img" :aria-label="`${eras[era][1]}与配套吊牌示意`">
          <rect x="10" y="10" width="214" height="138" :rx="era ? 10 : 1" stroke="var(--vp-c-green-1)" :stroke-width="era === 2 ? 6 : 1" :fill="era >= 3 ? 'var(--vp-c-green-3)' : era === 1 ? 'var(--vp-c-green-soft)' : 'var(--vp-c-bg-soft)'" />
          <g v-if="era < 3">
            <path d="M22 22H212V136H22Z" class="green" fill="none" stroke="currentColor" />
            <text x="117" y="51" :class="era === 1 ? 'warning' : 'green'">{{ era ? 'ROLEX' : '国际保证书' }}</text>
            <text x="117" y="85">{{ ['打孔 / 打印编号', '838 · 型号 · 序列号', '型号 · 序列号'][era] }}</text>
            <path d="M36 107H198" stroke="currentColor" :stroke-dasharray="era ? '75 12' : '2 5'" stroke-width="4" />
          </g>
          <g v-else fill="var(--vp-c-white)">
            <path v-if="era === 3" d="M17 17H95L44 141H17ZM110 17H127L76 141H59Z" opacity=".2" />
            <path v-for="line in (era === 4 ? 31 : 0)" :key="line" :d="`M16 ${12 + line * 4}q62 -6 106 0t96 0`" fill="none" stroke="currentColor" opacity=".18" />
            <path d="M89 36L94 59H124L129 36L116 48L109 29L102 48Z" fill="var(--vp-c-yellow-3)" />
            <text x="109" y="81" letter-spacing="3">ROLEX</text><text x="192" y="35">NFC</text>
            <rect x="30" y="95" width="174" height="34" rx="4" fill="var(--vp-c-bg)" />
            <path v-for="line in (era === 4 ? 39 : 0)" :key="line" :d="`M${30 + line * 4} 127l12 -30`" stroke="currentColor" opacity=".2" />
            <text x="117" y="117" fill="currentColor">背面 · 购表日期</text>
          </g>
          <path d="M260 65Q229 1 277 24T282 99" fill="none" stroke="currentColor" />
          <rect x="240" y="37" width="78" height="40" rx="5" stroke="currentColor" :fill="era === 4 ? 'var(--vp-c-green-soft)' : 'var(--vp-c-bg)'" />
          <text x="279" y="62">{{ era === 4 ? '绿牌 QR' : '流水号' }}</text>
          <circle cx="279" cy="119" r="24" :class="era < 2 ? 'red' : 'green'" />
          <path v-if="era === 2" class="red" d="M279 95a24 24 0 0 0 0 48Z" />
          <text x="279" y="124" fill="var(--vp-c-bg)">认证</text>
        </svg>
        <b>{{ eras[era][0] }} · {{ eras[era][1] }}</b>
        <small>{{ eras[era][2] }}</small><small>{{ eras[era][3] }}</small>
      </article>
      <small>按首售年代反查，版式为市场分期示意。换版过渡期新旧并存，吊牌留存也有差异，不能单凭年份或缺牌判假。</small>
      <button type="button" :aria-pressed="cpo" @click="cpo = !cpo">官方认证二手 Rolex CPO（24 个月）</button>
      <article v-if="cpo">仅参与计划的劳力士特约零售商可售出官方认证二手表，随附独立 CPO 白牌及专属保卡，自认证二手销售日起保 2 年。它不替代新表原配保卡，普通转手不重启保期。</article>
    </template>
    <template v-else-if="tab === 1">
      <div class="tiles">
        <article v-for="version in [3, 4]" :key="version">
          <b>{{ version === 3 ? '2020 光面' : '2026 雾面木纹' }} · 背面</b>
          <div class="sample">
            <svg viewBox="0 0 284 192" preserveAspectRatio="none" aria-hidden="true">
              <rect x="1" y="1" width="282" height="190" rx="11" fill="var(--vp-c-green-soft)" stroke="var(--vp-c-green-1)" />
              <path v-if="version === 3" d="M12 8H122L61 184H12Z" fill="var(--vp-c-bg)" opacity=".5" />
              <path v-for="line in (version === 4 ? 43 : 0)" :key="line" :d="`M8 ${7 + line * 4}q64 -6 128 0t140 0`" stroke="currentColor" fill="none" opacity=".1" />
              <rect v-for="row in 3" :key="row" x="12" :y="row * 48 - 40" width="203" height="33" rx="4" fill="var(--vp-c-bg)" />
              <path v-for="line in (version === 4 ? 46 : 0)" :key="line" :d="`M${12 + line * 4} 135l14 -29`" stroke="currentColor" opacity=".22" />
              <g text-anchor="start">
                <text x="23" y="30">型号　126710BLNR</text><text x="23" y="78">序列号　A7B2C9D4</text>
                <text x="23" y="126">日期　DD / MM / YYYY</text><text x="23" y="174">NFC　)))　·　UV 365 nm</text>
              </g>
            </svg>
            <button v-for="([label], index) in points" :key="label" type="button" :aria-label="`${version === 3 ? '2020' : '2026'} 版：${label}`" :aria-pressed="point === index" @click="point = index">{{ index + 1 }}</button>
          </div>
        </article>
      </div>
      <article aria-live="polite"><b class="accent">{{ point + 1 }} · {{ points[point][0] }}</b><small>{{ points[point][1] }}</small></article>
      <strong>三端核对 · 为用途匹配字段</strong>
      <div class="tiles">
        <label v-for="(task, index) in tasks" :key="task">{{ task }}
          <select v-model="answers[index]">
            <option :value="-1">请选择</option>
            <option v-for="(field, choice) in fields" :key="field" :value="choice">{{ field }}</option>
          </select>
        </label>
      </div>
      <small aria-live="polite">{{ feedback }}</small>
    </template>
    <template v-else>
      <div class="choices models">
        <button v-for="([name, code], index) in watches" :key="code" type="button" :aria-pressed="selected === index" @click="selected = index">{{ name }}<small>{{ code }}</small></button>
      </div>
      <small>绿波浪盒参考：钢款常见 S，贵金属款常见 M，部分复杂或满钻款见 L。核对年代、外套与内衬，盒号大小不是唯一依据。四款清单分别记录。</small>
      <article v-for="key in essentials" :key="key">
        <b>{{ key === 'box' ? `原配绿波浪盒 · 常见 ${watch[2]} 号` : '原配保卡 · 已核年代、型号及签售日期' }}</b>
        <div class="choices finding" role="group" :aria-label="key === 'box' ? '表盒' : '保卡'">
          <button v-for="state in findings" :key="state" type="button" :aria-pressed="record[key] === state" @click="setFinding(key, state)">{{ state }}</button>
        </div>
      </article>
      <article>
        <label v-if="record.card !== '确认无'"><input v-model="record.matched" type="checkbox" :disabled="record.card !== '已核有'" />6 点内影圈 8 位序列号与保卡逐位一致（先核有卡）。</label>
        <label v-for="[key, detail] in checks" :key="key"><input v-model="record[key]" type="checkbox" />{{ detail }}</label>
        <label class="red"><input v-model="record.risk" type="checkbox" />发现日期擦改、空白无日期、拼盒缺码或号表不符</label>
      </article>
      <article aria-live="polite" aria-atomic="true">
        <b :class="record.risk ? 'red' : grade === '标准大全套' ? 'green' : 'warning'">{{ watch[1] }} · {{ grade }}</b>
        <small>{{ record.risk ? '暂停交易，留存表证、日期栏与吊牌照片，交专业人员复核。' : grade === '待核清' ? '未核不等于缺失。先确认盒卡状态，有卡须对号；盒卡齐全后再核附件和表带。' : '仅按当前清单描述附件，不代表鉴真或在保结论。缺盒或缺卡时，其他附件另行列明。' }}</small>
      </article>
    </template>
  </section>
</template>

<style scoped>
.warranty { display: grid; gap: 10px; }
.warranty .choices { margin: 0; }
.warranty .tabs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.warranty .eras, .warranty .models { grid-template-columns: repeat(auto-fit, minmax(min(100%, 128px), 1fr)); }
.warranty .finding { margin-top: 8px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.warranty small { margin-top: 4px; }
.sample { display: grid; grid-template-rows: repeat(4, 1fr); position: relative; width: 100%; min-height: 192px; aspect-ratio: 284 / 192; max-width: 360px; margin: 8px auto 0; }
.sample svg { position: absolute; inset: 0; height: 100%; }
.sample button { z-index: 1; place-self: center end; margin-right: 3%; width: 44px; border-radius: 50%; }
.warranty label { min-width: 0; }
.warranty article label { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 8px 0; cursor: pointer; }
.warranty label + label { border-top: 1px solid var(--vp-c-divider); }
.warranty input { flex: none; width: 19px; height: 19px; accent-color: var(--vp-c-brand-1); }
.warranty .red input { accent-color: var(--vp-c-danger-1); }
.warranty select { display: block; width: 100%; min-height: 44px; font: inherit; color: var(--vp-c-text-1); background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 4px; margin-top: 6px; appearance: auto; }
@container (max-width: 600px) {
  .warranty .tabs, .warranty .tiles { grid-template-columns: 1fr; }
  .warranty .eras, .warranty .models { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .warranty .eras button:last-child { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: no-preference) { .sample button { transition: background-color .18s ease; } }
</style>
