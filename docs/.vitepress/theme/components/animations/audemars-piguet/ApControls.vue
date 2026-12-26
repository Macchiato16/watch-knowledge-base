<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

defineProps<{ safety?: boolean }>()

const uid = useId()
const models = [
  { name: 'Jumbo 双针', codes: ['15202', '16202'] },
  { name: '41mm 大三针', codes: ['15510'] },
  { name: '计时双代', codes: ['26331', '26240'] },
  { name: '离岸 300m 潜水', codes: ['15720'] },
  { name: '全表冠万年历', codes: ['2025 Cal. 7138'] },
]
const selected = ref(0)
const variant = ref(0)
const position = ref(0)
const dive = ref(0)
const running = ref(false)
const lower = ref(false)
const restart = ref(0)
const model = computed(() => models[selected.value])
const code = computed(() => model.value.codes[variant.value])
const chrono = computed(() => selected.value === 2)
const flyback = computed(() => code.value === '26240')
const diver = computed(() => code.value === '15720')
const perpetual = computed(() => selected.value === 4)

function select(index: number, version = 0) {
  selected.value = index
  variant.value = version
  position.value = dive.value = 0
  running.value = lower.value = false
}

const wind = '顺时针转动表冠，手动上链。'
const date = '先顺拨过午夜确认昼夜，再拨至上午 06:30 安全区快调日期。'
const swing = '无快调档：按 Cal. 2121 官方手册，先顺拨过 00:05 跳历 → 轻缓退回约 21:00 → 再顺拨过 00:05 重复跳历（实务亦可略过至 01:00 左右）；严禁大幅逆拨！'
const gears = computed(() => {
  if (perpetual.value) return [
    ['1 / A · 上链', wind],
    ['2 / B · 日期 / 月份', '避开 21:00–03:00 红区：顺时针调日期，逆时针联调月份与闰年。'],
    ['3 / C · 调时', '拉至最外档调校时分（建议先拨至中午附近再调日历）。从这里推回半格进入 2′ 档。'],
    ['2′ / B′ · 推回半格', '从 3 档推回半格，顺时针联调周历与星期（先定周数再定星期），逆时针调月相。'],
  ]
  if (selected.value === 0) return [
    ['0 · 上链', wind],
    ...(code.value === '15202' ? [['1 · 调时 / 摇摆跳历', swing]] : [['1 · 快调日历', date], ['2 · 调时', '拉至最外档调校时分；双针无独立秒针，勿凭秒针停摆误判故障。']]),
  ]
  return [
    ['0 · 旋紧防水', diver.value ? '3 点表冠轻压后顺时针旋紧。两枚表冠均须锁紧，但二手实际防水须以压力测试为准。' : '轻压表冠，顺时针旋紧，标称防水 50m。'],
    ['1 · 旋开上链', '逆时针旋松，待表冠弹出后' + wind],
    ['2 · 快调日历', date],
    ['3 · 调时', '拉到最外档调校时分（如 4302/4308/4401 等具停秒功能）；调毕推回并旋紧表冠。'],
  ]
})
const pull = computed(() => perpetual.value && position.value === 3 ? 15 : position.value * 10)
function resetTimer() {
  if (running.value && !flyback.value) return
  lower.value = true
  restart.value++
}

