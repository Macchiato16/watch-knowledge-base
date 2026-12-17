<script setup lang="ts">
import FunctionLab from './functions/FunctionLab.vue'
import AstroDiagram from './functions/AstroDiagram.vue'

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type DisplayMode = 'sector' | 'running'

const panel = ref(0)
const rootEl = ref<HTMLElement | null>(null)
const isVisible = ref(true)
const prefersReducedMotion = ref(false)

const yearDay = ref(307) // 默认 11 月 3 日，全年最大正偏差附近
const displayMode = ref<DisplayMode>('sector')
const showComponents = ref(true)
const playing = ref(false)
let rafId: number | null = null
let lastTs = 0

// USNO / Meeus 高精度太阳时间等式及其两大物理成因精确分解（真太阳时 - 平太阳时，单位：分钟）
function calcEotDetail(day: number) {
  const n = 9131.5 + (day - 1)
  const deg2rad = Math.PI / 180
  const L0Deg = (((280.460 + 0.9856474 * n) % 360) + 360) % 360
  const gDeg = (((357.528 + 0.9856003 * n) % 360) + 360) % 360
  const L0 = L0Deg * deg2rad
  const g = gDeg * deg2rad
  const centerDeg = 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)
  const lambda = L0 + centerDeg * deg2rad
  const eps = (23.439 - 0.0000004 * n) * deg2rad
  const alpha = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda))

  let diffTotal = L0 - alpha
  while (diffTotal > Math.PI) diffTotal -= Math.PI * 2
  while (diffTotal < -Math.PI) diffTotal += Math.PI * 2

  let diffObl = lambda - alpha
  while (diffObl > Math.PI) diffObl -= Math.PI * 2
  while (diffObl < -Math.PI) diffObl += Math.PI * 2

  const ecc = -centerDeg * 4.0 // 椭圆轨道偏心率分量（1 年 1 周期，约 ±7.7 分）
  const obl = (diffObl / deg2rad) * 4.0 // 23.44° 黄赤交角分量（1 年 2 周期，约 ±9.9 分）
  const total = (diffTotal / deg2rad) * 4.0
  return { total, ecc, obl }
}

function dayToMonthDate(day: number): string {
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  let rem = Math.max(1, Math.min(365, Math.round(day)))
  for (let m = 0; m < 12; m++) {
    if (rem <= daysInMonth[m]) return `${m + 1}月${rem}日`
    rem -= daysInMonth[m]
  }
  return '12月31日'
}

function formatSignedMinSec(val: number): string {
  const totalSecs = Math.round(Math.abs(val) * 60)
  if (totalSecs === 0) return '0分00秒'
  const sign = val >= 0 ? '+' : '-'
  const mins = Math.floor(totalSecs / 60)
  const secs = totalSecs % 60
  return `${sign}${mins}分${secs.toString().padStart(2, '0')}秒`
}

const currentDetail = computed(() => calcEotDetail(yearDay.value))
const currentEot = computed(() => currentDetail.value.total)
const currentEotFormatted = computed(() => formatSignedMinSec(currentEot.value))

// 当平太阳时固定为 12:00:00 时，对应的真太阳时
const trueSolarAtNoon = computed(() => {
  const totalSecs = Math.round(12 * 3600 + currentEot.value * 60)
  const h = Math.floor(totalSecs / 3600)
  const m = Math.floor((totalSecs % 3600) / 60)
  const s = totalSecs % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
})

const eotPresets = [
  { label: '2/11 极小', day: 42 },
  { label: '4/15 近零', day: 105 },
  { label: '6/13 近零', day: 164 },
  { label: '9/1 近零', day: 244 },
  { label: '11/3 极大', day: 307 },
  { label: '12/25 近零', day: 359 }
]

