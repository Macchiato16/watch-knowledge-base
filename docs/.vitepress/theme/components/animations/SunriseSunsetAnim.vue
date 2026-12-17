<script setup lang="ts">
import FunctionLab from './functions/FunctionLab.vue'
import AstroDiagram from './functions/AstroDiagram.vue'

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface CityPreset {
  name: string
  lat: number
}

const CITIES: CityPreset[] = [
  { name: '新加坡', lat: 1.3 },
  { name: '香港', lat: 22.3 },
  { name: '北京', lat: 39.9 },
  { name: '日内瓦', lat: 46.2 },
  { name: '雷克雅未克', lat: 64.1 },
  { name: '悉尼(南)', lat: -33.9 }
]

const SEASON_PRESETS = [
  { label: '春分 3/20', day: 79 },
  { label: '夏至 6/21', day: 172 },
  { label: '秋分 9/22', day: 265 },
  { label: '冬至 12/21', day: 355 }
]

const GENEVA_LAT = 46.2

const panel = ref(0)
const rootEl = ref<HTMLElement | null>(null)
const isVisible = ref(true)
const prefersReducedMotion = ref(false)

const latitude = ref(46.2) // 默认日内瓦
const yearDay = ref(172) // 默认夏至，昼夜差距最直观
const showCams = ref(false)
const playing = ref(false)
let rafId: number | null = null
let lastTs = 0

// 太阳赤纬与时间等式（Meeus 公式）
function calcSolarMetrics(day: number) {
  const n = 9131.5 + (day - 1)
  const deg2rad = Math.PI / 180
  const L0 = ((((280.460 + 0.9856474 * n) % 360) + 360) % 360) * deg2rad
  const g = ((((357.528 + 0.9856003 * n) % 360) + 360) % 360) * deg2rad
  const lambda = L0 + (1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * deg2rad
  const eps = (23.439 - 0.0000004 * n) * deg2rad
  const declRad = Math.asin(Math.sin(eps) * Math.sin(lambda))
  const alpha = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda))
  let diff = L0 - alpha
  while (diff > Math.PI) diff -= Math.PI * 2
  while (diff < -Math.PI) diff += Math.PI * 2
  const eotMin = (diff / deg2rad) * 4.0
  return { declRad, declDeg: declRad / deg2rad, eotMin }
}

// 计算指定纬度与日期的日出、日落与昼长（地方平太阳时，计入大气折射 -0.833°）
function calcSunTimes(latDeg: number, day: number) {
  const { declRad, declDeg, eotMin } = calcSolarMetrics(day)
  const latRad = (latDeg * Math.PI) / 180
  const h0 = (-0.833 * Math.PI) / 180
  const cosH = (Math.sin(h0) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad))

  if (cosH <= -1) {
    return { polar: 'day' as const, sunrise: 0, sunset: 24, dayLen: 24, nightLen: 0, declDeg }
  }
  if (cosH >= 1) {
    return { polar: 'night' as const, sunrise: 12, sunset: 12, dayLen: 0, nightLen: 24, declDeg }
  }

  const halfDayHours = ((Math.acos(cosH) * 180) / Math.PI) / 15
  const solarNoon = 12 - eotMin / 60
  const sunrise = Math.max(0, solarNoon - halfDayHours)
  const sunset = Math.min(24, solarNoon + halfDayHours)
  const dayLen = halfDayHours * 2
  return { polar: 'normal' as const, sunrise, sunset, dayLen, nightLen: 24 - dayLen, declDeg }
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

