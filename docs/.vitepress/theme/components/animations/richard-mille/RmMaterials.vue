<script setup lang="ts">
import { ref, useId } from 'vue'
import './diagram.css'

defineProps<{ cards?: boolean }>()
const cut = ref(true)
const uid = useId()
const rows = [
  ['TPT® 纤维（CA / FQ）', '极轻', '刚性不等于耐划', false, '不可抛补', '看孔边起毛、分层与崩缺'],
  ['氧化锆陶瓷（ATZ / TZP）', '比碳壳重', '1,400 HV 高硬', false, '崩口不可抛补', '斜光查孔边与转角，绝无层纹'],
  ['灰金属陶瓷（CE-G）', '密度低于钛', '2,360 HV 高硬', false, '崩口不可抛补', '11-05 灰前圈不等于全壳同料'],
  ['五级钛合金（TI）', '轻', '仍会划伤', true, '浅痕可专业处理', '查拉丝方向，区分机芯钛与壳钛'],
  ['18K 贵金属（RG / WG）', '压手', '相对较软', true, '浅痕可专业处理', '白金易混钛，称重查 Au750'],
  ['镁铝合金（AL ALMG）', '极轻', '微弧氧化硬膜', false, '破膜不能补漆', '初代 035 磕穿露白须如实折损'],
  ['蓝宝石水晶（Sapphire）', '比碳壳重', '莫氏 9 级硬而脆', false, '暗裂不能抛补', '强光斜光排查壳角与孔边暗裂'],
] as const
const filter = ref(0)
</script>

<template>
  <section v-if="cards" class="rm-visual" aria-label="壳料比较">
    <div class="choices">
      <button v-for="(label,index) in ['全部壳料','浅痕可处理','不可抛补']" :key="label" type="button" :aria-pressed="filter === index" @click="filter = index">{{ label }}</button>
    </div>
    <small>同体积比较轻重，不代表整表重量。硬度高也可能崩裂。</small>
    <div class="tiles" aria-live="polite">
      <article v-for="[name, weight, surface, polish, repair, risk] in rows.filter(row => !filter || row[3] === (filter === 1))" :key="name">
        <strong>{{ name }}</strong>
        <div class="axes">
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2" /><path d="M5 8H19L23 22H1Z" /></svg>{{ weight }}</span>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 9L6 3H18L23 9L12 22Z M1 9H23M8 3L6 9L12 22L18 9L16 3" fill="none" stroke="currentColor" stroke-width="1.6" /></svg>{{ surface }}</span>
        </div>
        <b :class="polish ? 'accent' : 'warning'">{{ polish ? '○' : '×' }} {{ repair }}</b>
        <small>{{ risk }}</small>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="层纹从哪里来">
    <div class="choices">
      <button v-for="(label, index) in ['看原料', '切出弧面']" :key="label" type="button" :aria-pressed="cut === !!index" @click="cut = !!index">{{ label }}</button>
    </div>
    <svg viewBox="0 0 320 192" role="img" :aria-label="cut ? '曲面跨过多层纤维，陶瓷没有层纹' : '相邻纤维层方向相差四十五度，陶瓷为均匀坯体'">
      <defs>
        <pattern v-for="angle in [0,45]" :id="uid + 'grain' + angle" :key="angle" width="6" height="6" patternUnits="userSpaceOnUse" :patternTransform="`rotate(${angle})`">
          <path d="M0 3H6" stroke="var(--vp-c-brand-1)" stroke-width="2" />
        </pattern>
        <clipPath :id="uid + 'face'"><path d="M12 52 Q80 20 148 52 V139 Q80 107 12 139Z" /></clipPath>
      </defs>
      <g v-for="side in [0,1]" :key="side" :transform="`translate(${side * 160} 0)`">
        <text x="80" y="20" font-weight="700">{{ side ? 'ATZ 陶瓷' : 'Quartz TPT®' }}</text>
        <template v-if="cut">
          <path d="M12 52 Q80 20 148 52 V154 Q80 122 12 154Z" fill="var(--vp-c-divider)" stroke="currentColor" />
          <g :clip-path="`url(#${uid}face)`">
            <rect width="160" height="160" fill="var(--vp-c-bg)" />
            <template v-if="!side">
              <path v-for="line in 22" :key="line" :transform="`translate(0 ${line * 7})`" d="M0 6 Q34 -20 74 0 T160 -6" stroke="var(--vp-c-brand-1)" :stroke-width="line % 2 ? 3 : 1" fill="none" />
            </template>
          </g>
          <circle cx="79" cy="76" r="14" fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-width="4" />
        </template>
        <template v-else-if="!side">
          <g v-for="(angle,index) in [0,45,0]" :key="index" :transform="`translate(0 ${index*43})`">
            <path d="M10 65L36 36H114L88 65Z" :fill="`url(#${uid}grain${angle})`" stroke="currentColor" />
            <text x="132" y="56">{{ angle }}°</text>
          </g>
        </template>
        <path v-else d="M14 66L40 37H145V123L119 152H14Z M14 66H119L145 37 M119 66V152" fill="var(--vp-c-divider)" stroke="currentColor" />
        <text x="80" y="181">{{ side ? '均匀无层纹' : cut ? '波浪状层纹' : '相邻层转 45°' }}</text>
      </g>
    </svg>
    <small aria-live="polite">{{ cut ? '看孔边和转角：刀路跨过不同深度的片层，露出像等高线一样的纹路。' : '单向纤维薄片交错叠压，高温高压固化；右侧是烧结陶瓷。' }}</small>
  </section>
</template>

<style scoped>
.warning { color: var(--vp-c-warning-1); }
.tiles { margin-top: 10px; }
.axes { display: grid; grid-template-columns: 1fr 1fr; margin: 6px 0; text-align: center; font-size: .85em; }
.axes span { background: var(--vp-c-bg-soft); padding: 6px 2px; }
.axes span + span { border-left: 1px solid var(--vp-c-divider); }
.axes svg { width: 18px; margin-bottom: 3px; color: var(--vp-c-brand-1); }
article b { display: block; margin-top: 6px; font-size: .9em; }
</style>