const timer = computed(() => {
  if (!running.value) return lower.value ? '计时已归零。' : '2 点按把启动或停止计时，停止后按 4 点归零。'
  if (!flyback.value) return '计时中 · 严禁强按 4 点归零，以免损伤归零机构。请先按 2 点停止。'
  return lower.value ? '已飞返 · 归零并立即重启计时。' : '计时中 · 按 4 点可一键飞返重启。'
})
const steps = [
  ['锁紧', '10 点表冠已锁紧。调内圈前先逆时针旋松。'],
  ['旋松', '逆时针旋松 10 点表冠，再单向逆时针转动内圈。'],
  ['对齐', '将内圈零位三角对齐分针，随即顺时针旋紧 10 点表冠。'],
  ['旋紧锁死', '顺时针旋紧锁死 10 点表冠，确认两冠均已旋紧（二手 300m 实际防水仍须压力检测）。'],
]
const zone = ref(0)
const calendars = [
  ['常规快调机械芯', '4302 / 7121 / 5900 等', '18:00–01:00', '禁止快调', 'Cal. 4302 / 7121 / 5900 等官方手册标示 18:00–01:00 禁区（石英 2713 为 20:00–01:00）！试机须先顺拨过午夜确认昼夜，再拨至上午 06:30 快调。'],
  ['15202 (Cal. 2121)', '官方摇摆跳历', '21:00 ↔ 00:05', '摇摆跳历', swing],
  ['2025 Cal. 7138', '全表冠万年历', '21:00–03:00', '红区禁调', '内置防误调保护不等于全天任意调校！Cal. 7138 官方手册明确设定 21:00–03:00 红色非调校区，建议先调至中午附近再校历。'],
]
const calendar = computed(() => calendars[zone.value])
const warnings = [
  ['严禁硬拧 26331 / 26240 六角按把护肩', '本课程所列现行款按把为直按式（有别于前代 26320 旋锁按把），硬拧可能损坏护肩、套管或密封结构。'],
  ['26331 / 26231 运行中严禁强按 4 点归零', '非飞返 Cal. 2385 须先按 2 点停止计时，再按 4 点归零，严禁运行中强按。'],
  ['别硬拧 15202 / 16202 推拉冠', 'Jumbo 与 37 / 34 / 33mm 为推拉冠；双针表无独立秒针，勿凭盘面秒针未停误判故障。'],
  ['15720 调完潜水内圈必须旋紧 10 点表冠', '未锁紧无法保证标称防水性能；下水前及二手收表须做防水压力检测，水下禁按计时按把。'],
]
</script>

