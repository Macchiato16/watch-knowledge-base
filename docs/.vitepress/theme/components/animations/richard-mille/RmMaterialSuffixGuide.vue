<script setup lang="ts">
import { computed, ref } from 'vue'
import StudyPanel from '../../StudyPanel.vue'
import Photo from '../patek/Photo.vue'

type Mode = 'codes' | 'layers' | 'trailing'

interface CodeItem {
  code: string
  alias?: string
  group: '金属 · 英文缩写' | '纤维 · 法文简称' | '陶瓷 · 工程代号'
  origin: string
  name: string
  cue: string
  refs: string
  photo: string
}

const codes: CodeItem[] = [
  {
    code: 'TI',
    alias: 'Ti',
    group: '金属 · 英文缩写',
    origin: 'Titanium（钛金属）',
    name: '五级钛合金（Ti-6Al-4V）',
    cue: '灰银哑光拉丝或微喷砂，上手极轻。',
    refs: 'RM 11-03 TI · RM 65-01 TI · RM 67-01 TI · RM 72-01 TI',
    photo: '/images/brands/richard-mille/67-72/rm-67-01-titanium.jpg'
  },
  {
    code: 'RG',
    alias: '5N',
    group: '金属 · 英文缩写',
    origin: 'Red / Rose Gold（5N 为色调等级）',
    name: '18K 5N 红金／玫瑰金',
    cue: '暖红金色泽、上手明显压手，纯度另核底盖 Au750。',
    refs: 'RM 67-01 RG · RM 72-01 RG · RM 11-03 RG-TI',
    photo: '/images/brands/richard-mille/67-72/rm-72-01-rose-gold.jpg'
  },
  {
    code: 'WG',
    group: '金属 · 英文缩写',
    origin: 'White Gold（白金）',
    name: '18K 白金',
    cue: '照片中与钛接近，必须称重并核对底盖 Au750 印记。',
    refs: 'RM 67-01 WG · RM 07-01 WG',
    photo: '/images/brands/richard-mille/67-72/rm-67-01-wg-diamond.jpg'
  },
  {
    code: 'AL ALMG',
    group: '金属 · 英文缩写',
    origin: '内部架构码 AL ＋ Alumagnesium（铝镁铜合金）',
    name: '微弧氧化镁铝合金',
    cue: '深灰黑均匀哑光金属，无碳纤云纹，怕磕碰露白。',
    refs: 'RM 035 初代标准密底款（底盖刻 RM035 AL ALMG）',
    photo: '/images/brands/richard-mille/35-manual/rm-035-alumagnesium.jpg'
  },
  {
    code: 'CA',
    alias: 'NTPT',
    group: '纤维 · 法文简称',
    origin: '法语 Carbone（早期亦称材料商 NTPT）',
    name: 'Carbon TPT® 碳纤维',
    cue: '黑灰交错波浪层纹，每只纹路独一无二。',
    refs: 'RM 35-01 CA · RM 35-02 CA · RM 11-03 CA · RM 65-01 CA',
    photo: '/images/brands/richard-mille/35-auto/rm-35-02-ca-carbon-tpt.webp'
  },
  {
    code: 'FQ',
    alias: 'QTPT',
    group: '纤维 · 法文简称',
    origin: '法语 Fibre de Quartz（石英纤维）',
    name: 'Quartz TPT® 彩色石英纤维',
    cue: '白、红、蓝、绿、黄等高饱和彩色层纹；FQ 不锁定具体颜色。',
    refs: 'RM 35-02 FQ · RM 07-04 FQ · RM 65-01 FQ',
    photo: '/images/brands/richard-mille/35-auto/rm-35-02-fq-red-quartz.jpg'
  },
  {
    code: 'ATZ',
    group: '陶瓷 · 工程代号',
    origin: 'Alumina Toughened Zirconia',
    name: '白色氧化铝增韧氧化锆陶瓷',
    cue: '纯白均匀质感，螺丝孔边缘绝无纤维层纹。',
    refs: 'RM 055 ATZ（底盖常刻 TI）· RM 011 FM ATZ · RM 07-01 ATZ',
    photo: '/images/brands/richard-mille/reference-guide/rm-055-atz.jpg'
  },
  {
    code: 'TZP-N',
    alias: 'TZP',
    group: '陶瓷 · 工程代号',
    origin: 'Tetragonal Zirconia Polycrystal + 法语 Noir（黑）',
    name: '黑色／彩色氧化锆陶瓷',
    cue: '细密哑光陶瓷面，常见黑色及 07-01 彩色版本。',
    refs: 'RM 61-01 CA-TZP · RM 72-01 TZP-N/RG',
    photo: '/images/brands/richard-mille/61/rm-61-01-yohan-blake-tzp.jpg'
  },
  {
    code: 'CE-G',
    group: '陶瓷 · 工程代号',
    origin: 'Cermet Grey（灰色金属陶瓷）',
    name: '金属锆基体＋陶瓷增强相',
    cue: '2,360 HV 高硬浅灰陶瓷圈，质感介于金属与陶瓷之间。',
    refs: 'RM 11-05 CA CE-G Ti（限量 140 枚）',
    photo: '/images/brands/richard-mille/materials/rm-11-05-cermet.png'
  }
]

