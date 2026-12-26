<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

defineProps<{ view: 'sizing' | 'structures' }>()

const metal = useId()
const count = ref(8)
const longLink = ref(false)
const delta = computed(() => count.value - 8 + (longLink.value ? 0.5 : 0))
const fit = computed(() => {
  const size = Math.abs(delta.value)
  return size ? `${delta.value > 0 ? '放长' : '缩短'}约 ${size * 7}–${size * 8} mm` : '与初始长度相同'
})
const tabs = [
  '链带跨代剖面 · 1220 vs 1320 vs 1240',
  '表扣演变 · 老单折扣 → 双按 AP 蝴蝶扣',
  '离岸 2021+ 一键快拆系统',
  '陶瓷链节隐藏插销与防崩三查点',
]
const selected = ref(0)
const open = ref(false)
const profiles = ['1220 · 旧代 41 mm 链带（黄金款 2012 起已做递减）', '1320 · 2022 年 50 周年起，头节收薄、倒角更宽', '1240 · 2012+ Jumbo 超薄专属']
const checks = ['销孔边缘', '45° 外倒角', '内侧连接片']
</script>

<template>
  <section v-if="view === 'sizing'" class="ap-visual clasps" aria-label="皇橡无免工具微调扣 ＋ 1.5 倍链节腕围配节模拟器">
    <strong>皇橡无免工具微调扣 ＋ 1.5 倍链节腕围配节模拟器</strong>
    <div class="choices adjust">
      <button type="button" :disabled="count === 4" @click="count--">−1 标准节</button>
      <button type="button" :disabled="count === 12" @click="count++">+1 标准节</button>
      <button type="button" @click="count = 8; longLink = false">复位</button>
      <button type="button" :aria-pressed="longLink" @click="longLink = !longLink">
        使用原厂 1.5 倍链节替换 1 节标准节：+0.5 节 ≈ +3.5–4 mm
      </button>
    </div>
    <article>
      <div aria-live="polite" aria-atomic="true">
        <b class="accent">{{ count - Number(longLink) }} 节标准节{{ longLink ? ' ＋ 1 节 1.5 倍链节' : '' }} · {{ fit }}</b>
        <small>以图中 8 节为起点，每标准节估算约 7–8 mm（具体随链带型号微调）。{{ delta > 0 ? '佩戴更松' : delta < 0 ? '佩戴更紧' : '当前为初始松紧度' }}，实际以试戴为准。</small>
      </div>
      <svg viewBox="0 0 320 136" role="img" :aria-label="`AP 蝴蝶扣免工具微调行程 = 0 mm，${longLink ? '橙色为 1.5 倍链节，' : ''}${fit}`">
        <defs>
          <linearGradient :id="metal" x2="0" y2="1">
            <stop stop-color="#89949f" /><stop offset=".12" stop-color="#eef2f5" />
            <stop offset=".7" stop-color="#abb6c0" /><stop offset=".9" stop-color="#dae1e7" /><stop offset="1" stop-color="#788490" />
          </linearGradient>
        </defs>
        <text x="160" y="16" class="accent">AP 蝴蝶扣免工具微调行程 = 0 mm</text>
        <g stroke-linejoin="round" transform="translate(160 73)" :fill="`url(#${metal})`" stroke="#52606d">
          <g v-for="side in [-1, 1]" :key="side" :transform="`scale(${side} 1)`">
            <g v-for="n in (side === 1 ? Math.ceil(count / 2) : Math.floor(count / 2))" :key="n"
              :transform="`translate(${31 + (n - 1) * 18 + (side === 1 && longLink && n > 1 ? 9 : 0)} 0) scale(${side === 1 && longLink && n === 1 ? 1.5 : 1} ${1 + n * .1})`">
              <path d="M1 -21L15 -23L17 -20V20L15 23L1 21Z" :fill="side === 1 && longLink && n === 1 ? '#fb923c' : undefined" />
              <rect v-for="y in [-12, 6]" :key="y" x="-4" :y="y" width="10" height="6" rx="1.5" />
            </g>
          </g>
          <rect x="-12" y="-29" width="24" height="58" rx="4" />
          <path d="M-30 -22H30V22H-30ZM0 -22V22M-22 -22V22M22 -22V22" />
          <rect x="-16" y="-12" width="32" height="24" rx="4" />
        </g>
        <text x="160" y="78" fill="#273441" font-weight="700">AP</text>
        <path v-if="longLink" d="M204 100V116H217" fill="none" stroke="#f97316" stroke-width="2" />
        <text v-if="longLink" x="258" y="121">1.5 倍链节</text>
      </svg>
      <small class="warning">本课程所列标准隐藏式蝴蝶扣无类似劳力士 Easylink 或百达翡丽 4mm 的免工具微调！贵金属与陶瓷单节及 1.5 倍节单配昂贵且缺货，收表必单列清点余节与 1.5 倍节。</small>
    </article>
  </section>
  <section v-else class="ap-visual clasps" aria-label="四大链带与表扣结构演进及验货图鉴">
    <strong>四大链带与表扣结构演进及验货图鉴</strong>
    <div class="choices models">
      <button v-for="(tab, i) in tabs" :key="tab" type="button" :aria-pressed="selected === i" @click="selected = i">{{ tab }}</button>
    </div>
    <article aria-live="polite">
      <b class="accent">{{ tabs[selected] }}</b>
      <template v-if="selected === 0">
        <svg viewBox="0 0 320 204" role="img" aria-label="从左侧表壳到右侧扣座，1220 等厚，1320 逐节变薄，1240 整体超薄">
          <text x="42" y="16">表壳端</text><text x="272" y="16">扣座端</text>
          <path class="line" d="M74 11H238L231 6M238 11L231 16" />
          <g v-for="(label, i) in profiles" :key="label" :transform="`translate(0 ${i * 59})`">
            <text x="160" y="39">{{ label }}</text>
            <g class="line" :class="{ accent: i === 1 }">
              <path d="M28 66H292" stroke-width="5" />
              <g v-for="n in 7" :key="n" :transform="`translate(${23 + (n - 1) * 40} 66) scale(1 ${i === 1 ? 1.1 - n * .09 : i === 2 ? .45 : 1})`">
                <path d="M0 -8L4 -12H30L34 -8V8L30 12H4L0 8Z" fill="var(--vp-c-bg-soft)" />
                <path :d="i === 1 ? 'M1 -5H33' : 'M1 -9H33'" />
                <circle cx="17" cy="2" r="2.5" />
              </g>
            </g>
          </g>
        </svg>
        <small class="warning">1320 与 1220 余节不得默认通用！配节前须按原厂件号、宽度与连接结构逐项核配，图示仅比较厚度过渡。</small>
      </template>
      <template v-else-if="selected === 1">
        <svg viewBox="0 0 320 150" role="img" :aria-label="`老款单臂与现代双臂均已${open ? '展开' : '合拢'}，现代扣有双侧按把`">
          <text x="80" y="17">老款 · 单折 AP 扣</text><text x="240" y="17">现代 · 隐藏式蝴蝶扣</text>
          <g class="line">
            <path d="M20 99Q80 111 140 99V108Q80 120 20 108ZM180 99Q240 111 300 99V108Q240 120 180 108Z" fill="var(--vp-c-bg-soft)" />
            <g class="accent" :transform="open ? 'rotate(-33 20 99)' : ''">
              <path d="M20 99V85H137V99Z" fill="var(--vp-c-brand-soft)" />
              <text x="79" y="97" fill="currentColor" stroke="none">AP</text>
            </g>
            <circle cx="20" cy="99" r="4" fill="var(--vp-c-bg)" />
            <g v-for="side in [-1, 1]" :key="side" :transform="`translate(240 99) scale(${side} 1)`">
              <path class="accent" :transform="open ? 'rotate(65 60 0)' : ''" d="M60 0H2V-14H60Z" fill="var(--vp-c-brand-soft)" />
              <circle cx="60" r="4" fill="var(--vp-c-bg)" />
              <rect x="13" y="-4" width="7" height="17" rx="2" fill="var(--vp-c-bg-soft)" />
              <path class="accent" d="M38 5H24L29 0M24 5L29 10" />
            </g>
            <rect x="227" y="92" width="26" height="22" rx="3" fill="var(--vp-c-bg)" />
          </g>
          <text x="240" y="108">AP</text>
          <text x="80" y="139">无双侧按把</text><text x="240" y="139">两侧同步按压释放</text>
        </svg>
        <button type="button" :aria-pressed="open" @click="open = !open">{{ open ? '合拢' : '展开' }}两款表扣</button>
        <small>核对出厂年份与扣型，遇“表老扣新”要查换扣单和旧扣，防隐瞒换扣。贵金属款另核扣内 Au750 / Pt950 印记。</small>
      </template>
      <template v-else-if="selected === 2">
        <svg viewBox="0 0 320 192" role="img" aria-label="表背上下两端带头各设有左右两处下沉式金属释放片，右侧为快拆针扣">
          <g class="line">
            <rect x="51" y="4" width="78" height="158" rx="6" fill="var(--vp-c-bg-soft)" />
            <path d="M64 31H116L142 57V109L116 135H64L38 109V57Z" fill="var(--vp-c-bg)" />
            <circle cx="90" cy="83" r="43" /><circle cx="90" cy="83" r="35" />
            <g v-for="y in [23, 143]" :key="y" :transform="`translate(90 ${y})`">
              <rect x="-47" y="-10" width="94" height="20" rx="5" fill="var(--vp-c-bg)" />
              <g v-for="dx in [-23, 23]" :key="dx" :transform="`translate(${dx} 0)`">
                <rect x="-15" y="-7" width="30" height="14" rx="4" fill="#39434d" />
                <rect x="-11" y="-4" width="22" height="8" rx="2.5" fill="#c2cbd3" stroke="#788693" />
              </g>
              <path class="accent" d="M-74 0H-40L-46 -5M-40 0L-46 5" />
            </g>
            <path d="M208 160V101H282V160" fill="var(--vp-c-bg-soft)" />
            <path d="M201 99V44L215 30H275L289 44V99H279V48L271 40H219L211 48V99Z" fill="var(--vp-c-bg-soft)" />
            <path d="M201 101H289M245 101V29" stroke-width="5" />
            <rect class="accent" x="224" y="111" width="42" height="13" rx="4" fill="var(--vp-c-brand-soft)" />
            <path class="accent" d="M245 150V130L239 136M245 130L251 136" />
          </g>
          <text x="90" y="88">表背</text>
          <text x="90" y="184">每端带头左右双释放片</text><text x="245" y="184">快拆针扣</text>
        </svg>
        <small>15720 / 26238 金属款 / 2023 焕新 26231OR 均支持快拆，且常附备用副带。翻到表背，同步按压对应端左右两处释放片抽出带头，装回后轻拉确认锁止。</small>
        <small class="warning">例外：2018 早期 26231ST 为传统螺丝杆无快拆；全陶瓷 26238CE（1300CE）与 26238CD（1300CD）一体链带亦无快拆，附件清单按完整型号核实。</small>
      </template>
      <template v-else>
        <svg viewBox="0 0 320 174" role="img" aria-label="哑光陶瓷链节剖面，钛销藏于内部，红圈标记销孔边缘、45° 外倒角和内侧连接片">
          <g class="line">
            <g v-for="x in [38, 190]" :key="x" :transform="`translate(${x} 52)`" stroke="#747d89">
              <path d="M0 16L16 0H76L92 16V62L76 78H16L0 62Z" fill="#242831" />
              <path d="M0 16L16 0H76L92 16Z" fill="#464d58" />
              <path d="M0 62H92L76 78H16Z" fill="#161a20" />
            </g>
            <rect x="141" y="71" width="38" height="68" rx="6" fill="#383e49" stroke="#747d89" />
            <rect x="52" y="82" width="216" height="18" rx="8" fill="#101318" stroke="#747d89" />
            <rect x="58" y="86" width="204" height="10" rx="5" fill="#bdc8d4" stroke="#8593a4" />
            <path d="M235 95V149" stroke="#8593a4" />
            <g class="red">
              <path d="M53 80V44L37 28M265 49V27M149 124H115L96 147" />
              <circle cx="53" cy="91" r="11" /><circle cx="274" cy="60" r="11" /><circle cx="160" cy="124" r="11" />
            </g>
          </g>
          <text v-for="(check, i) in checks" :key="check" :x="[45, 265, 86][i]" :y="i === 2 ? 164 : 18" class="red">{{ check }}</text>
          <text x="235" y="164">隐藏式钛销</text>
        </svg>
        <small class="red">陶瓷脆硬不可抛补，严禁普通冲针强敲或硬掰转角！</small>
      </template>
    </article>
  </section>
</template>

<style scoped>
.clasps { display: grid; gap: 10px; }
.clasps .choices { grid-template-columns: 1fr; margin: 0; }
.clasps .adjust { grid-template-columns: repeat(2, minmax(0, 1fr)) auto; }
.adjust button:last-child { grid-column: 1 / -1; }
.clasps button:disabled { opacity: .5; cursor: default; }
.clasps article button { width: 100%; }
.clasps svg { margin-block: 8px; }
.clasps article small { margin-block: 4px; }
.line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
@container (min-width: 480px) {
  .clasps .models { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