<template>
  <section v-if="safety" class="ap-visual controls" aria-label="收表试机防损四红线与爱彼调校禁区">
    <strong>收表试机防损四红线 ＋ 爱彼 18:00–01:00 专属禁区表盘</strong>
    <div class="inspection">
      <article>
        <div class="choices calendars">
          <button v-for="([name, detail], index) in calendars" :key="name" type="button" :aria-pressed="zone === index" @click="zone = index">
            {{ name }}<small>{{ detail }}</small>
          </button>
        </div>
        <svg viewBox="-116 -116 232 232" role="img" :aria-label="`24 小时盘，${calendar[2]} ${calendar[3]}${zone === 0 ? '，01:00–03:00 缓冲' : ''}`">
          <g fill="none" stroke="currentColor" stroke-width="10">
            <circle r="103" opacity=".1" />
            <path v-if="zone === 2" class="red" d="M-72.83 -72.83A103 103 0 0 1 72.83 -72.83" />
            <path v-else-if="zone === 1" class="blue" d="M-72.83 -72.83A103 103 0 0 1 4.49 -102.9" />
            <g v-else>
              <path class="red" d="M-103 0A103 103 0 0 1 26.66 -99.49" />
              <path class="warning" d="M26.66 -99.49A103 103 0 0 1 72.83 -72.83" />
            </g>
            <path v-for="tick in 24" :key="tick" :transform="`rotate(${tick * 15})`" :d="tick % 3 ? 'M0 -94v4' : 'M0 -94v9'" stroke-width="2" />
          </g>
          <text v-for="hour in [0, 3, 6, 9, 12, 15, 18, 21]" :key="hour" :transform="`rotate(${hour * 15}) translate(0 -74) rotate(${-hour * 15})`" y="5">{{ String(hour).padStart(2, '0') }}</text>
          <g :class="['red', 'blue', 'red'][zone]" font-weight="600">
            <text y="-5" font-size="16">{{ calendar[2] }}</text><text y="17">{{ calendar[3] }}</text>
          </g>
          <text v-if="zone === 0" class="warning" y="39" font-size="11">01:00–03:00 缓冲</text>
          <text v-if="zone === 2" class="green" y="39" font-size="11">建议拨至中午校历</text>
        </svg>
        <div aria-live="polite" aria-atomic="true">
          <b :class="['red', 'blue', 'red'][zone]">{{ calendar[4] }}</b>
        </div>
      </article>
      <div class="limits">
        <article v-for="([title, detail], index) in warnings" :key="title">
          <b class="red">0{{ index + 1 }} · {{ title }}</b><small>{{ detail }}</small>
        </article>
      </div>
    </div>
  </section>
  <section v-else class="ap-visual controls" aria-label="爱彼五大操控架构">
    <strong>爱彼五大操控架构：表冠档位、按把与双冠内圈总图</strong>
    <div class="choices models">
      <button v-for="(item, index) in models" :key="item.name" type="button" :aria-pressed="selected === index" @click="select(index)">
        {{ item.codes.join(' / ') }}<small>{{ item.name }}</small>
      </button>
    </div>
    <div v-if="model.codes.length > 1" class="choices">
      <button v-for="(item, index) in model.codes" :key="item" type="button" :aria-pressed="variant === index" @click="select(selected, index)">
        {{ item }} · {{ chrono ? index ? '飞返' : '非飞返' : index ? '独立快调' : '摇摆跳历' }}
      </button>
    </div>
    <article>
      <b class="accent">{{ code }} · {{ chrono ? '六角护肩直按式按把' : '3 点表冠 ' + gears[position][0] }}</b>
      <svg viewBox="-152 -120 304 240" role="img" :aria-label="`${code}，${chrono ? timer : gears[position][0]}${diver ? '，10 点表冠' + steps[dive][0] : ''}`">
        <defs>
          <pattern :id="`${uid}-dial`" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="5" height="5" rx=".7" opacity=".08" />
          </pattern>
          <g :id="`${uid}-crown`">
            <path d="M0 -10L4 -14H15L19 -10V10L15 14H4L0 10Z" />
            <path d="M4 -9h11M4 -3h11M4 3h11M4 9h11" fill="none" />
          </g>
        </defs>
        <g fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-linejoin="round">
          <path d="M-48 -114H48L66 -62V62L48 114H-48L-66 62V-62Z" />
          <path d="M-44 -114v32M44 -114v32M-44 114V82M44 114V82M-55 -103H55M-55 103H55" />
          <g v-if="chrono">
            <g v-for="side in [-1, 1]" :key="side" :class="side === 1 && !flyback && running ? 'red' : 'accent'" :transform="`translate(83 ${side * 49})`">
              <path d="M-8 -10H19L24 -6V6L19 10H-8Z" />
              <rect x="19" y="-8" width="10" height="16" rx="3" fill="currentColor" />
            </g>
          </g>
          <g class="accent" :fill="diver ? '#22252a' : 'var(--vp-c-bg)'">
            <path :d="`M88 0H${98 + pull}`" stroke-width="4" />
            <use :href="`#${uid}-crown`" class="moving" :style="{ transform: `translateX(${96 + pull}px)` }" />
            <g v-if="diver" transform="rotate(-150)">
              <path d="M88 0H106" stroke-width="4" />
              <use :href="`#${uid}-crown`" class="moving" :style="{ transform: `translateX(${dive === 1 || dive === 2 ? 106 : 98}px)` }" />
            </g>
          </g>
          <path d="M-39 -94H39L94 -39V39L39 94H-39L-94 39V-39Z" stroke-width="2" />
          <path d="M-37 -90H37L90 -37V37L37 90H-37L-90 37V-37Z" opacity=".45" />
          <g v-for="i in 8" :key="i" :transform="`rotate(${22.5 + (i - 1) * 45}) translate(0 -89)`">
            <path d="M-6 0L-3 -5.2H3L6 0L3 5.2H-3Z" fill="var(--vp-c-bg)" /><path d="M-4 0H4" stroke-width="1.5" />
          </g>
          <circle r="79" fill="var(--vp-c-bg)" stroke-width="2" />
          <circle r="77" :fill="`url(#${uid}-dial)`" stroke="none" />
          <g v-if="diver" :class="{ moving: dive >= 2 }" class="accent" :style="{ transform: `rotate(${dive >= 2 ? -60 : 0}deg)` }">
            <circle r="63" fill="none" />
            <path d="M-5 -76H5L0 -66Z" fill="currentColor" />
            <path v-for="i in 59" :key="i" :transform="`rotate(${i * 6})`" :d="i % 5 ? 'M0 -76v4' : 'M0 -76v10'" :stroke-width="i % 5 ? 1 : 3" />
          </g>
          <g :transform="diver ? 'scale(.8)' : undefined">
            <path v-for="i in 60" :key="i" :transform="`rotate(${i * 6})`" :d="i % 5 ? 'M0 -75v3' : 'M0 -75v10'" :stroke-width="i % 5 ? 1 : 4" />
          </g>
        </g>
        <g v-if="chrono">
          <text class="accent" x="131" y="-44">启停</text>
          <text :class="running && !flyback ? 'red' : 'accent'" x="131" y="54">{{ running ? flyback ? '飞返' : '禁按' : '归零' }}</text>
          <g v-for="x in [-40, 0, 40]" :key="x" :transform="`translate(${x} ${x ? 3 : 40})`">
            <circle r="18" stroke="currentColor" fill="var(--vp-c-bg)" />
            <path d="M0 3V-14" stroke="currentColor" :transform="`rotate(${x})`" /><circle r="2" />
          </g>
          <path :key="code + restart" class="accent seconds" d="M0 10V-70" stroke="currentColor" stroke-width="2" :style="{ animationPlayState: running ? 'running' : 'paused' }" />
        </g>
        <g v-else-if="perpetual">
          <g v-for="(label, i) in ['日期', '月·闰', '月相', '周·24h']" :key="label" :transform="`translate(${[0, 41, 0, -41][i]} ${[-41, 0, 41, 0][i]})`" :class="{ accent: position === (i < 2 ? 1 : 3) }">
            <circle r="20" stroke="currentColor" fill="var(--vp-c-bg)" /><text y="4" font-size="11">{{ label }}</text>
          </g>
          <text y="-64" font-size="10" opacity=".75">外缘周历</text>
        </g>
        <g v-else>
          <rect x="30" y="-9" width="24" height="18" rx="2" stroke="currentColor" fill="var(--vp-c-bg)" /><text x="42" y="5">28</text>
          <path v-if="selected !== 0" class="accent" d="M0 -8V57" stroke="currentColor" stroke-width="1.5" />
          <text v-if="diver" x="-111" y="-82">10 点 · 内圈</text>
        </g>
        <path :d="diver ? 'M30 -17L0 0L-54 -31.18' : 'M34 -20L0 0L-53 -31'" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none" />
        <circle r="5" class="accent" />
      </svg>
      <template v-if="chrono">
        <div class="choices">
          <button type="button" :aria-pressed="running" @click="running = !running; lower = false">2 点 · {{ running ? '停止' : '启动' }}</button>
          <button type="button" :disabled="running && !flyback" @click="resetTimer">4 点 · {{ running ? flyback ? '飞返' : '禁按' : '归零' }}</button>
        </div>
        <small aria-live="polite" :class="{ red: running && !flyback }">{{ code }} · {{ timer }}</small>
        <small class="red">26331 / 26240 为非旋锁直按式，严禁硬拧六角护肩（区别于前代 26320 旋锁按把）。</small>
      </template>
      <template v-else>
        <div class="choices gears">
          <button v-for="([label], index) in gears" :key="label" type="button" :aria-pressed="position === index" @click="position = index">{{ label }}</button>
        </div>
        <small aria-live="polite">{{ code }} · {{ gears[position][1] }}</small>
        <small v-if="selected === 0">两代均为非旋入式推拉表冠，双针无独立秒针。{{ variant ? '16202 新增 1 档独立快调。' : '15202 无快调档，按官方手册 21:00 → 00:05 → 21:00 摇摆跳历。' }}</small>
        <small v-if="perpetual">取消壳侧隐藏调校孔，单枚表冠完成全历调校；仍须遵守 21:00–03:00 红色非调校区，建议先拨至中午再校历。</small>
      </template>
    </article>
    <article v-if="diver">
      <b class="accent">双陶瓷旋入式表冠 · 10 点潜水内圈（黑陶/灰陶随版本）</b>
      <div class="choices gears">
        <button v-for="([label], index) in steps" :key="label" type="button" :aria-pressed="dive === index" @click="dive = index; position = 0">{{ index }} · {{ label }}</button>
      </div>
      <small aria-live="polite">{{ dive === 3 && position ? '10 点已锁紧，3 点表冠仍须推回旋紧。' : steps[dive][1] }}</small>
      <small class="red">内圈只可逆时针转动。调完必须顺时针旋紧 10 点表冠。</small>
    </article>
  </section>
</template>

<style scoped>
.controls, .limits, .inspection { display: grid; gap: 10px; }
.controls .choices { margin: 0; }
.controls .models { grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr)); }
.controls .gears { grid-template-columns: repeat(auto-fit, minmax(min(100%, 112px), 1fr)); }
.controls small { margin-top: 4px; }
.controls button:disabled { color: var(--vp-c-danger-1); cursor: not-allowed; }
.inspection svg { max-width: 280px; }
.inspection .calendars { grid-template-columns: 1fr; }
@container (min-width: 560px) { .inspection { grid-template-columns: 1fr 1fr; } }
@keyframes sweep { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: no-preference) {
  .moving { transition: transform .3s ease; }
  .seconds { animation: sweep 60s linear infinite; }
}
</style>
