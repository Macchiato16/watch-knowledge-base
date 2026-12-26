<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ view: 'clasps' | 'extension' }>()

const clasps = [
  ['老款翻盖扣', '5711 / 5712', '先掀起外置保险翻盖，再展开折叠臂。早期链节用螺丝固定，后期改用插销式摩擦针。'],
  ['2018 四锁双按扣', '5740 首发', '取消外翻盖，同时按下两侧按把，释放 4 枚独立专利锁扣。闭合利落，不刮手。'],
  ['2022 4mm 可锁微调扣', '5811 / 5990 / 5821', '在四锁双按扣的基础上，左右两端各增 2 mm 锁止式微调，总计可放长 4 mm。'],
  ['手雷两代扣', '压扣 → 2021 双按', '5968A 自 2018 年起配四锁双按扣。精钢 5167A 约在 2021 年中从无侧键摩擦压扣改为双按扣。'],
  ['正装双扣', '针扣 vs 灯笼扣', '5227J 配经典针扣，5320G 配镂空卡拉卓华十字灯笼折叠扣。不能只按机芯复杂程度判断原配表扣。'],
]
const selected = ref(0)
const clasp = computed(() => clasps[selected.value])
const sides = ['左', '右']
const extended = ref([false, false])
const total = computed(() => extended.value.filter(Boolean).length * 2)
</script>

