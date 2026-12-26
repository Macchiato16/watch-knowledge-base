<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

const tabs = ['四代出生纸演变与 2009 分水岭', 'PATEKHRONS 解码与档案红线', '分表款全套定级清点']
const tab = ref(0)
const eras = [
  ['1970s–1990s', '早期单页/对折纸', '日内瓦印记期。常见羊皮纸或机打单页，常仅列 Mouvement 机芯号，无 Boîte 表壳号栏。'],
  ['约 2000–2008', '无花边三折页', '左下角可见 PEPN 等 4 字母 PATEKHRONS 码。正文不提 PP 印记，右下角常见 Philippe Stern 签名。'],
  ['2009–约 2016', 'PP 印记过渡期', '2009 年起正文改用 Poinçon Patek Philippe，右下角逐步过渡为 Thierry Stern 签名。当时原厂保修 2 年。'],
  ['约 2016 至今', '卡拉卓华花边纸', '四角有十字花纹，同行左列 Mouvement 机芯号、右列 Boîte 表壳号。至今沿用纸质证书，无塑料 NFC/QR 卡。2024.5.1 起新表享 5 年质保。'],
]
const era = ref(3)
const policy = ref(false)
const cross = useId()

const alphabet = 'PATEKHRONS'
const presets = [
  ['PEPN', '0308 (2008年3月)'],
  ['PRSR', '0696 (1996年6月)'],
  ['PAAT', '0112 (2012年1月)'],
]
const code = ref('PEPN')
function enterLetter(letter: string) {
  code.value = code.value.length >= 4 ? letter : code.value + letter
}
const decoded = computed(() => {
  const letters = code.value.toUpperCase().split('')
  if (letters.some(letter => !alphabet.includes(letter))) return '无效字母，请按键表输入。'
  if (letters.length !== 4) return '请输入 4 个字母。'
  const digits = letters.map(letter => alphabet.indexOf(letter)).join('')
  const month = Number(digits.slice(0, 2))
  return month < 1 || month > 12 ? `${digits} · 月份应为 01–12` : `${digits} · ${month} 月，年份尾数 ${digits.slice(2)}`
})
const glossary = [
  ['ACIER', '精钢'], ['OR JAUNE', '黄金'], ['OR ROSE', '玫瑰金'],
  ['OR GRIS', '白金'], ['PLATINE', '铂金'], ['VEAU·CUIR', '皮带'],
]

const watches = [
  ['5811/1G', '白金鹦鹉螺', '清点全部 18K 白金余节，核对 4 mm 微调扣。'],
  ['5968A', '钢款手雷计时', '核对原厂标配黑＋橙双胶带，实测合扣腕围与剩余格数。'],
  ['5726A / 5740', '复杂历法', '核对原厂软尖调校笔 Setting Pin 与对应历法说明书。'],
  ['5980/60G', '或复杂双底盖', '5980/60G 核对原配丹宁小牛皮＋织物复合双带。高复杂款按型号核对实心备用底盖或摇表盒。'],
]
const selected = ref(0)
const watch = computed(() => watches[selected.value])
type Finding = '未核' | '已核有' | '确认无'
const findings: Finding[] = ['未核', '已核有', '确认无']
const records = ref(watches.map(() => ({
  box: '未核' as Finding, paper: '未核' as Finding, matched: false,
  extract: false, accessories: false, manual: false, risk: false,
})))
const record = computed(() => records.value[selected.value])
const essentials = ['box', 'paper'] as const
function setFinding(key: typeof essentials[number], state: Finding) {
  record.value[key] = state
  if (key === 'paper') {
    if (state !== '已核有') record.value.matched = false
    if (state !== '确认无') record.value.extract = false
  }
}
const grade = computed(() => {
  const current = record.value
  if (current.risk) return '高危停单复核'
  if (current.box === '未核' || current.paper === '未核') return '待核清'
  if (current.paper === '确认无') {
    if (current.box === '确认无') return '单表'
    return current.extract ? '有盒仅档案（缺出生纸）' : '有盒无证'
  }
  if (!current.matched) return '待核清'
  if (current.box === '确认无') return '有纸缺盒'
  return current.accessories && current.manual ? '标准大全套' : '待核清'
})
</script>

