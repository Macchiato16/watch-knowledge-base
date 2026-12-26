<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import { dials, framing } from './dials'
import { series } from './modelStudy'
import { clock, pad, useChronograph } from '../functions/useChronograph'
import './reader.css'

const { model: id } = defineProps<{ model: string }>()
const dial = dials[id]
const aqua = series(id) === 'Aquanaut'
const square = series(id) === 'Cubitus'
const quartz = ['5067', '5267', '5269', '7010'].includes(id)
const travel = id === '5164' || id === '5269'
const chrono = id === '5980' || id === '5968'
const annual = id === '5261' || id === '5726'
const perpetual = id === '5740'
const power = id === '5712'
const big = id === '5822'
const moon = annual || perpetual || power || big
const two = id === '5810'
const noDate = two || id === '5269'
const windowDate = !noDate && !moon && id !== '5164'
const uid = 'watch-' + useId()
// Position and size of the dial opening in each cropped 200 × 174 photograph.
const cases: Record<string, [number, number, number, string]> = {
  5067: [98, 88, 53, '#242126'],
  5068: [100, 88, 51, '#e7dfd2'],
  5069: [96, 92, 52, '#242733'],
  5164: [100, 90, 56, '#405c75'],
  5167: [99, 87, 55, '#35302e'],
  5168: [100, 88, 59, '#515240'],
  5261: [100, 93, 55, '#354c61'],
  5267: [99, 94, 48, '#4d5346'],
  5268: [100, 94, 50, '#645043'],
  5269: [100, 94, 51, '#395670'],
  5711: [100, 87, 52, '#22394f'],
  5712: [100, 86, 53, '#79533e'],
  5726: [100, 87, 53, '#28313a'],
  5740: [99, 91, 52, '#314a65'],
  5810: [100, 87, 54, '#203b56'],
  5811: [100, 87, 54, '#1c3046'],
  5821: [101, 79, 53, '#323c32'],
  5822: [102, 79, 55, '#18324c'],
  5968: [99, 80, 58, '#4c513c'],
  5980: [100, 87, 54, '#425366'],
  7010: [100, 96, 44, '#752455'],
  7118: [100, 96, 51, '#223e5d'],
  7128: [100, 82, 47, '#385062'],
}
const [cx, cy, r, color] = cases[id]
const ink = id === '5068' ? '#513629' : '#fff6db'
const accent = id === '5068' ? '#b64c23' : '#ffbf69'
const { elapsed, running, lastLap, play, flyback, reset: resetChrono } = useChronograph()
const offset = ref(0)
const hours = ref(0)
const reserve = ref(12)
const days = ref(0)
const seconds = ref(0)
const leap = ref(true)
const hideHands = ref(false)
const watch = ref<HTMLElement>()
let observer: IntersectionObserver | undefined
let timer: ReturnType<typeof setInterval> | undefined
function previewMinutes() {
  resetChrono()
  elapsed.value = 35 * 60
}
function runHalfDay() {
  reserve.value -= 12
  hours.value += 12
}
function setYear(year: number) {
  leap.value = year === 2024
  reset()
}
let origin = 0
onMounted(() => {
  origin = performance.now()
  const tick = () => {
    seconds.value = (performance.now() - origin) / 1000
  }
  function enable(visible: boolean) {
    clearInterval(timer)
    if (!visible) return
    tick()
    timer = setInterval(tick, quartz ? 200 : two || chrono || perpetual ? 1000 : 100)
  }
  if (watch.value && typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(([entry]) => enable(entry.isIntersecting), { rootMargin: '160px' })
    observer.observe(watch.value)
  } else enable(true)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})
const start = travel ? 22 : two ? 10 : 23
const home = computed(() => start * 60 + 8 + hours.value * 60 + seconds.value / 60)
const local = computed(() => home.value + offset.value * 60)
const hour = computed(() => Math.floor(local.value / 60) % 24)
const time = (m: number) => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60)
const daylight = (m: number) => m % 1440 >= 360 && m % 1440 < 1080
const date = computed(() => {
  const startDay = perpetual
    ? Date.UTC(leap.value ? 2024 : 2025, 1, 28)
    : annual
      ? Date.UTC(2025, 3, 30)
      : Date.UTC(2025, 2, travel ? 18 : power ? 12 : 31)
  return new Date(startDay + 86400000 * (days.value + Math.floor(local.value / 1440)))
})
const day = computed(() => date.value.getUTCDate())
const month = computed(() => date.value.getUTCMonth() + 1)
const week = computed(() => date.value.getUTCDay())
const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')
const age = computed(() => ((date.value.getTime() / 86400000 - 10962.76) % 29.53059) / 29.53059)
const sweep = computed(() => (quartz ? Math.floor(seconds.value) : seconds.value))
const description = chrono
  ? '飞返计时'
  : travel
    ? '两地时'
    : annual
      ? '年历与月相'
      : perpetual
        ? '万年历'
        : big
          ? '大日历与月相'
          : power
            ? '动力储存与月相'
            : two
              ? '双针读时'
              : quartz
                ? '石英跳秒与日期'
                : '机械扫秒与日期'