// 肾形凸轮轮廓（中心 0,0）
const camPath = computed(() => {
  const baseR = 40
  const scale = 1.0
  const pts: string[] = []
  for (let d = 1; d <= 365; d += 3) {
    const theta = ((d - 1) / 365) * Math.PI * 2 - Math.PI / 2
    const r = baseR + calcEotDetail(d).total * scale
    const x = r * Math.cos(theta)
    const y = r * Math.sin(theta)
    pts.push(`${d === 1 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ') + ' Z'
})

const camCenter = { x: 145, y: 244 }
const camRotationDeg = computed(() => -((yearDay.value - 1) / 365) * 360)
const probeTipY = computed(() => camCenter.y - (40 + currentEot.value * 1.0))

// 扇形表盘指针角度：-18m ~ +18m 映射到 -52° ~ +52°
const gaugeAngleDeg = computed(() => (currentEot.value / 18) * 52)

// 行进式双分针角度：平太阳分针停在 0°（12:00），真太阳分针偏移 currentEot * 6°
const solarMinuteAngleDeg = computed(() => currentEot.value * 6)

// 双分针之间的扇形差值高亮弧
const runningArcPath = computed(() => {
  const cx = 145
  const cy = 92
  const r = 46
  const deg = solarMinuteAngleDeg.value
  if (Math.abs(deg) < 0.8) return ''
  const endRad = ((deg - 90) * Math.PI) / 180
  const x2 = cx + r * Math.cos(endRad)
  const y2 = cy + r * Math.sin(endRad)
  const sweep = deg >= 0 ? 1 : 0
  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`
})

// 右侧全年曲线坐标映射
const chartBounds = { x: 325, y: 58, w: 322, h: 186 }
const chartZeroY = chartBounds.y + chartBounds.h / 2

function chartX(day: number) {
  return chartBounds.x + ((Math.min(day, 365) - 1) / 364) * chartBounds.w
}

function chartY(eot: number) {
  return chartZeroY - (eot / 20) * (chartBounds.h / 2)
}

const curves = computed(() => {
  const totalPts: string[] = []
  const eccPts: string[] = []
  const oblPts: string[] = []
  for (let d = 1; d <= 365; d += 2) {
    const x = chartX(d).toFixed(1)
    const detail = calcEotDetail(d)
    const cmd = d === 1 ? 'M' : 'L'
    totalPts.push(`${cmd} ${x} ${chartY(detail.total).toFixed(1)}`)
    eccPts.push(`${cmd} ${x} ${chartY(detail.ecc).toFixed(1)}`)
    oblPts.push(`${cmd} ${x} ${chartY(detail.obl).toFixed(1)}`)
  }
  return {
    total: totalPts.join(' '),
    ecc: eccPts.join(' '),
    obl: oblPts.join(' ')
  }
})

const zeroCrossings = [
  { day: 105, label: '4/15' },
  { day: 164, label: '6/13' },
  { day: 244, label: '9/1' },
  { day: 359, label: '12/25' }
]

function togglePlay() {
  playing.value = !playing.value
  if (playing.value) {
    lastTs = 0
    if (rafId === null) rafId = requestAnimationFrame(step)
  } else if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function step(ts: number) {
  if (!playing.value || !isVisible.value) {
    rafId = null
    return
  }
  if (!lastTs) lastTs = ts
  const dt = Math.min((ts - lastTs) / 1000, 0.1)
  lastTs = ts
  const speed = prefersReducedMotion.value ? 18 : 38
  yearDay.value = 1 + ((yearDay.value - 1 + dt * speed) % 365)
  rafId = requestAnimationFrame(step)
}

function resetExtremum() {
  playing.value = false
  yearDay.value = 307
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
  if (typeof IntersectionObserver !== 'undefined' && rootEl.value) {
    observer = new IntersectionObserver(
      (entries) => {
        isVisible.value = entries[0].isIntersecting
        if (!entries[0].isIntersecting) playing.value = false
      },
      { threshold: 0.1 }
    )
    observer.observe(rootEl.value)
  }
})

onBeforeUnmount(() => {
  if (rafId !== null) cancelAnimationFrame(rafId)
  if (observer) observer.disconnect()
})
</script>

<template>
  <FunctionLab lesson="astronomical-eot">
    <div ref="rootEl" class="astro-card astro-equationoftime">
      <div class="astro-toolbar">
        <div class="btn-group" role="group" aria-label="盘面显示模式">
          <button type="button" :class="['pill-btn', { active: displayMode === 'sector' }]" :aria-pressed="displayMode === 'sector'" @click="panel=0; displayMode = 'sector'">
            扇形刻度
          </button>
          <button type="button" :class="['pill-btn', { active: displayMode === 'running' }]" :aria-pressed="displayMode === 'running'" @click="panel=0; displayMode = 'running'">
            行进式双分针
          </button>
        </div>
        <button type="button" :class="['pill-btn', { active: showComponents }]" :aria-pressed="showComponents" @click="panel=1; showComponents = !showComponents">
          {{ showComponents ? '隐藏分量' : '显示分量' }}
        </button>
      </div>

      <AstroDiagram v-model="panel" :labels="['表盘', '曲线']"
        :frames="['0 0 292 355', '295 0 385 355', '0 0 680 355']" v-slot="{ viewBox }">
        <svg :viewBox="viewBox" class="astro-svg" role="img" aria-label="时间等式肾形凸轮、双分针与全年曲线联动图">
          <defs>
            <radialGradient id="eotSkyBg" cx="45%" cy="35%" r="70%">
              <stop offset="0%" stop-color="#172c59" />
              <stop offset="100%" stop-color="#071022" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="680" height="355" rx="12" fill="url(#eotSkyBg)" />

          <!-- 左侧：表盘读数（扇形刻度 / 行进式双分针）+ 肾形凸轮 -->
          <g>
            <!-- 模式 A：经典扇形时间等式刻度 -->
            <g v-if="displayMode === 'sector'">
              <text x="145" y="30" text-anchor="middle" font-size="11.5" fill="#93c5fd" font-weight="600">
                扇形时间等式（真太阳时 − 平太阳时）
              </text>
              <path
                d="M 65 86 A 92 92 0 0 1 225 86 L 193 118 A 48 48 0 0 0 97 118 Z"
                fill="#0f2352"
                stroke="#60a5fa"
                stroke-opacity="0.45"
                stroke-width="1.2"
              />
              <text x="84" y="96" font-size="10.5" fill="#f87171">-16m</text>
              <text x="145" y="64" text-anchor="middle" font-size="11" fill="#34d399" font-weight="700">0</text>
              <text x="186" y="96" font-size="10.5" fill="#fbbf24">+16m</text>

              <g :transform="`rotate(${gaugeAngleDeg} 145 140)`">
                <line x1="145" y1="140" x2="145" y2="68" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" />
                <circle cx="145" cy="140" r="4.5" fill="#eab308" />
              </g>

              <line x1="145" y1="145" x2="145" :y2="probeTipY" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 2" />
              <circle cx="145" :cy="probeTipY" r="4.5" fill="#ef4444" stroke="#fecaca" stroke-width="1" />
            </g>

            <!-- 模式 B：行进式时间等式双分针（仿宝玑 5887） -->
            <g v-else>
              <text x="145" y="25" text-anchor="middle" font-size="11.5" fill="#93c5fd" font-weight="600">
                行进式双分针（设平太阳时 = 12:00）
              </text>
              <circle cx="145" cy="92" r="56" fill="#09142b" stroke="#60a5fa" stroke-opacity="0.55" stroke-width="1.4" />
              <!-- 12 个分钟刻度（每格 5 分钟） -->
              <g v-for="m in 12" :key="m">
                <line
                  :x1="145 + 48 * Math.cos(((m * 30 - 90) * Math.PI) / 180)"
                  :y1="92 + 48 * Math.sin(((m * 30 - 90) * Math.PI) / 180)"
                  :x2="145 + 54 * Math.cos(((m * 30 - 90) * Math.PI) / 180)"
                  :y2="92 + 54 * Math.sin(((m * 30 - 90) * Math.PI) / 180)"
                  :stroke="m === 12 || m === 3 || m === 9 ? '#fde68a' : '#64748b'"
                  :stroke-width="m % 3 === 0 ? 1.8 : 1"
                />
              </g>
              <text x="145" y="49" text-anchor="middle" font-size="9" fill="#cbd5e1">00</text>
              <text x="187" y="95" text-anchor="middle" font-size="9" fill="#fbbf24">+15</text>
              <text x="103" y="95" text-anchor="middle" font-size="9" fill="#f87171">-15</text>

              <!-- 差值高亮弧 -->
              <path
                v-if="runningArcPath"
                :d="runningArcPath"
                fill="none"
                :stroke="currentEot >= 0 ? '#fbbf24' : '#f87171'"
                stroke-width="3.5"
                stroke-opacity="0.65"
              />

              <!-- 平太阳分针（银白，定在 12 点） -->
              <line x1="145" y1="92" x2="145" y2="50" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" />
              <!-- 真太阳分针（金色太阳圆环尖端） -->
              <g :transform="`rotate(${solarMinuteAngleDeg} 145 92)`">
                <line x1="145" y1="92" x2="145" y2="54" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" />
                <circle cx="145" cy="51" r="4.5" fill="none" stroke="#fde68a" stroke-width="1.6" />
                <circle cx="145" cy="51" r="1.5" fill="#fde68a" />
              </g>
              <circle cx="145" cy="92" r="3.8" fill="#cbd5e1" stroke="#0f172a" stroke-width="1" />

              <!-- 探针连杆指向下方凸轮 -->
              <line x1="145" y1="150" x2="145" :y2="probeTipY" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 2" />
              <circle cx="145" :cy="probeTipY" r="4.5" fill="#ef4444" stroke="#fecaca" stroke-width="1" />
            </g>

            <!-- 下方：一年转 1 圈的肾形凸轮 -->
            <g :transform="`translate(${camCenter.x}, ${camCenter.y}) rotate(${camRotationDeg})`">
              <circle cx="0" cy="0" r="60" fill="none" stroke="#1e3a8a" stroke-dasharray="3 3" />
              <path :d="camPath" fill="#d97706" fill-opacity="0.32" stroke="#fbbf24" stroke-width="2" />
              <circle cx="0" cy="0" r="5.5" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5" />
              <line x1="0" y1="-5.5" x2="0" y2="-36" stroke="#fde68a" stroke-width="1.2" opacity="0.7" />
            </g>

            <text x="145" y="320" text-anchor="middle" font-size="11.5" fill="#cbd5e1">
              肾形凸轮（每年仅旋转 1 圈）
            </text>
            <text x="145" y="338" text-anchor="middle" font-size="10.2" fill="#93c5fd">
              凸轮半径起伏驱动探针与差动轮系
            </text>
          </g>

          <!-- 右侧：全年时间等式双峰曲线 + 双成因分解 -->
          <g>
            <rect x="294" y="20" width="370" height="316" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />
            <text x="312" y="42" font-size="12" fill="#93c5fd" font-weight="600">
              全年真太阳时差双峰曲线（1月–12月）
            </text>

            <!-- 零差参考线 -->
            <line
              :x1="chartBounds.x"
              :y1="chartZeroY"
              :x2="chartBounds.x + chartBounds.w"
              :y2="chartZeroY"
              stroke="#34d399"
              stroke-opacity="0.55"
              stroke-dasharray="4 3"
            />
            <text :x="chartBounds.x - 5" :y="chartZeroY + 4" text-anchor="end" font-size="10" fill="#34d399">0</text>
            <text :x="chartBounds.x - 5" :y="chartY(16) + 3" text-anchor="end" font-size="9.5" fill="#fbbf24">+16</text>
            <text :x="chartBounds.x - 5" :y="chartY(-15) + 3" text-anchor="end" font-size="9.5" fill="#f87171">-15</text>

            <!-- 双成因分解曲线（椭圆偏心率 + 23.44° 黄赤交角） -->
            <g v-if="showComponents">
              <path :d="curves.ecc" fill="none" stroke="#fb923c" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.82" />
              <path :d="curves.obl" fill="none" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="2 3" opacity="0.82" />
            </g>

            <!-- 合成后的总时间等式曲线 -->
            <path :d="curves.total" fill="none" stroke="#60a5fa" stroke-width="2.6" />

            <!-- 四个零差日 -->
            <g v-for="z in zeroCrossings" :key="z.label">
              <circle :cx="chartX(z.day)" :cy="chartZeroY" r="3.5" fill="#34d399" />
              <text :x="chartX(z.day)" :y="chartZeroY + 14" text-anchor="middle" font-size="9" fill="#6ee7b7">
                {{ z.label }}
              </text>
            </g>

            <!-- 当前日期游标 -->
            <line
              :x1="chartX(yearDay)"
              :y1="chartBounds.y"
              :x2="chartX(yearDay)"
              :y2="chartBounds.y + chartBounds.h"
              stroke="#fde68a"
              stroke-opacity="0.45"
              stroke-width="1.2"
            />
            <circle :cx="chartX(yearDay)" :cy="chartY(currentEot)" r="5.5" fill="#fde68a" stroke="#0f172a" stroke-width="1.5" />

            <!-- X 轴月份 -->
            <g font-size="9.5" fill="#94a3b8" text-anchor="middle">
              <text :x="chartX(15)" y="262">1月</text>
              <text :x="chartX(75)" y="262">3月</text>
              <text :x="chartX(135)" y="262">5月</text>
              <text :x="chartX(196)" y="262">7月</text>
              <text :x="chartX(258)" y="262">9月</text>
              <text :x="chartX(319)" y="262">11月</text>
            </g>

            <!-- 图例 -->
            <g v-if="showComponents" font-size="9.8" fill="#cbd5e1">
              <line x1="312" y1="281" x2="328" y2="281" stroke="#60a5fa" stroke-width="2.5" />
              <text x="333" y="284">总时差</text>
              <line x1="382" y1="281" x2="398" y2="281" stroke="#fb923c" stroke-width="1.6" stroke-dasharray="4 2" />
              <text x="403" y="284">椭圆轨道 ({{ formatSignedMinSec(currentDetail.ecc) }})</text>
              <line x1="518" y1="281" x2="534" y2="281" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="2 2" />
              <text x="539" y="284">倾角 ({{ formatSignedMinSec(currentDetail.obl) }})</text>
            </g>

            <!-- 底部综合读数 -->
            <text x="312" y="314" font-size="13" font-weight="700" fill="#fde68a">
              {{ dayToMonthDate(yearDay) }}：{{ currentEotFormatted }}
            </text>
            <text x="488" y="314" font-size="11.5" fill="#e2e8f0">
              平 12:00 → 真 {{ trueSolarAtNoon.slice(0, 5) }}
            </text>
          </g>
        </svg>
      </AstroDiagram>

      <div class="lab-result">
        <strong>{{ dayToMonthDate(yearDay) }}</strong> · 时间等式 {{ currentEotFormatted }}
        <div>平太阳时 12:00:00 时，真太阳时为 {{ trueSolarAtNoon }}（椭圆分量 {{ formatSignedMinSec(currentDetail.ecc) }} + 倾角分量 {{ formatSignedMinSec(currentDetail.obl) }}）</div>
      </div>

      <div class="astro-controls">
        <div class="slider-row">
          <label class="slider-label" for="eot-day-slider">
            拖动日期：{{ dayToMonthDate(yearDay) }}（第 {{ Math.min(365, Math.round(yearDay)) }} / 365 天）
          </label>
          <input
            id="eot-day-slider"
            v-model.number="yearDay"
            type="range"
            min="1"
            max="365"
            step="1"
            @input="playing = false"
          />
        </div>
        <div class="playback-row">
          <button type="button" class="ctrl-btn primary" @click="togglePlay">
            {{ playing ? '暂停演示' : '播放全年变化' }}
          </button>
          <button type="button" class="ctrl-btn" @click="resetExtremum">重置到 11/3</button>
        </div>
        <div class="preset-row">
          <button
            v-for="p in eotPresets"
            :key="p.label"
            type="button"
            class="preset-chip"
            :aria-pressed="Math.min(365, Math.round(yearDay)) === p.day"
            @click="playing = false; yearDay = p.day"
          >
            {{ p.label }}
          </button>
        </div>
      </div>
    </div>
  </FunctionLab>
</template>

<style scoped>
.slider-row {
  display: grid;
  gap: 4px;
}
.slider-label {
  font-size: var(--lab-size);
  color: var(--lab-muted);
}
</style>