<template>
  <section class="pp-visual warranty" aria-label="百达翡丽出生纸与附件核验工作台">
    <div class="choices tabs">
      <button v-for="(title, index) in tabs" :key="title" type="button" :aria-pressed="tab === index" @click="tab = index">{{ title }}</button>
    </div>
    <template v-if="tab === 0">
      <div class="choices eras">
        <button v-for="([period, title], index) in eras" :key="period" type="button" :aria-pressed="era === index" @click="era = index">{{ period }}<small>{{ title }}</small></button>
      </div>
      <article aria-live="polite">
        <svg viewBox="0 0 344 216" role="img" :aria-label="`${eras[era][1]} · 出生纸版式示意`">
          <rect x="6" y="6" width="332" height="204" stroke="var(--vp-c-divider)" :fill="era ? 'var(--vp-c-bg-soft)' : 'var(--vp-c-warning-soft)'" />
          <g v-if="era === 3" class="warning" fill="none" stroke="currentColor">
            <defs>
              <g :id="cross">
                <path v-for="angle in [0, 90, 180, 270]" :key="angle" :transform="`rotate(${angle})`" d="M0 0Q-1-5-5-6C-10-8-5-13-2-9L0-14 2-9C5-13 10-8 5-6Q1-5 0 0Z" />
              </g>
            </defs>
            <path d="M40 14H304M40 202H304M14 40V176M330 40V176M40 18H304M40 198H304M18 40V176M326 40V176" />
            <use v-for="point in ['26 26', '318 26', '26 190', '318 190']" :key="point" :href="`#${cross}`" :transform="`translate(${point})`" />
          </g>
          <g font-family="Georgia, serif">
            <text x="172" y="39" letter-spacing="2" font-weight="bold">PATEK PHILIPPE</text>
            <text x="172" y="58" font-style="italic">Certificat d’Origine</text>
            <path d="M40 68H304M40 99H304M40 163H153M192 163H304" stroke="currentColor" opacity=".4" />
            <text :x="era ? 102 : 172" y="88">Mouvement · •••••••</text>
            <text v-if="era" x="242" y="88">Boîte · •••••••</text>
            <g v-if="era >= 2">
              <rect x="65" y="106" width="214" height="24" rx="4" fill="var(--vp-c-brand-soft)" />
              <text x="172" y="122" class="accent" font-weight="bold">Poinçon Patek Philippe</text>
            </g>
            <path v-else d="M60 114H284M86 122H258" stroke="currentColor" opacity=".3" />
            <text x="96" y="156">Date de la vente</text>
            <text v-if="era" x="248" y="156" font-style="italic">{{ era === 1 ? 'Philippe Stern' : 'Thierry Stern' }}</text>
            <text v-if="era === 1 || era === 2" x="40" y="191" text-anchor="start" letter-spacing="2">{{ era === 1 ? 'PEPN' : 'PAAT' }}</text>
          </g>
        </svg>
        <b>{{ eras[era][0] }} · {{ eras[era][1] }}</b>
        <small>{{ eras[era][2] }}</small>
      </article>
      <small>版式分期仅供对照，换版时新旧纸张可能并存。2009 年分水岭看正文中的 PP 印记措辞。</small>
      <button class="policy" type="button" :aria-expanded="policy" @click="policy = !policy">2024.5.1 起 5 年质保 ＋ AD 拆封实名政策 ＋ 木盒 vs 售后袋 {{ policy ? '−' : '＋' }}</button>
      <article v-if="policy">
        <b>2024.5.1 起售出的新表享 5 年质保，二手转手不重启保期。</b>
        <small>现代授权经销商（AD）须拆封实名登记，遇所谓“现代全新双封/空白纸”高度警惕。</small>
        <small>棕色便携旅行袋不能顶替原装漆面实木盒。</small>
      </article>
    </template>
    <template v-else-if="tab === 1">
      <div class="choices keys" role="group" aria-label="点选字母输入，满四位后再点即重新输入">
        <button v-for="(letter, digit) in alphabet" :key="letter" type="button" @click="enterLetter(letter)">{{ letter }}<small>= {{ digit }}</small></button>
      </div>
      <article>
        <label>四字母码<input v-model="code" type="text" maxlength="4" autocomplete="off" autocapitalize="characters" :spellcheck="false" @focus="($event.target as HTMLInputElement).select()" /></label>
        <small>可直接输入或点选上方字母，满四位后再点即重新输入。</small>
        <strong class="accent" aria-live="polite" aria-atomic="true">MMYY · {{ decoded }}</strong>
        <small class="warning">仅作生产/配发年代线索，绝非售出日期，保修与交接日期必须抄录 Date de la vente！</small>
      </article>
      <div class="choices presets">
        <button v-for="[sample, date] in presets" :key="sample" type="button" :aria-pressed="code.toUpperCase() === sample" @click="code = sample">{{ sample }} → {{ date }}</button>
      </div>
      <div class="tiles glossary">
        <article v-for="[field, meaning] in glossary" :key="field"><b>{{ field }}</b><small>{{ meaning }}</small></article>
      </div>
      <small class="warning">经销商栏印 TIFFANY &amp; CO. 仅代表经销渠道，绝不等于盘面双签！</small>
      <article class="boundary">
        <b class="red">Extract from the Archives（档案摘录）</b>
        <small>首次销售满 10 年可申 · 12 个月限 1 次 · 500 瑞郎 · 仅抄录历史出厂账簿，既不能替代终身不补发的原始出生纸，也不构成当前真伪、原装或保修证明！</small>
      </article>
    </template>
    <template v-else>
      <div class="choices models">
        <button v-for="([reference, name], index) in watches" :key="reference" type="button" :aria-pressed="selected === index" @click="selected = index">{{ reference }}<small>{{ name }}</small></button>
      </div>
      <small>四款清单分别记录。先核盒与出生纸，再按原配清点附件。</small>
      <article v-for="key in essentials" :key="key">
        <b>{{ key === 'box' ? '原装漆面实木盒' : '原始出生纸（Certificate of Origin）' }}</b>
        <div class="choices finding" role="group" :aria-label="key === 'box' ? '表盒' : '出生纸'">
          <button v-for="state in findings" :key="state" type="button" :aria-pressed="record[key] === state" @click="setFinding(key, state)">{{ state }}</button>
        </div>
      </article>
      <article>
        <label><input v-model="record.matched" type="checkbox" :disabled="record.paper !== '已核有'" />表身机芯号/表壳号与出生纸逐位一致</label>
        <label><input v-model="record.extract" type="checkbox" :disabled="record.paper !== '确认无'" />仅持后补档案摘录（无原始出生纸）</label>
        <label><input v-model="record.accessories" type="checkbox" />专属附件 · {{ watch[2] }}</label>
        <label><input v-model="record.manual" type="checkbox" />说明书/证书夹齐备</label>
        <label class="red"><input v-model="record.risk" type="checkbox" />字迹涂改 / 空白无名或日期错位 / 售后便携袋冒充木盒 / 现代宣称双封未拆</label>
      </article>
      <article aria-live="polite" aria-atomic="true">
        <b :class="record.risk ? 'red' : grade === '标准大全套' ? 'green' : 'warning'">{{ watch[0] }} · {{ grade }}</b>
        <small>{{ record.risk ? '暂停交易，保留表证及包装照片，交专业人员复核。' : grade === '待核清' ? '有纸须逐位对号，盒纸齐全后再核专属附件、说明书和证书夹。' : '仅按当前清单定级，其他附件及档案另列。定级不代表鉴真或在保结论。' }}</small>
      </article>
    </template>
  </section>