function formatHourMin(h: number): string {
  const totalMin = Math.round(((h % 24) + 24) % 24 * 60) % 1440
  const hh = Math.floor(totalMin / 60)
  const mm = totalMin % 60
  return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`
}

function formatDuration(h: number): string {
  const totalMin = Math.round(h * 60)
  const hh = Math.floor(totalMin / 60)
  const mm = totalMin % 60
  return `${hh}时${mm.toString().padStart(2, '0')}分`
}

const activeCityName = computed(() => {
  const found = CITIES.find((c) => Math.abs(c.lat - latitude.value) < 0.05)
  if (found) return found.name
  return '自选纬度'
})

const sunNow = computed(() => calcSunTimes(latitude.value, yearDay.value))
const genevaNow = computed(() => calcSunTimes(GENEVA_LAT, yearDay.value))

// 跨纬度误差（将日内瓦定制表戴到当前城市）
const genevaMismatch = computed(() => {
  const diffDayMin = Math.round((genevaNow.value.dayLen - sunNow.value.dayLen) * 60)
  const diffSunriseMin = Math.round((sunNow.value.sunrise - genevaNow.value.sunrise) * 60)
  return { diffDayMin, diffSunriseMin }
})

// ==================== 左侧：仿 Krayon Anywhere 24 小时可伸缩昼夜表盘 ====================
// 12:00 正午在 12 点（-90°），18:00 在 3 点（0°），24:00 午夜在 6 点（+90°），06:00 在 9 点（180°）
const dialCenter = { x: 176, y: 180 }
const dialR = 110

function hourToPoint(h: number, radius = dialR) {
  const angle = ((h - 12) * 15 - 90) * (Math.PI / 180)
  return {
    x: dialCenter.x + radius * Math.cos(angle),
    y: dialCenter.y + radius * Math.sin(angle)
  }
}

function arcSectorPath(startH: number, endH: number, rOut: number, rIn: number): string {
  const span = endH - startH
  if (span <= 0.01) return ''
  if (span >= 23.99) {
    return `M ${dialCenter.x} ${dialCenter.y - rOut} A ${rOut} ${rOut} 0 1 1 ${dialCenter.x - 0.1} ${dialCenter.y - rOut} Z`
  }
  const p1 = hourToPoint(startH, rOut)
  const p2 = hourToPoint(endH, rOut)
  const p3 = hourToPoint(endH, rIn)
  const p4 = hourToPoint(startH, rIn)
  const largeArc = span > 12 ? 1 : 0
  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `A ${rOut} ${rOut} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `A ${rIn} ${rIn} 0 ${largeArc} 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
    'Z'
  ].join(' ')
}

const dayArcPath = computed(() => {
  if (sunNow.value.polar === 'night') return ''
  if (sunNow.value.polar === 'day') return arcSectorPath(0, 24, 112, 72)
  return arcSectorPath(sunNow.value.sunrise, sunNow.value.sunset, 112, 72)
})

const sunrisePt = computed(() => hourToPoint(sunNow.value.sunrise, 92))
const sunsetPt = computed(() => hourToPoint(sunNow.value.sunset, 92))
const sunriseOuter = computed(() => hourToPoint(sunNow.value.sunrise, 115))
const sunsetOuter = computed(() => hourToPoint(sunNow.value.sunset, 115))

// 24 小时刻度
const hourTicks = computed(() => {
  const ticks: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = []
  for (let h = 0; h < 24; h++) {
    const major = h % 6 === 0
    const pIn = hourToPoint(h, major ? 105 : 108)
    const pOut = hourToPoint(h, 114)
    ticks.push({ x1: pIn.x, y1: pIn.y, x2: pOut.x, y2: pOut.y, major })
  }
  return ticks
})

// ==================== 右侧视图 A：全年昼长曲线 + 日内瓦基准虚线 ====================
const chartBox = { x: 378, y: 58, w: 274, h: 150 }
function cxDay(d: number) {
  return chartBox.x + ((d - 1) / 364) * chartBox.w
}
function cyHour(h: number) {
  return chartBox.y + chartBox.h - (h / 24) * chartBox.h
}

const daylightCurvePath = computed(() => {
  const pts: string[] = []
  for (let d = 1; d <= 365; d += 3) {
    const t = calcSunTimes(latitude.value, d)
    pts.push(`${d === 1 ? 'M' : 'L'} ${cxDay(d).toFixed(1)} ${cyHour(t.dayLen).toFixed(1)}`)
  }
  return pts.join(' ')
})

const genevaCurvePath = computed(() => {
  const pts: string[] = []
  for (let d = 1; d <= 365; d += 4) {
    const t = calcSunTimes(GENEVA_LAT, d)
    pts.push(`${d === 1 ? 'M' : 'L'} ${cxDay(d).toFixed(1)} ${cyHour(t.dayLen).toFixed(1)}`)
  }
  return pts.join(' ')
})

// ==================== 右侧视图 B：透视定制纬度双凸轮（日出凸轮 + 日落凸轮） ====================
function buildCamPath(type: 'sunrise' | 'sunset') {
  const baseR = 36
  const pts: string[] = []
  for (let d = 1; d <= 365; d += 4) {
    const t = calcSunTimes(latitude.value, d)
    const deltaHours = type === 'sunrise' ? 6 - t.sunrise : t.sunset - 18
    const r = Math.max(14, Math.min(54, baseR + deltaHours * 4.4))
    const theta = ((d - 1) / 365) * Math.PI * 2 - Math.PI / 2
    pts.push(`${d === 1 ? 'M' : 'L'} ${(r * Math.cos(theta)).toFixed(1)} ${(r * Math.sin(theta)).toFixed(1)}`)
  }
  return pts.join(' ') + ' Z'
}

const sunriseCamPath = computed(() => buildCamPath('sunrise'))
const sunsetCamPath = computed(() => buildCamPath('sunset'))
const camAngleDeg = computed(() => -((yearDay.value - 1) / 365) * 360)
const sunriseProbeY = computed(() => {
  const r = Math.max(14, Math.min(54, 36 + (6 - sunNow.value.sunrise) * 4.4))
  return 152 - r
})
const sunsetProbeY = computed(() => {
  const r = Math.max(14, Math.min(54, 36 + (sunNow.value.sunset - 18) * 4.4))
  return 152 - r
})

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
  const speed = prefersReducedMotion.value ? 18 : 42
  yearDay.value = 1 + ((yearDay.value - 1 + dt * speed) % 365)
  rafId = requestAnimationFrame(step)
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
  <FunctionLab lesson="astronomical-sunrise">
    <div ref="rootEl" class="astro-card astro-sunrisesunset">
      <div class="astro-toolbar">
        <div class="btn-group" role="group" aria-label="分析图内容">
          <button type="button" :class="['pill-btn', { active: !showCams }]" :aria-pressed="!showCams" @click="panel=1; showCams = false">
            昼长曲线
          </button>
          <button type="button" :class="['pill-btn', { active: showCams }]" :aria-pressed="showCams" @click="panel=1; showCams = true">
            双凸轮
          </button>
        </div>
      </div>

      <AstroDiagram v-model="panel" :labels="['昼夜盘', '分析图']"
        :frames="['7 0 330 358', '348 8 325 342', '0 0 680 358']" v-slot="{ viewBox }">
        <svg :viewBox="viewBox" class="astro-svg" role="img" aria-label="日出日落昼夜弧线表盘与定制纬度双凸轮原理图">
          <defs>
            <radialGradient id="ssBg" cx="42%" cy="38%" r="72%">
              <stop offset="0%" stop-color="#172c59" />
              <stop offset="100%" stop-color="#071022" />
            </radialGradient>
            <linearGradient id="ssDayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde68a" />
              <stop offset="50%" stop-color="#38bdf8" />
              <stop offset="100%" stop-color="#fb923c" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="680" height="358" rx="12" fill="url(#ssBg)" />

          <!-- 左侧：24 小时可伸缩昼夜弧线表盘（仿 Krayon Anywhere） -->
          <text :x="dialCenter.x" y="28" text-anchor="middle" font-size="11.5" fill="#93c5fd" font-weight="600">
            24 小时昼夜弧线盘（{{ activeCityName }} · {{ dayToMonthDate(yearDay) }}）
          </text>

          <!-- 外壳与深蓝黑夜底环 -->
          <circle :cx="dialCenter.x" :cy="dialCenter.y" r="126" fill="#091326" stroke="#c89d54" stroke-width="2.4" />
          <circle :cx="dialCenter.x" :cy="dialCenter.y" r="112" fill="#0b1d45" stroke="#334155" stroke-width="1" />

          <!-- 可动态伸缩的白昼光弧 -->
          <path v-if="dayArcPath" :d="dayArcPath" fill="url(#ssDayGrad)" fill-opacity="0.82" />

          <!-- 内表盘盖片 -->
          <circle :cx="dialCenter.x" :cy="dialCenter.y" r="72" fill="#0d1b38" stroke="#60a5fa" stroke-opacity="0.45" stroke-width="1.2" />

          <!-- 24 小时刻度 -->
          <g v-for="(t, idx) in hourTicks" :key="idx">
            <line
              :x1="t.x1"
              :y1="t.y1"
              :x2="t.x2"
              :y2="t.y2"
              :stroke="t.major ? '#f8fafc' : '#94a3b8'"
              :stroke-width="t.major ? 1.8 : 1"
            />
          </g>

          <!-- 四个基准时间点 -->
          <g font-size="9.8" font-weight="700" text-anchor="middle">
            <text :x="dialCenter.x" :y="dialCenter.y - 116" fill="#fde68a">12 正午</text>
            <text :x="dialCenter.x + 120" :y="dialCenter.y + 3" fill="#fb923c" text-anchor="end">18</text>
            <text :x="dialCenter.x" :y="dialCenter.y + 123" fill="#93c5fd">24 午夜</text>
            <text :x="dialCenter.x - 120" :y="dialCenter.y + 3" fill="#fde68a" text-anchor="start">06</text>
          </g>

          <!-- 日出与日落交界指针标记 -->
          <g v-if="sunNow.polar === 'normal'">
            <line :x1="dialCenter.x" :y1="dialCenter.y" :x2="sunriseOuter.x" :y2="sunriseOuter.y" stroke="#fde047" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.65" />
            <circle :cx="sunrisePt.x" :cy="sunrisePt.y" r="5.5" fill="#fde047" stroke="#0f172a" stroke-width="1.4" />
            <line :x1="dialCenter.x" :y1="dialCenter.y" :x2="sunsetOuter.x" :y2="sunsetOuter.y" stroke="#fb923c" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.65" />
            <circle :cx="sunsetPt.x" :cy="sunsetPt.y" r="5.5" fill="#fb923c" stroke="#0f172a" stroke-width="1.4" />
          </g>

          <!-- 内盘数字总结 -->
          <text :x="dialCenter.x" :y="dialCenter.y - 24" text-anchor="middle" font-size="10.5" fill="#93c5fd">
            太阳赤纬 {{ sunNow.declDeg >= 0 ? '+' : '' }}{{ sunNow.declDeg.toFixed(1) }}°
          </text>
          <text :x="dialCenter.x" :y="dialCenter.y + 2" text-anchor="middle" font-size="17" font-weight="700" fill="#fde68a">
            昼 {{ formatDuration(sunNow.dayLen) }}
          </text>
          <text :x="dialCenter.x" :y="dialCenter.y + 24" text-anchor="middle" font-size="11.5" fill="#cbd5e1">
            夜 {{ formatDuration(sunNow.nightLen) }}
          </text>
          <text :x="dialCenter.x" :y="dialCenter.y + 44" text-anchor="middle" font-size="10" fill="#94a3b8">
            {{ sunNow.polar === 'day' ? '极昼（太阳不落）' : sunNow.polar === 'night' ? '极夜（太阳不升）' : `日出 ${formatHourMin(sunNow.sunrise)} · 日落 ${formatHourMin(sunNow.sunset)}` }}
          </text>

          <text :x="dialCenter.x" y="336" text-anchor="middle" font-size="10.5" fill="#94a3b8">
            亮弧为白昼，深蓝为黑夜 · 黄点日出，橙点日落
          </text>

          <!-- 右侧区域 -->
          <g>
            <rect x="342" y="20" width="322" height="318" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />

            <!-- 视图 A：全年昼长曲线 + 日内瓦基准对比 -->
            <g v-if="!showCams">
              <text x="358" y="42" font-size="12" fill="#93c5fd" font-weight="600">
                全年白昼时长曲线（实线={{ activeCityName }} · 虚线=日内瓦）
              </text>

              <!-- 12 小时昼夜平分线 -->
              <line
                :x1="chartBox.x"
                :y1="cyHour(12)"
                :x2="chartBox.x + chartBox.w"
                :y2="cyHour(12)"
                stroke="#34d399"
                stroke-opacity="0.5"
                stroke-dasharray="4 3"
              />
              <text :x="chartBox.x - 5" :y="cyHour(24) + 8" text-anchor="end" font-size="9.5" fill="#94a3b8">24h</text>
              <text :x="chartBox.x - 5" :y="cyHour(12) + 3" text-anchor="end" font-size="9.5" fill="#34d399">12h</text>
              <text :x="chartBox.x - 5" :y="cyHour(0) - 2" text-anchor="end" font-size="9.5" fill="#94a3b8">0h</text>

              <!-- 日内瓦参考曲线 -->
              <path :d="genevaCurvePath" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.7" />
              <!-- 当前城市曲线 -->
              <path :d="daylightCurvePath" fill="none" stroke="#38bdf8" stroke-width="2.5" />

              <!-- 当前日期游标 -->
              <line
                :x1="cxDay(yearDay)"
                :y1="chartBox.y"
                :x2="cxDay(yearDay)"
                :y2="chartBox.y + chartBox.h"
                stroke="#fde68a"
                stroke-opacity="0.45"
                stroke-width="1.2"
              />
              <circle :cx="cxDay(yearDay)" :cy="cyHour(sunNow.dayLen)" r="5" fill="#fde68a" stroke="#0f172a" stroke-width="1.4" />

              <!-- X 轴季节 -->
              <g font-size="9.5" fill="#94a3b8" text-anchor="middle">
                <text :x="cxDay(79)" y="224">春分</text>
                <text :x="cxDay(172)" y="224">夏至</text>
                <text :x="cxDay(265)" y="224">秋分</text>
                <text :x="cxDay(355)" y="224">冬至</text>
              </g>

              <!-- 跨纬度流转警示框 -->
              <rect x="356" y="238" width="294" height="86" rx="8" fill="#09142b" stroke="#334155" stroke-width="1" />
              <text x="368" y="258" font-size="11" fill="#fde68a" font-weight="600">
                与日内瓦定制表对照（模拟）
              </text>
              <text v-if="Math.abs(latitude - GENEVA_LAT) < 0.05" x="368" y="280" font-size="11.5" fill="#34d399">
                当前纬度与日内瓦一致。
              </text>
              <template v-else>
                <text x="368" y="280" font-size="11.5" fill="#f87171" font-weight="600">
                  当日昼长偏差：{{ genevaMismatch.diffDayMin >= 0 ? '偏长' : '偏短' }} {{ Math.abs(genevaMismatch.diffDayMin) }} 分钟
                </text>
                <text x="368" y="302" font-size="11" fill="#cbd5e1">
                  日出时刻相差约 {{ Math.abs(genevaMismatch.diffSunriseMin) }} 分钟
                </text>
              </template>
            </g>

            <!-- 视图 B：透视定制纬度双凸轮（轮廓随纬度动态变形） -->
            <g v-else>
              <text x="358" y="42" font-size="12" fill="#93c5fd" font-weight="600">
                机芯内部：定制纬度日出 / 日落双凸轮（1 年转 1 圈）
              </text>

              <!-- 左凸轮：日出凸轮 -->
              <g :transform="`translate(432, 152) rotate(${camAngleDeg})`">
                <circle cx="0" cy="0" r="54" fill="none" stroke="#1e3a8a" stroke-dasharray="3 3" />
                <path :d="sunriseCamPath" fill="#f59e0b" fill-opacity="0.32" stroke="#fde047" stroke-width="2" />
                <circle cx="0" cy="0" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2" />
              </g>
              <line x1="432" y1="84" x2="432" :y2="sunriseProbeY" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="3 2" />
              <circle cx="432" :cy="sunriseProbeY" r="4.2" fill="#ef4444" stroke="#fecaca" stroke-width="1" />
              <text x="432" y="226" text-anchor="middle" font-size="11.5" fill="#fde68a" font-weight="600">日出凸轮</text>

              <!-- 右凸轮：日落凸轮 -->
              <g :transform="`translate(574, 152) rotate(${camAngleDeg})`">
                <circle cx="0" cy="0" r="54" fill="none" stroke="#1e3a8a" stroke-dasharray="3 3" />
                <path :d="sunsetCamPath" fill="#fb923c" fill-opacity="0.32" stroke="#fb923c" stroke-width="2" />
                <circle cx="0" cy="0" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2" />
              </g>
              <line x1="574" y1="84" x2="574" :y2="sunsetProbeY" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="3 2" />
              <circle cx="574" :cy="sunsetProbeY" r="4.2" fill="#ef4444" stroke="#fecaca" stroke-width="1" />
              <text x="574" y="226" text-anchor="middle" font-size="11.5" fill="#fb923c" font-weight="600">日落凸轮</text>

              <rect x="356" y="244" width="294" height="80" rx="8" fill="#09142b" stroke="#334155" stroke-width="1" />
              <text x="368" y="266" font-size="11.2" fill="#e2e8f0">
                拖动下方纬度滑块，观察凸轮轮廓形状的剧烈变化：
              </text>
              <text x="368" y="288" font-size="10.8" fill="#93c5fd">
                • 赤道（0°）≈ 近乎正圆（全年昼夜均约 12 小时）
              </text>
              <text x="368" y="308" font-size="10.8" fill="#fde68a">
                • 高纬度地区，夏冬两季昼长差异更明显
              </text>
            </g>
          </g>
        </svg>
      </AstroDiagram>

      <div class="lab-result">
        <strong>{{ activeCityName }}（{{ latitude >= 0 ? `${latitude.toFixed(1)}°N` : `${Math.abs(latitude).toFixed(1)}°S` }}）</strong> · {{ dayToMonthDate(yearDay) }}
        <div>
          {{ sunNow.polar === 'day' ? '极昼 24 小时白昼' : sunNow.polar === 'night' ? '极夜 0 小时白昼' : `日出 ${formatHourMin(sunNow.sunrise)} · 日落 ${formatHourMin(sunNow.sunset)} · 昼长 ${formatDuration(sunNow.dayLen)}` }}
        </div>
      </div>

      <small>按当地平太阳时估算，未换算时区和夏令时。季节名称以北半球为准。</small>
      <div class="astro-controls">
        <div class="city-row" role="group" aria-label="代表城市快捷切换">
          <button
            v-for="c in CITIES"
            :key="c.name"
            type="button"
            class="preset-chip"
            :aria-pressed="Math.abs(latitude - c.lat) < 0.05"
            @click="latitude = c.lat"
          >
            {{ c.name }}
          </button>
        </div>

        <div class="dual-sliders">
          <label class="slider-row">
            <span class="slider-label">
              地理纬度：{{ latitude >= 0 ? `北纬 ${latitude.toFixed(1)}°` : `南纬 ${Math.abs(latitude).toFixed(1)}°` }}
            </span>
            <input v-model.number="latitude" type="range" min="-64.1" max="64.1" step="0.1" />
          </label>
          <label class="slider-row">
            <span class="slider-label">
              日期进度：{{ dayToMonthDate(yearDay) }}（第 {{ Math.min(365, Math.round(yearDay)) }} 天）
            </span>
            <input v-model.number="yearDay" type="range" min="1" max="365" step="1" @input="playing = false" />
          </label>
        </div>

        <div class="playback-row">
          <button type="button" class="ctrl-btn primary" @click="togglePlay">
            {{ playing ? '暂停演示' : '播放全年' }}
          </button>
          <button
            v-for="s in SEASON_PRESETS"
            :key="s.label"
            type="button"
            class="ctrl-btn"
            :aria-pressed="Math.min(365, Math.round(yearDay)) === s.day"
            @click="playing = false; yearDay = s.day"
          >
            {{ s.label }}
          </button>
        </div>
      </div>
    </div>
  </FunctionLab>
</template>

<style scoped>
.city-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
  gap: 6px;
}
.dual-sliders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px,100%), 1fr));
  gap: 10px 16px;
}
.slider-row {
  display: grid;
  gap: 3px;
}
.slider-label {
  font-size: var(--lab-size);
  color: var(--lab-muted);
}
</style>