const exercise = computed(() => {
  if (chrono)
    return [
      '启动计时，等中央长针离开零位后按飞返。',
      lastLap.value !== undefined && running.value,
      '上一段已记录，中央计时秒针从零继续运行。',
    ] as const
  if (travel)
    return [
      '保持家乡时间不变，让当地时间快 4 小时。',
      offset.value === 4,
      '实心时针领先 4 小时，镂空针仍指家乡时间。',
    ] as const
  if (power)
    return [
      '从低动储开始上链，把动力储存提高到 36 小时。',
      reserve.value === 36,
      '动力指针已离开红区，走时和日期保持不变。',
    ] as const
  if (perpetual)
    return [
      leap.value ? '让日历从闰年 2 月 28 日走到 3 月 1 日。' : '让日历从平年 2 月 28 日走到 3 月 1 日。',
      month.value === 3 && day.value === 1,
      leap.value ? '闰年经过 2 月 29 日再进入三月。' : '平年跳过 29 日，直接进入三月。',
    ] as const
  if (two)
    return [
      '把时针向前拨 3 小时，观察分针的位置。',
      hours.value === 3,
      '时针前进三格，分针回到出发位置。',
    ] as const
  return [
    annual
      ? '让年历走过 4 月 30 日，观察日期和月份。'
      : big
        ? '跨过午夜，观察两位日期和星期。'
        : '调快一小时，看看跨过午夜时日期怎样变化。',
    day.value === 1,
    annual
      ? '年历自动跳过 31 日，进入 5 月。'
      : big
        ? '日期由 31 变成 01，星期也前进一天。'
        : '日期从 31 切换到 1。',
  ] as const
})
function reset() {
  offset.value = hours.value = seconds.value = days.value = 0
  origin = performance.now()
  hideHands.value = false
  reserve.value = 12
  resetChrono()
}
const dateY = id === '7118' ? 70 : 0
const dateX = id === '7118' ? 0 : ['5068', '5268', '5069'].includes(id) ? 80 : 72
const subsecond = computed(() => sweep.value * 6)
const secondary = computed(() => {
  if (chrono)
    return (
      (running.value ? '计时中 ' : '计时 ') +
      clock(elapsed.value) +
      '.' +
      (Math.floor(elapsed.value * 10) % 10)
    )
  if (travel) return '家乡 ' + time(home.value) + (daylight(home.value) ? ' 昼' : ' 夜')
  if (two) return '时针与分针'
  return (
    (perpetual ? date.value.getUTCFullYear() + ' 年 ' : '') +
    month.value +
    ' 月 ' +
    day.value +
    ' 日' +
    (moon && !power ? ' 周' + '日一二三四五六'[week.value] : '')
  )
})
</script>
<template>
  <section class="pp-lab operation" id="pp-operation" :aria-label="id + ' 整表操作'">
    <div class="pp-between">
      <strong>{{ id }} · {{ description }}</strong>
      <div class="pp-row">
        <button v-if="moon || chrono" :aria-pressed="hideHands" @click="hideHands = !hideHands">
          {{ hideHands ? '显示时分针' : '隐藏时分针' }}</button><button @click="reset">复位</button>
      </div>
    </div>
    <div class="pp-split">
      <div>
        <div class="watch" ref="watch">
          <img loading="lazy" data-no-zoom :src="withBase(dial.src)" :style="framing(dial.crop)" alt="" />
          <svg
            viewBox="0 0 200 174"
            role="img"
            :aria-label="description + '，' + time(local) + '，' + secondary"
          >
            <defs>
              <pattern :id="uid + 'lines'" patternUnits="userSpaceOnUse" width="22" height="11">
                <path d="M0 0H22" stroke="#000" stroke-opacity=".32" stroke-width="2" />
                <path v-if="aqua" d="M0 0V11" stroke="#000" stroke-opacity=".28" stroke-width="2" />
                <path d="M0 1H22" stroke="white" stroke-opacity=".14" />
              </pattern>
              <radialGradient :id="uid + 'shade'" cx=".4" cy=".3" r=".75">
                <stop stop-color="#fff" stop-opacity=".13" />
                <stop offset="1" stop-opacity=".32" />
              </radialGradient>
              <clipPath :id="uid + 'moon'"><circle r="10" /></clipPath>
            </defs>
            <g
              :transform="`translate(${cx} ${cy}) scale(${r / 100})`"
              text-anchor="middle"
              :fill="ink"
              font-family="Arial,sans-serif"
              font-size="11"
              font-weight="600"
            >
              <rect
                v-for="fill in [color, 'url(#' + uid + 'lines)', 'url(#' + uid + 'shade)']"
                :key="fill"
                x="-100"
                y="-100"
                width="200"
                height="200"
                :rx="square ? 18 : aqua ? 82 : 92"
                :fill="fill"
              />
              <g v-for="n in 60" :key="n" :transform="`rotate(${n * 6})`">
                <path d="M0 -98v4" :stroke="ink" stroke-width="1" />
                <rect
                  v-if="n % 5 === 0 && !aqua && !(windowDate && n === (dateY ? 30 : 15))"
                  x="-3"
                  y="-92"
                  width="6"
                  height="16"
                  rx="1"
                  :fill="ink"
                />
              </g>
              <template v-if="aqua">
                <template v-for="n in 12" :key="n">
                  <text
                    v-if="
                      !(n === 3 && windowDate && dateX === 72) && !(n === 6 && (chrono || annual || travel))
                    "
                    :x="(n === 3 && windowDate ? 56 : 81) * Math.sin((n * Math.PI) / 6)"
                    :y="6 - 81 * Math.cos((n * Math.PI) / 6)"
                    font-size="17"
                  >
                    {{ n }}
                  </text>
                </template>
              </template>
              <text v-if="!annual && !big && !power" y="-44" font-size="9" letter-spacing="1">
                PATEK PHILIPPE
              </text>
              <g
                v-if="windowDate || annual || big"
                :transform="`translate(${windowDate ? dateX : 0} ${windowDate ? dateY : big ? -45 : 78})`"
                fill="#172031"
              >
                <rect
                  :x="big ? -27 : -16"
                  :y="big ? -15 : -10"
                  :width="big ? 54 : 32"
                  :height="big ? 30 : 20"
                  rx="2"
                  fill="#fffbf0"
                  stroke="#999"
                />
                <text
                  :y="big ? 9 : 6"
                  :font-size="big ? 25 : 16"
                  :letter-spacing="big ? 5 : 0"
                  :x="big ? 2 : 0"
                >
                  {{ big ? pad(day) : day }}
                </text>
                <path v-if="big" d="M0 -15v30" stroke="#847e71" />
              </g>
              <g v-if="travel">
                <path
                  :transform="`rotate(${home / 2})`"
                  d="M-4 0V-48L0 -62L4 -48V0Z"
                  fill="none"
                  :stroke="ink"
                  stroke-width="2.5"
                />
                <g
                  v-for="k in id === '5164' ? [-1, 1] : [1]"
                  :key="k"
                  :transform="`translate(${id === '5164' ? k * 51 : 0} ${id === '5164' ? 14 : 67})`"
                >
                  <rect
                    x="-8"
                    y="-5"
                    width="16"
                    height="10"
                    :stroke="ink"
                    :fill="daylight(k === 1 ? home : local) ? 'ivory' : '#122036'"
                  />
                  <text y="16" font-size="9">{{ k === 1 ? 'HOME' : 'LOCAL' }}</text>
                </g>
              </g>
              <g v-if="chrono" transform="translate(0 45)">
                <rect
                  x="-31"
                  y="-31"
                  width="62"
                  height="62"
                  :rx="id === '5980' ? 31 : 19"
                  fill="#172432"
                  :stroke="ink"
                />
                <g
                  v-for="i in id === '5980' ? 30 : 60"
                  :key="i"
                  :transform="`rotate(${i * (id === '5980' ? 12 : 6)})`"
                >
                  <path d="M0 -30v3" :stroke="ink" />
                </g>
                <template v-if="id === '5980'">
                  <circle
                    v-for="j in 24"
                    :key="j"
                    cy="-15"
                    :r="j % 2 ? 0.65 : 1.2"
                    fill="ivory"
                    :transform="`rotate(${j * 15})`"
                  />
                </template>
                <text y="-17">{{ id === '5980' ? 30 : 60 }}</text>
                <text y="23">{{ id === '5980' ? 15 : 30 }}</text>
                <path
                  v-if="id === '5980'"
                  d="M0 4V-15"
                  stroke="white"
                  stroke-width="4"
                  :transform="`rotate(${elapsed / 120})`"
                />
                <path
                  d="M0 4V-27"
                  :stroke="accent"
                  stroke-width="2"
                  :transform="`rotate(${elapsed / (id === '5980' ? 5 : 10)})`"
                />
              </g>
              <g v-if="id === '5726'" transform="translate(0 -37)">
                <rect x="-41" y="-10" width="82" height="20" fill="ivory" />
                <text fill="#172432" y="5" font-size="14">
                  {{ weekdays[week] }} | {{ months[month - 1] }}
                </text>
              </g>
              <g v-if="id === '5261' || perpetual">
                <g
                  v-for="side in [-1, 1]"
                  :key="side"
                  :transform="`translate(${side * (perpetual ? 54 : 44)} 5)`"
                >
                  <circle r="26" fill="#203245" stroke="#d5c5a0" />
                  <text y="6" fill="ivory" font-size="14">
                    {{ (side === 1) === perpetual ? months[month - 1] : weekdays[week] }}
                  </text>
                  <text v-if="perpetual" y="18" fill="ivory" font-size="9">
                    {{ side === 1 ? (leap ? '4' : '1') : pad(hour) + 'h' }}
                  </text>
                  <path
                    d="M0 -12V-24"
                    stroke="#ffcf7f"
                    stroke-width="3"
                    :style="{
                      transform:
                        'rotate(' +
                        ((side === 1) === perpetual ? (month - 1) * 30 : (week * 360) / 7) +
                        'deg)',
                    }"
                  />
                </g>
              </g>
              <g
                v-if="moon || id === '5164'"
                :transform="`translate(${power || big ? -33 : 0} ${id === '5261' ? -42 : power || big ? 39 : id === '5726' ? 40 : 49})`"
              >
                <circle r="31" stroke="#cbb893" fill="#1f3043" />
                <g v-if="moon" :clip-path="'url(#' + uid + 'moon)'" transform="translate(0 -8)">
                  <circle r="10" fill="#ffd88c" />
                  <circle r="10" :cx="age < 0.5 ? -40 * age : 40 * (1 - age)" fill="#0c1d33" />
                </g>
                <text fill="white" y="16" font-size="14">
                  {{ big ? weekdays[week] : id === '5726' ? pad(hour) + 'h' : id === '5261' ? '月相' : day }}
                </text>
                <template v-if="id !== '5261'">
                  <path
                    v-for="i in big ? 7 : id === '5726' ? 24 : 31"
                    :key="i"
                    d="M0 -30v4"
                    stroke="ivory"
                    :transform="`rotate(${(360 * i) / (big ? 7 : id === '5726' ? 24 : 31)})`"
                  />
                  <path
                    stroke="#ffcf7f"
                    stroke-width="2.5"
                    d="M0 2V-29"
                    :transform="`rotate(${big ? (week * 360) / 7 : id === '5726' ? local / 4 : ((day - 1) * 360) / 31})`"
                  />
                </template>
              </g>
              <g v-if="big || power" transform="translate(43 38)">
                <circle r="20" stroke="ivory" fill="#192938" />
                <path d="M0 3V-18" stroke="white" stroke-width="2" :transform="`rotate(${subsecond})`" />
              </g>
              <g v-if="power" transform="translate(-29 -29)">
                <path d="M-22 0A22 22 0 0 1 22 0" fill="none" stroke="ivory" stroke-width="4" />
                <path d="M-22 0A22 22 0 0 1 -15.56 -15.56" stroke="#fa6246" fill="none" stroke-width="4" />
                <path
                  class="hand"
                  d="M0 0V-23"
                  stroke="white"
                  stroke-width="2"
                  :style="{ transform: 'rotate(' + (reserve * 3.75 - 90) + 'deg)' }"
                />
                <text y="11">{{ reserve }}h</text>
              </g>
              <g
                v-for="(angle, i) in [local / 2, local * 6]"
                :key="i"
                class="hand"
                v-show="!hideHands"
                :style="{ transform: 'rotate(' + angle + 'deg)' }"
              >
                <path
                  :d="i ? 'M-3 9V-72L0 -84L3 -72V9Z' : 'M-4 9V-46L0 -58L4 -46V9Z'"
                  :fill="ink"
                  stroke="#131d29"
                  stroke-width="1.35"
                />
              </g>
              <path
                v-if="chrono || (!two && !perpetual && !big && !power)"
                d="M0 19V-93"
                :stroke="accent"
                stroke-width="1.8"
                :transform="`rotate(${(chrono ? elapsed : sweep) * 6})`"
              />
              <circle r="4" fill="#cabea4" stroke="#111" />
            </g>
          </svg>
        </div>
        <div class="readout">
          <b>{{ travel ? '当地 ' : '' }}{{ time(local) }}</b> · {{ secondary }}
        </div>
      </div>
      <div class="pp-stack">
        <div class="pp-note" aria-live="polite">
          {{ exercise[0] }}
          <div v-if="exercise[1]" class="success">✓ {{ exercise[2] }}</div>
        </div>
        <template v-if="chrono">
          <div class="pp-row">
            <button @click="play">{{ running ? '暂停' : elapsed ? '继续' : '启动' }}</button><button
              :disabled="!elapsed && !running"
              @click="flyback"
            >
              {{ running ? '飞返' : '归零' }}
            </button>
          </div>
          <button :disabled="running" @click="previewMinutes">预览累计 35 分钟</button>
          <small v-if="elapsed === 2100">{{
            id === '5980'
              ? '长针已经走完一圈，又走了 5 格。短针越过半小时，累计 35 分。'
              : '单针越过下方的 30 分，再走 5 格就是 35 分。'
          }}</small>
          <div v-if="lastLap !== undefined">上一段 {{ lastLap.toFixed(2) }} 秒</div>
          <small
            >{{
              id === '5980' ? '下方长针每 30 分钟转一圈，短针累计小时。' : '下方单针每 60 分钟转一圈。'
            }}中央金色长针计时。</small
          >
        </template>
        <template v-if="travel">
          <div class="pp-row">
            <button :disabled="offset <= -12" @click="offset--">−1 小时</button
            ><button :disabled="offset >= 14" @click="offset++">+1 小时</button>
          </div>
          <small
            >{{
              id === '5164'
                ? '左侧双键调当地时针。当地日期 ' + day + ' 日。'
                : '用表冠调当地时针。下方 HOME 窗显示家乡昼夜。'
            }}时差 {{ offset > 0 ? '+' : '' }}{{ offset }} 小时。</small
          >
        </template>
        <div v-if="power" class="pp-row">
          <button :disabled="reserve >= 48" @click="reserve += 12">上链 +12 h</button>
          <button :disabled="reserve <= 12" @click="runHalfDay">走时 12 h</button>
        </div>
        <div v-if="perpetual" class="pp-row">
          <button
            v-for="year in [2024, 2025]"
            :key="year"
            :aria-pressed="leap === (year === 2024)"
            @click="setYear(year)"
          >
            {{ year }} {{ year === 2024 ? '闰年' : '平年' }}
          </button>
        </div>
        <div class="pp-row">
          <button @click="hours++">调快 1 小时</button>
          <button @click="hours += 0.25">调快 15 分</button>
        </div>
        <div v-if="moon" class="pp-row">
          <button @click="days++">下一天</button><button @click="days += 7">一周后</button>
        </div>
        <small v-if="moon"
          >亮面示意月相变化。{{
            annual ? '此处练习四月底跨月，年历在二月底仍需人工校正。' : power ? '上链按教学步长演示。' : ''
          }}</small
        >
        <small v-else-if="!chrono && !travel">{{
          two
            ? '只观察时针和分针，盘面没有日期窗。'
            : (quartz ? '观察中央秒针逐秒跳动。' : '观察中央秒针连续扫过刻度。') +
              (id === '7118' ? '日期窗在 6 点方向。' : '日期窗在 3 点方向。')
        }}</small>
        <small>盘面为读数示意，调时按钮仅用于练习。实表操作请按对应型号说明书。</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.operation .pp-between {
  margin-bottom: 10px;
}
.watch {
  position: relative;
  aspect-ratio: 200/174;
  overflow: hidden;
  border-radius: 12px;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
}
.watch img,
.watch svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
  box-shadow: none;
  border-radius: 0;
}
.hand {
  transition: transform 0.48s ease-in-out;
}
.readout {
  text-align: center;
  font-variant-numeric: tabular-nums;
  margin-top: 8px;
  font-size: 0.94em;
}
.success {
  color: var(--vp-c-brand-1);
  margin-top: 6px;
}
@media (prefers-reduced-motion: reduce) {
  .hand {
    transition: none;
  }
}
</style>