</template>

<style scoped>
.warranty { display: grid; gap: 10px; }
.warranty .choices { margin: 0; }
.warranty .tabs, .warranty .presets { grid-template-columns: 1fr; }
.warranty .eras, .warranty .models, .warranty .glossary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.warranty .keys { grid-template-columns: repeat(5, minmax(44px, 1fr)); gap: 4px; }
.warranty .keys button { padding: 4px 0; }
.warranty .policy { border-radius: 24px; }
.warranty .boundary { border: 1px solid var(--vp-c-danger-1); }
.warranty .finding { margin-top: 8px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.warranty small { margin-top: 4px; }
.warranty label { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 8px 0; cursor: pointer; }
.warranty label + label { border-top: 1px solid var(--vp-c-divider); }
.warranty input[type='checkbox'] { flex: none; width: 19px; height: 19px; accent-color: var(--vp-c-brand-1); }
.warranty .red input { accent-color: var(--vp-c-danger-1); }
.warranty input[type='text'] { width: 8em; min-height: 44px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg-soft); color: inherit; font: inherit; text-align: center; letter-spacing: .2em; text-transform: uppercase; }
.warranty input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@container (max-width: 235px) {
  .warranty .keys { grid-template-columns: repeat(auto-fit, minmax(44px, 1fr)); }
}
@container (min-width: 601px) {
  .warranty .tabs, .warranty .presets, .warranty .glossary { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .warranty .eras, .warranty .models { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .warranty .keys { grid-template-columns: repeat(10, minmax(44px, 1fr)); }
}
</style>