<template>
  <section v-if="view === 'clasps'" class="pp-visual clasps" aria-label="五大表扣结构演进与断代速查">
    <strong>五大表扣结构演进与断代速查</strong>
    <div class="choices models">
      <button v-for="([name, models], index) in clasps" :key="name" type="button" :aria-pressed="selected === index" @click="selected = index">
        {{ name }} · {{ models }}
      </button>
    </div>
    <article aria-live="polite">
      <b class="accent">{{ clasp[0] }} · {{ clasp[1] }}</b>
      <svg viewBox="0 0 320 146" role="img" :aria-label="clasp[2]">
        <g v-if="selected === 0">
          <g class="line">
            <path d="M12 86H62L150 108Q159 110 168 107L258 86H308M62 86L159 95L258 86" />
            <path d="M59 84L65 67Q160 45 255 67L261 84H245L241 77Q160 60 79 77L75 84Z" fill="var(--vp-c-bg-soft)" />
            <path class="accent" d="M255 81L192 28L178 33L246 88Z" fill="var(--vp-c-brand-soft)" />
            <path class="accent" d="M164 53Q144 36 167 22M156 21L167 22L164 32" />
            <circle v-for="x in [62, 258]" :key="x" :cx="x" cy="86" r="5" fill="var(--vp-c-bg)" />
          </g>
          <text x="222" y="18" class="accent">① 掀保险翻盖</text>
          <text x="160" y="134">② 展开折叠臂</text>
        </g>
        <g v-else-if="selected === 4">
          <g class="line">
            <rect x="39" y="24" width="82" height="75" rx="15" />
            <path d="M49 99V61H111V99M49 83H111" fill="var(--vp-c-bg-soft)" />
            <path class="accent" d="M80 99V20" stroke-width="5" />
            <path d="M209 19H271L287 40V83L271 104H209L193 83V40Z" />
            <path d="M211 19V10H269V19M211 104V113H269V104" />
            <g class="accent" transform="translate(240 61.5)" fill="var(--vp-c-brand-soft)">
              <path v-for="i in 4" :key="i" :transform="`rotate(${i * 90})`" d="M-5 -5Q-3 -19 -16 -26Q-7 -37 0 -28Q7 -37 16 -26Q3 -19 5 -5Z" />
              <circle r="7" />
            </g>
          </g>
          <text x="80" y="135">5227J · 针扣</text><text x="240" y="135">5320G · 灯笼扣</text>
        </g>
        <g v-else>
          <g v-if="selected === 3">
            <g class="line">
              <path d="M11 81H31L78 95L128 81H148M31 81L78 85L128 81" />
              <path d="M29 81V57Q79 46 129 57V72H119V66Q79 58 40 66V81Z" fill="var(--vp-c-bg-soft)" />
              <path class="accent" d="M119 69Q112 80 125 80H130V71M124 23V44M117 37L124 44L131 37" />
            </g>
            <text x="79" y="134">摩擦压扣 · 无侧键</text>
          </g>
          <g v-if="selected === 2" class="line accent">
            <g v-for="(side, i) in sides" :key="side" :transform="i ? 'translate(320 0) scale(-1 1)' : ''">
              <rect x="13" y="48" width="46" height="46" rx="6" />
              <path d="M59 57H89V85H59ZM79 37H44L51 30M44 37L51 44" />
            </g>
          </g>
          <g class="line" :transform="selected === 3 ? 'translate(240 69) scale(.86)' : 'translate(160 69)'">
            <rect x="-71" y="-32" width="142" height="64" rx="9" fill="var(--vp-c-bg-soft)" />
            <path d="M-51 -32V32M51 -32V32M0 -32V32" />
            <g v-for="y in [-1, 1]" :key="y" :transform="`scale(1 ${y})`">
              <rect class="accent" x="-22" y="-41" width="44" height="9" rx="3" fill="var(--vp-c-brand-soft)" />
              <path class="accent" d="M0 -57V-46M-5 -51L0 -46L5 -51" />
              <g v-for="x in [-1, 1]" :key="x" :transform="`scale(${x} 1)`">
                <circle cx="20" cy="-13" r="4" />
                <path class="accent" d="M44 -20H14V-7H23" stroke-width="4" />
              </g>
            </g>
          </g>
          <text v-if="selected === 2" x="36" y="116" class="accent">+2 mm</text>
          <text v-if="selected === 2" x="284" y="116" class="accent">+2 mm</text>
          <text :x="selected === 3 ? 240 : 160" y="141">双按释放 · 四枚锁钩</text>
        </g>
      </svg>
      <small>{{ clasp[2] }}</small>
      <small v-if="selected === 3" class="warning">2017–2020 年出厂的 5167A 若配新扣，须追查原厂换扣单与旧扣。</small>
    </article>
  </section>
  <section v-else class="pp-visual clasps" aria-label="5811/5821 双侧可锁微调标尺 ＋ 胶带裁剪与链节验货">
    <strong>5811/5821 双侧可锁微调标尺 ＋ 胶带裁剪与链节验货</strong>
    <div class="choices adjust">
      <button v-for="(side, i) in sides" :key="side" type="button" :aria-pressed="extended[i]" @click="extended[i] = !extended[i]">
        {{ side }}侧微调<small>{{ extended[i] ? '+2' : '0' }} mm</small>
      </button>
      <button type="button" @click="extended = [false, false]">复位</button>
    </div>
    <article>
      <b class="accent" aria-live="polite" aria-atomic="true">总放长 {{ total ? '+' : '' }}{{ total }} mm</b>
      <svg viewBox="0 0 320 156" role="img" :aria-label="`左侧 ${extended[0] ? 2 : 0} mm，右侧 ${extended[1] ? 2 : 0} mm，总放长 ${total} mm`">
        <g class="line">
          <rect x="96" y="35" width="128" height="52" rx="9" fill="var(--vp-c-bg-soft)" />
          <path d="M160 35V87M148 47H172M148 75H172" />
          <g v-for="(side, i) in sides" :key="side" :transform="i ? 'translate(320 0) scale(-1 1)' : ''">
            <rect x="68" y="49" width="42" height="24" rx="3" class="accent" fill="var(--vp-c-brand-soft)" />
            <g class="slide" :style="{ transform: extended[i] ? 'translateX(-28px)' : 'translateX(0)' }">
              <rect x="38" y="39" width="58" height="44" rx="5" fill="var(--vp-c-bg)" />
              <path d="M57 39V83M77 39V83M38 50H96M38 72H96" />
            </g>
            <rect x="109" y="51" width="23" height="20" rx="5" class="accent" fill="var(--vp-c-brand-soft)" />
            <path class="accent" d="M120 50V25L95 15H84M115 43L120 50L125 43" />
          </g>
        </g>
        <text x="48" y="19" class="accent">左解锁键</text><text x="272" y="19" class="accent">右解锁键</text>
        <path d="M40 110H280" stroke="var(--vp-c-divider)" stroke-width="4" />
        <path v-for="i in 17" :key="i" :d="`M${40 + (i - 1) * 15} 110v${(i - 1) % 4 ? 5 : 11}`" stroke="currentColor" />
        <rect x="40" y="108" :width="total * 60" height="4" class="accent" />
        <circle :cx="40 + total * 60" cy="110" r="6" class="accent" />
        <text v-for="mm in [0, 2, 4]" :key="mm" :x="40 + mm * 60" y="143" :class="{ accent: total === mm }">{{ mm ? '+' : '' }}{{ mm }} mm</text>
      </svg>
      <small>按住对应侧的解锁键，再滑动端节 2 mm，松手确认锁止。<b class="warning">切勿靠摩擦力硬拉。</b></small>
    </article>
    <div class="tiles">
      <article>
        <b>手雷 Tropical 胶带裁剪不可逆</b>
        <svg viewBox="0 0 250 100" role="img" aria-label="12 点与 6 点两段胶带，虚线为示例裁剪位置">
          <g v-for="(hour, i) in [12, 6]" :key="hour" :transform="`translate(0 ${i * 46})`">
            <text x="25" y="32">{{ hour }} 点</text>
            <rect v-for="n in 9" :key="n" :x="34 + n * 20" y="10" width="17" height="34" rx="3" :opacity="n > 7 - i ? .22 : .84" />
            <path d="M54 27H231" stroke="var(--vp-c-bg)" stroke-width="2" />
            <path class="red" :d="`M${192.5 - i * 20} 4v46`" stroke="currentColor" stroke-width="2" stroke-dasharray="4 2" />
          </g>
        </svg>
        <small><b class="red">一剪不可接回！</b>收表必测合扣腕围与两端剩余格数，若两端极不对称戴上扣座必偏斜。</small>
      </article>
      <article>
        <b>链节工艺与扣内独立印记</b>
        <svg viewBox="0 0 250 100" role="img" aria-label="早期一字槽螺丝、后期圆头摩擦针与扣臂内侧印记示意">
          <g class="line">
            <g v-for="x in [36, 110]" :key="x" :transform="`translate(${x} 39)`">
              <rect x="-29" y="-18" width="58" height="36" rx="10" fill="var(--vp-c-bg-soft)" />
              <circle class="accent" :r="x === 36 ? 11 : 5" />
            </g>
            <path class="accent" d="M28 47L44 31" />
            <path d="M157 15Q198 3 241 15V60Q198 72 157 60Z" />
            <rect x="167" y="19" width="64" height="37" rx="5" class="accent" />
          </g>
          <text x="199" y="34" class="accent">Au750</text><text x="199" y="49" class="accent">PPCo</text>
          <text x="36" y="87">早期螺丝</text><text x="110" y="87">后期插销</text><text x="199" y="87">扣内印记</text>
        </svg>
        <small>贵金属款表扣内侧必核独立 Au750 / Pt950 / 圣伯纳犬头 / PPCo 印记，防真表头配副厂扣。</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.clasps { display: grid; gap: 10px; }
.clasps .choices { grid-template-columns: 1fr; margin: 0; }
.clasps .adjust { grid-template-columns: repeat(2, minmax(0, 1fr)) auto; }
.clasps svg { margin-block: 8px; }
.clasps article small { margin-block: 4px; }
.line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
@container (min-width: 480px) {
  .clasps .models { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .models button:last-child { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: no-preference) { .slide { transition: transform .28s ease; } }
</style>