const groups = ['金属 · 英文缩写', '纤维 · 法文简称', '陶瓷 · 工程代号'] as const

interface LayerCase {
  title: string
  codeParts: { text: string; tone: 'base' | 'a' | 'b' | 'c' }[]
  takeaway: string
  bezel: { code: string; mat: string; tone: 'a' | 'b' | 'c' }
  middle: { code: string; mat: string; tone: 'a' | 'b' | 'c' }
  back: { code: string; mat: string; tone: 'a' | 'b' | 'c' }
  photo: string
}

const layerCases: LayerCase[] = [
  {
    title: '单料 · 35-02 FQ',
    codeParts: [
      { text: 'RM 35-02', tone: 'base' },
      { text: 'FQ', tone: 'a' }
    ],
    takeaway: '单段代码表示通体单一主材（报价单写 RM 055 ATZ 属特例，仅突出前圈主材）。',
    bezel: { code: 'FQ', mat: '红白 Quartz TPT® 石英纤维', tone: 'a' },
    middle: { code: 'FQ', mat: '红白 Quartz TPT® 石英纤维', tone: 'a' },
    back: { code: 'FQ', mat: '红白 Quartz TPT® 石英纤维', tone: 'a' },
    photo: '/images/brands/richard-mille/35-auto/rm-35-02-fq-red-quartz.jpg'
  },
  {
    title: '双料 · 11-03 RG-TI',
    codeParts: [
      { text: 'RM 11-03', tone: 'base' },
      { text: 'RG', tone: 'a' },
      { text: 'TI', tone: 'b' }
    ],
    takeaway: '前后圈材质（RG）写在前，中壳材质（TI）写在后；从表冠侧能看到金、钛接缝。',
    bezel: { code: 'RG', mat: '18K 5N 红金前表圈', tone: 'a' },
    middle: { code: 'TI', mat: '五级钛合金中壳', tone: 'b' },
    back: { code: 'RG', mat: '18K 5N 红金底盖', tone: 'a' },
    photo: '/images/brands/richard-mille/11/rm-11-03-rg-ti.jpg'
  },
  {
    title: '双料反序 · 61-01 CA-TZP',
    codeParts: [
      { text: 'RM 61-01', tone: 'base' },
      { text: 'CA', tone: 'a' },
      { text: 'TZP', tone: 'b' }
    ],
    takeaway: '注意顺序反了！这里中壳（CA）写在前，前后圈（TZP 黑陶）写在后——顺序不固定，必须三面核对。',
    bezel: { code: 'TZP', mat: 'TZP-N 黑色陶瓷前表圈', tone: 'b' },
    middle: { code: 'CA', mat: 'Carbon TPT® 碳纤维中壳', tone: 'a' },
    back: { code: 'TZP', mat: 'TZP-N 黑色陶瓷底盖', tone: 'b' },
    photo: '/images/brands/richard-mille/61/rm-61-01-yohan-blake-tzp.jpg'
  },
  {
    title: '三料 · 11-05 CA CE-G Ti',
    codeParts: [
      { text: 'RM 11-05', tone: 'base' },
      { text: 'CA', tone: 'a' },
      { text: 'CE-G', tone: 'b' },
      { text: 'Ti', tone: 'c' }
    ],
    takeaway: '三层材质全不同，底盖把三组代码全标出来，但顺序依然是「中壳 → 前圈 → 底盖」。',
    bezel: { code: 'CE-G', mat: '灰色 Cermet 金属陶瓷前圈', tone: 'b' },
    middle: { code: 'CA', mat: 'Carbon TPT® 碳纤维中壳', tone: 'a' },
    back: { code: 'Ti', mat: '五级钛合金底盖', tone: 'c' },
    photo: '/images/brands/richard-mille/materials/rm-11-05-cermet.png'
  }
]

const mode = ref<Mode>('codes')
const materials: Record<string, string> = { FQ: '石英纤维', RG: '红金', TI: '五级钛', Ti: '五级钛', CA: '碳纤维', TZP: '黑陶瓷', 'CE-G': '灰金属陶瓷' }
const shell = 'M32 9 Q85 -3 138 9 Q165 43 138 77 Q85 89 32 77 Q5 43 32 9Z M45 20 Q85 12 125 20 Q143 43 125 66 Q85 74 45 66 Q27 43 45 20Z'
const codeIdx = ref(5) // Default to FQ (most memorable eye-opener)
const layerIdx = ref(2) // Default to CA-TZP (highlights non-fixed order!)

const activeCode = computed(() => codes[codeIdx.value])
const activeLayer = computed(() => layerCases[layerIdx.value])
</script>

<template>
  <StudyPanel title="材质后缀与三明治读码图鉴" v-slot="{ expanded, expand }">
    <section class="rm-guide" aria-label="材质后缀与三明治读码图鉴">
      <div class="rm-top">
        <div class="rm-modes" role="group" aria-label="切换图鉴模式">
          <button type="button" :aria-pressed="mode === 'codes'" @click="mode = 'codes'">点代码看实物（9 种）</button>
          <button type="button" :aria-pressed="mode === 'layers'" @click="mode = 'layers'">三明治混搭与顺序</button>
          <button type="button" :aria-pressed="mode === 'trailing'" @click="mode = 'trailing'">后方特别版与编号</button>
        </div>
        <button v-if="!expanded" type="button" class="study-expand" @click="expand">展开图鉴 ↗</button>
      </div>

      <template v-if="mode === 'codes'">
        <div class="rm-groups">
          <div v-for="g in groups" :key="g" class="rm-group">
            <span class="rm-glabel">{{ g }}</span>
            <div class="rm-chips">
              <button
                v-for="item in codes.filter((c) => c.group === g)"
                :key="item.code"
                type="button"
                :aria-pressed="activeCode.code === item.code"
                @click="codeIdx = codes.indexOf(item)"
              >
                {{ item.code }}
              </button>
            </div>
          </div>
        </div>

        <div class="rm-stage" aria-live="polite">
          <div class="rm-pic">
            <Photo :src="activeCode.photo" :label="activeCode.code + ' ' + activeCode.name" />
          </div>
          <div class="rm-info">
            <div class="rm-code-line">
              <span class="rm-badge">{{ activeCode.code }}</span>
              <span v-if="activeCode.alias" class="rm-alias">亦见 {{ activeCode.alias }}</span>
            </div>
            <strong>{{ activeCode.name }}</strong>
            <div class="rm-origin"><b>怎么记：</b>{{ activeCode.origin }}</div>
            <div class="rm-cue"><b>看实物：</b>{{ activeCode.cue }}</div>
            <div class="rm-refs">{{ activeCode.refs }}</div>
          </div>
        </div>
        <small class="rm-foot">注：合并列出常见底盖刻字与报价简写，两者不一定逐字相同；点图可放大。</small>
      </template>

      <template v-else-if="mode === 'layers'">
        <div class="rm-layer-tabs" role="group" aria-label="选择三明治混搭示例">
          <button
            v-for="(c, i) in layerCases"
            :key="c.title"
            type="button"
            :aria-pressed="layerIdx === i"
            @click="layerIdx = i"
          >
            {{ c.title }}
          </button>
        </div>

        <div class="rm-formula" aria-live="polite">
          <span v-for="p in activeLayer.codeParts" :key="p.text" :class="'pill-' + p.tone">{{ p.text }}</span>
        </div>

        <div class="rm-stage exploded" aria-live="polite">
          <div class="rm-pic">
            <Photo :src="activeLayer.photo" :label="activeLayer.title" />
          </div>
          <svg viewBox="0 0 300 296" role="img" :aria-label="[activeLayer.bezel, activeLayer.middle, activeLayer.back].map(layer => layer.code + ' ' + layer.mat).join('，')">
            <path d="M32 12V272 M138 12V272" stroke="var(--vp-c-text-2)" stroke-dasharray="3 5" />
            <g v-for="(layer, index) in [activeLayer.bezel, activeLayer.middle, activeLayer.back]" :key="index" :transform="`translate(0 ${index * 98})`" :class="'tone-' + layer.tone" fill="currentColor">
              <g fill-rule="evenodd" stroke="currentColor" stroke-width="1.4">
                <path :d="shell" :transform="`translate(0 ${index === 1 ? 14 : 8})`" fill-opacity=".65" />
                <path :d="shell" fill="var(--vp-c-bg)" />
                <path :d="shell" fill-opacity=".24" />
              </g>
              <path v-if="index === 1" d="M148 40h12v20h-12z" />
              <path d="M137 26h22l14 14h16" fill="none" stroke="currentColor" stroke-width="2" />
              <circle cx="137" cy="26" r="3" />
              <text x="196" y="30" font-size="15" fill="var(--vp-c-text-1)">{{ ['前表圈','中壳','底盖'][index] }}</text>
              <text x="196" y="56" font-size="23" font-weight="700">{{ layer.code }}</text>
              <text x="196" y="76" font-size="14" fill="var(--vp-c-text-2)">{{ materials[layer.code] }}</text>
            </g>
          </svg>
        </div>
        <p class="rm-takeaway" aria-live="polite">{{ activeLayer.takeaway }}</p>
        <small class="rm-foot">口诀：多段后缀先认“用了哪几种料”，再从正面、壳侧、背面三张实拍落位；McLaren 等复合壳亦可能将两段写在一起。</small>
      </template>

      <template v-else>
        <div class="rm-trailing">
          <article>
            <div class="rm-sample">RM 011 <b>FM</b> · RM 72-01 <b>LMC</b> · <b>McLaren</b></div>
            <strong>合作与赛事缩写</strong>
            <p>仅属具体款式专有后缀（如马萨 FM、勒芒经典赛 LMC、迈凯伦联名），不是跨系列通用代码。</p>
          </article>
          <article>
            <div class="rm-sample">RM11-05 CA CE-G Ti <b>009/140</b></div>
            <strong>限量序号</strong>
            <p>斜杠前为本枚顺位、斜杠后为限量总数；与表壳个体号、机芯独立号分栏核对。</p>
          </article>
          <article>
            <div class="rm-sample">RM35-02 FQ<b>/002</b> · RM07-04 FQ<b>/PR01</b></div>
            <strong>表壳个体号与样表号</strong>
            <p>常规非限量款接斜杠编号用于表证配对；展品或官方样表实拍偶见 <code>/PR01</code>（Prototype）。</p>
          </article>
        </div>
      </template>
    </section>
  </StudyPanel>
</template>

<style scoped>
.rm-guide {
  container-type: inline-size;
  margin: 16px 0;
  padding: clamp(12px, 2vw, 20px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  font-size: var(--reading-font-size, 16px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.rm-guide button {
  min-height: 44px;
  font: inherit;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  padding: 6px 10px;
  touch-action: manipulation;
}
.rm-guide button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.rm-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}
.rm-modes {
  display: flex;
  flex: 1;
  gap: 5px;
}
.rm-modes button {
  flex: 1;
  font-size: 0.9em;
  font-weight: 600;
}
.rm-modes button[aria-pressed='true'] {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}
.rm-groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.rm-group {
  padding: 8px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}
.rm-glabel {
  display: block;
  font-size: 0.8em;
  color: var(--vp-c-text-2);
  font-weight: 600;
  margin-bottom: 6px;
}
.rm-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.rm-chips button {
  flex: 1 1 auto;
  min-height: 44px;
  padding: 4px 8px;
  background: var(--vp-c-bg);
  font-family: var(--vp-font-family-mono);
  font-size: 0.88em;
  font-weight: 600;
}
.rm-chips button[aria-pressed='true'],
.rm-layer-tabs button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  box-shadow: inset 0 0 0 1.5px var(--vp-c-brand-1);
  font-weight: 600;
}
.rm-stage {
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 14px;
  align-items: center;
  padding: 12px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.rm-pic :deep(.pp-photo) {
  aspect-ratio: 1;
  background: var(--vp-c-bg);
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
}
.rm-code-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.rm-badge {
  font-family: var(--vp-font-family-mono);
  font-size: 1.15em;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 7px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.rm-alias {
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.rm-info strong {
  display: block;
  font-size: 1.04em;
  margin-bottom: 6px;
}
.rm-origin,
.rm-cue {
  font-size: 0.92em;
  margin: 4px 0;
}
.rm-refs {
  margin-top: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.rm-foot {
  display: block;
  margin-top: 8px;
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.rm-layer-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  margin-bottom: 10px;
}
.rm-layer-tabs button {
  font-size: 0.86em;
  padding: 6px;
}
.rm-formula {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin-bottom: 10px;
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  font-size: 1.08em;
}
.rm-formula span {
  padding: 3px 10px;
  border-radius: 7px;
}
.pill-base { background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.pill-a, .tone-a { color: var(--vp-c-yellow-1); }
.pill-b, .tone-b { color: var(--vp-c-green-1); }
.pill-c, .tone-c { color: var(--vp-c-purple-1); }
.rm-formula span { background: color-mix(in srgb, currentColor 12%, transparent); }
.rm-stage svg { width: 100%; max-width: 370px; margin: auto; }
.rm-takeaway {
  margin: 4px 0 0;
  font-size: 0.9em;
  color: var(--vp-c-text-1);
}
.rm-trailing {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.rm-trailing article {
  padding: 12px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.rm-sample {
  font-family: var(--vp-font-family-mono);
  font-size: 0.86em;
  margin-bottom: 6px;
  color: var(--vp-c-text-2);
}
.rm-sample b {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 1px 4px;
  border-radius: 4px;
}
.rm-trailing strong {
  display: block;
  margin-bottom: 4px;
  font-size: 0.98em;
}
.rm-trailing p {
  margin: 0;
  font-size: 0.88em;
  color: var(--vp-c-text-2);
}
@container (max-width: 580px) {
  .rm-guide .study-expand { display: none; }
  .rm-modes { flex-direction: column; }
  .rm-groups,
  .rm-stage,
  .rm-trailing { grid-template-columns: 1fr; }
  .rm-layer-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rm-pic { max-width: 210px; margin: 0 auto; width: 100%; }
  .exploded svg { grid-row: 1; }
  .exploded .rm-pic { max-width: 126px; }
}
@container (min-width: 581px) {
  .rm-guide .study-expand {
    display: block;
    font-size: 0.86em;
    padding-inline: 12px;
  }
}
</style>
