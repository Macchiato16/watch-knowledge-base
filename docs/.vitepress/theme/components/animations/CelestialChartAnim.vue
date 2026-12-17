<script setup lang="ts">
import FunctionLab from './functions/FunctionLab.vue'
import AstroDiagram from './functions/AstroDiagram.vue'

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// 天文常数
const SIDEREAL_RATIO = 86400 / 86164.0905 // 1 平太阳小时 = 1.002737909 恒星小时
const LUNAR_DAY_HOURS = 24.8412 // 太阴日（约 24 小时 50 分 28 秒）
const SYNODIC_MONTH_DAYS = 29.530588

// 起始状态：第 0 天 平太阳时 22:00:00，起始恒星时 05:15:00（天狼星刚在东南方升起，1.5 小时后中天）
const BASE_SOLAR_HOURS = 22.0
const BASE_LST_HOURS = 5.25
const BASE_LUNAR_DAY = 11.4

const panel = ref(0)
const rootEl = ref<HTMLElement | null>(null)
const isVisible = ref(true)
const prefersReducedMotion = ref(false)

const elapsedSolarHours = ref(0)
const playing = ref(false)
let rafId: number | null = null
let lastTs = 0

// 三层独立蓝宝石透视透明度（0 ~ 100）
const skyOpacity = ref(100) // 恒星穹顶盘
const moonLayerOpacity = ref(92) // 月行与月相盘
const horizonOpacity = ref(95) // 表镜椭圆地平线层
const explodedMode = ref(false)

function toggleXrayLayers() {
  panel.value=0
  explodedMode.value = !explodedMode.value
  if (explodedMode.value) {
    skyOpacity.value = 65
    moonLayerOpacity.value = 100
    horizonOpacity.value = 75
  } else {
    skyOpacity.value = 100
    moonLayerOpacity.value = 92
    horizonOpacity.value = 95
  }
}

// 时间读数计算
const elapsedDays = computed(() => Math.floor(elapsedSolarHours.value / 24))

const solarClockHours = computed(() => {
  const h = (BASE_SOLAR_HOURS + elapsedSolarHours.value) % 24
  return h < 0 ? h + 24 : h
})

const siderealClockHours = computed(() => {
  const h = (BASE_LST_HOURS + elapsedSolarHours.value * SIDEREAL_RATIO) % 24
  return h < 0 ? h + 24 : h
})

// 累计恒星时超前平太阳时的总分钟数
const siderealLeadMinutes = computed(() => {
  return elapsedSolarHours.value * (SIDEREAL_RATIO - 1) * 60
})

function formatHMS(hours: number): string {
  const totalSec = Math.round((((hours % 24) + 24) % 24) * 3600) % 86400
  const hh = Math.floor(totalSec / 3600)
  const mm = Math.floor((totalSec % 3600) / 60)
  const ss = totalSec % 60
  return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`
}

function formatLead(mins: number): string {
  const totalSec = Math.round(Math.abs(mins) * 60)
  const sign = mins >= 0 ? '+' : '-'
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  if (h > 0) return `${sign}${h}时${m.toString().padStart(2, '0')}分`
  return `${sign}${m}分${s.toString().padStart(2, '0')}秒`
}

// ==================== 极坐标星图投影（以北极星为中心，仿百达翡丽 6102） ====================
// S 在 12 点（-90°），E 在 3 点（0°），N 在 6 点（+90°），W 在 9 点（180°）
const chartCenter = { x: 178, y: 185 }
const DEG_SCALE = 118 / 125 // Dec +90° -> r=0, Dec -35° -> r=118

function projectStar(raHours: number, decDeg: number) {
  const r = Math.max(0, (90 - decDeg) * DEG_SCALE)
  const theta = ((raHours * 15 - 90) * Math.PI) / 180
  return {
    x: chartCenter.x + r * Math.cos(theta),
    y: chartCenter.y + r * Math.sin(theta)
  }
}

// 真实北半球亮星与星座（RA 小时, Dec 度）
interface StarDef {
  id: string
  ra: number
  dec: number
  r: number
  label?: string
  gold?: boolean
}

const majorStars: StarDef[] = [
  { id: 'polaris', ra: 2.53, dec: 89.26, r: 2.5, label: '北极星' },
  { id: 'sirius', ra: 6.75, dec: -16.72, r: 3.8, label: '天狼星', gold: true },
  { id: 'vega', ra: 18.62, dec: 38.78, r: 2.7, label: '织女星' },
  { id: 'capella', ra: 5.28, dec: 46.0, r: 2.3 },
  { id: 'arcturus', ra: 14.26, dec: 19.18, r: 2.4 },
  { id: 'aldebaran', ra: 4.6, dec: 16.5, r: 2.1 },
  { id: 'altair', ra: 19.85, dec: 8.87, r: 2.2 },
  { id: 'deneb', ra: 20.69, dec: 45.28, r: 2.3 }
]

const constellations: { name: string; lines: [number, number][][] }[] = [
  {
    name: '北斗七星',
    lines: [
      [
        [11.06, 61.75],
        [11.03, 56.38],
        [11.9, 53.69],
        [12.26, 57.03],
        [12.9, 55.96],
        [13.4, 54.93],
        [13.79, 49.31]
      ]
    ]
  },
  {
    name: '仙后座',
    lines: [
      [
        [0.15, 59.15],
        [0.67, 56.54],
        [0.95, 60.72],
        [1.43, 60.24],
        [1.91, 63.67]
      ]
    ]
  },
  {
    name: '猎户座',
    lines: [
      [
        [5.92, 7.41],
        [5.42, 6.35],
        [5.53, -0.3],
        [5.6, -1.2],
        [5.68, -1.94],
        [5.92, 7.41]
      ],
      [
        [5.53, -0.3],
        [5.24, -8.2],
        [5.79, -9.67],
        [5.68, -1.94]
      ]
    ]
  },
  {
    name: '天鹅座',
    lines: [
      [
        [20.69, 45.28],
        [20.37, 40.26],
        [19.51, 27.96]
      ],
      [
        [19.75, 45.13],
        [20.37, 40.26],
        [20.77, 33.97]
      ]
    ]
  }
]

// 背景装饰星点（确定性生成，保证 SSR 与客户端完全一致）
const fieldStars = computed(() => {
  const list: { x: number; y: number; r: number; o: number }[] = []
  for (let i = 0; i < 64; i++) {
    const ra = ((i * 7.31) % 24)
    const dec = 82 - ((i * 19.7) % 108)
    const p = projectStar(ra, dec)
    list.push({
      x: p.x,
      y: p.y,
      r: 0.7 + (i % 3) * 0.35,
      o: 0.35 + (i % 4) * 0.14
    })
  }
  return list
})

// 银河星带平滑路径（沿北半球实测银道面近似采样：从仙后座/天鹅座穿过天鹰/御夫/麒麟方向）
const milkyWayPath = computed(() => {
  const galacticPts: [number, number][] = [
    [18.8, -18],
    [19.3, 4],
    [20.0, 26],
    [20.8, 44],
    [22.2, 56],
    [0.5, 61],
    [2.6, 58],
    [4.4, 46],
    [5.6, 26],
    [6.5, 4],
    [7.2, -16]
  ]
  return galacticPts
    .map(([ra, dec], idx) => {
      const p = projectStar(ra, dec)
      return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    })
    .join(' ')
})

const constellationPaths = computed(() => {
  return constellations.map((c) => {
    const paths = c.lines.map((chain) =>
      chain
        .map(([ra, dec], idx) => {
          const p = projectStar(ra, dec)
          return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
        })
        .join(' ')
    )
    const dots = c.lines.flat().map(([ra, dec]) => projectStar(ra, dec))
    return { name: c.name, paths, dots }
  })
})

const projectedMajorStars = computed(() =>
  majorStars.map((s) => ({
    ...s,
    ...projectStar(s.ra, s.dec)
  }))
)

// 恒星穹顶盘逆时针旋转角（1 恒星日逆时针转 360°）
const skyRotationDeg = computed(() => -siderealClockHours.value * 15)

// 天狼星（RA 6.75h, Dec -16.72°）实时方位判断
const siriusStatus = computed(() => {
  let ha = (siderealClockHours.value - 6.75) % 24
  if (ha > 12) ha -= 24
  if (ha < -12) ha += 24
  if (Math.abs(ha) < 1 / 60) return { text: '★ 正在 12 点子午线中天！', transit: true, visible: true }
  if (ha < 0 && ha > -4.6) return { text: `东南方（距中天 ${Math.abs(ha).toFixed(1)} 小时）`, transit: false, visible: true }
  if (ha > 0 && ha < 4.6) return { text: `西南方（已过中天 ${ha.toFixed(1)} 小时）`, transit: false, visible: true }
  return { text: '目前位于日内瓦地平线以下', transit: false, visible: false }
})

// 月行轨迹盘（中/底层）：按太阴日 24.8412 小时逆时针转 360°，同时更新月相盈亏
const moonOrbitDeg = computed(() => {
  const lunarHour = (BASE_LST_HOURS - 2.2 + (elapsedSolarHours.value / LUNAR_DAY_HOURS) * 24) % 24
  return -lunarHour * 15
})

const currentLunarDay = computed(() => {
  const d = (BASE_LUNAR_DAY + elapsedSolarHours.value / 24) % SYNODIC_MONTH_DAYS
  return d < 0 ? d + SYNODIC_MONTH_DAYS : d
})

// 圆形月相视窗中的阴影偏移（模拟中层月相遮罩盘）
const moonShadowOffsetX = computed(() => {
  const ratio = currentLunarDay.value / SYNODIC_MONTH_DAYS // 0=新月, 0.5=满月
  // 新月时阴影盖满圆心 (offset 0)，满月时阴影移出视窗 (offset ±30)
  if (ratio <= 0.5) {
    return -(ratio / 0.5) * 32
  }
  return ((1 - ratio) / 0.5) * 32
})

const moonPhaseLabel = computed(() => {
  const d = currentLunarDay.value
  if (d < 1.3 || d >= 28.2) return '新月'
  if (d < 6.4) return '蛾眉月'
  if (d < 8.4) return '上弦月'
  if (d < 13.5) return '盈凸月'
  if (d < 16.0) return '满月'
  if (d < 21.1) return '亏凸月'
  if (d < 23.1) return '下弦月'
  return '残月'
})

// 地平线椭圆外暗色遮罩（evenodd：外圆 - 内部地平线椭圆，突出日内瓦可见夜空）
const horizonOuterMask =
  'M 178 185 m -122 0 a 122 122 0 1 0 244 0 a 122 122 0 1 0 -244 0 ' +
  'M 178 149 m -94 0 a 94 80 0 1 0 188 0 a 94 80 0 1 0 -188 0 Z'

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
  const hoursPerSec = prefersReducedMotion.value ? 1.2 : 3.2
  elapsedSolarHours.value += dt * hoursPerSec
  rafId = requestAnimationFrame(step)
}

function advanceHours(h: number) {
  playing.value = false
  elapsedSolarHours.value += h
}

function jumpToSiriusTransit() {
  panel.value=0
  playing.value = false
  if (Math.abs(siderealClockHours.value - 6.75) < 1e-8) return
  // 令当前 LST 精准对准 6.75h（天狼星赤经）
  const deltaLst = ((6.75 - siderealClockHours.value) % 24 + 24) % 24
  elapsedSolarHours.value += deltaLst / SIDEREAL_RATIO
}

function resetChart() {
  playing.value = false
  elapsedSolarHours.value = 0
  panel.value = 0
  explodedMode.value = false
  skyOpacity.value = 100
  moonLayerOpacity.value = 92
  horizonOpacity.value = 95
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
  <FunctionLab lesson="astronomical-celestial">
    <div ref="rootEl" class="astro-card astro-celestialchart">
      <div class="astro-toolbar">
        <button type="button" :class="['pill-btn', { active: explodedMode }]" :aria-pressed="explodedMode" @click="toggleXrayLayers">
          {{ explodedMode ? '退出透视' : '分层透视' }}
        </button>
        <button type="button" class="pill-btn" @click="jumpToSiriusTransit">
          天狼星中天
        </button>
        <button type="button" class="pill-btn" @click="resetChart">
          重置星图
        </button>
      </div>

      <AstroDiagram v-model="panel" :labels="['星图', '双钟']"
        :frames="['3 0 350 370', '350 6 326 358', '0 0 680 370']" v-slot="{ viewBox }">
        <svg :viewBox="viewBox" class="astro-svg" role="img" aria-label="多层透明蓝宝石旋转苍穹星图与平太阳时恒星时双钟对照">
          <defs>
            <radialGradient id="ccBg" cx="40%" cy="42%" r="72%">
              <stop offset="0%" stop-color="#142957" />
              <stop offset="100%" stop-color="#060d1f" />
            </radialGradient>
            <radialGradient id="ccDialSky" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stop-color="#0f2352" />
              <stop offset="100%" stop-color="#050c1e" />
            </radialGradient>
            <radialGradient id="ccMoonLit" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fef3c7" />
              <stop offset="65%" stop-color="#eab308" />
              <stop offset="100%" stop-color="#b45309" />
            </radialGradient>
            <clipPath id="ccChartClip">
              <circle :cx="chartCenter.x" :cy="chartCenter.y" r="122" />
            </clipPath>
            <clipPath id="ccMoonHoleClip">
              <circle :cx="chartCenter.x" :cy="chartCenter.y - 68" r="13" />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="680" height="370" rx="12" fill="url(#ccBg)" />

          <!-- 左侧：百达翡丽 6102 式多层旋转苍穹星图 -->
          <text :x="chartCenter.x" y="26" text-anchor="middle" font-size="11.5" fill="#93c5fd" font-weight="600">
            北半球苍穹星图（三层蓝宝石圆盘叠加 · 逆时针运转）
          </text>

          <!-- 表壳外圈与方位刻度 -->
          <circle :cx="chartCenter.x" :cy="chartCenter.y" r="136" fill="#091326" stroke="#c89d54" stroke-width="2.5" />
          <circle :cx="chartCenter.x" :cy="chartCenter.y" r="123" fill="url(#ccDialSky)" stroke="#60a5fa" stroke-opacity="0.38" stroke-width="1" />

          <!-- S / E / N / W 方位标志（与实表 6102R 一致） -->
          <g font-size="11.5" font-weight="700" fill="#fde68a" text-anchor="middle">
            <text :x="chartCenter.x" :y="chartCenter.y - 125">S 南</text>
            <text :x="chartCenter.x + 129" :y="chartCenter.y + 4">E</text>
            <text :x="chartCenter.x" :y="chartCenter.y + 134">N 北</text>
            <text :x="chartCenter.x - 129" :y="chartCenter.y + 4">W</text>
          </g>

          <!-- 表盘内部三层蓝宝石叠加区域 -->
          <g clip-path="url(#ccChartClip)">
            <!-- LAYER 2（底层与中层）：月行轨迹与月相蓝宝石盘（按太阴日逆时针转） -->
            <g :opacity="moonLayerOpacity / 100" :transform="`rotate(${moonOrbitDeg} ${chartCenter.x} ${chartCenter.y})`">
              <circle
                :cx="chartCenter.x"
                :cy="chartCenter.y"
                r="68"
                fill="none"
                stroke="#fbbf24"
                stroke-opacity="0.32"
                stroke-dasharray="3 4"
                stroke-width="1.1"
              />
              <!-- 外缘月行角位置三角游标 -->
              <polygon
                :points="`${chartCenter.x},${chartCenter.y - 118} ${chartCenter.x - 4.5},${chartCenter.y - 109} ${chartCenter.x + 4.5},${chartCenter.y - 109}`"
                fill="#fde68a"
              />
              <!-- 圆形月相视窗 -->
              <circle :cx="chartCenter.x" :cy="chartCenter.y - 68" r="14" fill="#060d1f" stroke="#f5c565" stroke-width="1.3" />
              <g clip-path="url(#ccMoonHoleClip)">
                <circle :cx="chartCenter.x" :cy="chartCenter.y - 68" r="13" fill="url(#ccMoonLit)" />
                <circle :cx="chartCenter.x + moonShadowOffsetX" :cy="chartCenter.y - 68" r="13.2" fill="#08132a" />
              </g>
            </g>

            <!-- LAYER 1（顶层蓝宝石盘）：北半球恒星穹顶与银河星带（按恒星日 23h56m04s 逆时针转） -->
            <g :opacity="skyOpacity / 100" :transform="`rotate(${skyRotationDeg} ${chartCenter.x} ${chartCenter.y})`">
              <!-- 赤道参考虚线 -->
              <circle :cx="chartCenter.x" :cy="chartCenter.y" :r="90 * DEG_SCALE" fill="none" stroke="#3b82f6" stroke-opacity="0.22" stroke-dasharray="2 3" />

              <!-- 银河星带（宽柔光带） -->
              <path :d="milkyWayPath" fill="none" stroke="#93c5fd" stroke-opacity="0.16" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
              <path :d="milkyWayPath" fill="none" stroke="#dbeafe" stroke-opacity="0.14" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />

              <!-- 背景星点 -->
              <g fill="#e2e8f0">
                <circle v-for="(s, idx) in fieldStars" :key="idx" :cx="s.x" :cy="s.y" :r="s.r" :opacity="s.o" />
              </g>

              <!-- 主要星座连线 -->
              <g v-for="c in constellationPaths" :key="c.name">
                <path
                  v-for="(p, idx) in c.paths"
                  :key="idx"
                  :d="p"
                  fill="none"
                  stroke="#7dd3fc"
                  stroke-opacity="0.58"
                  stroke-width="1"
                />
                <circle v-for="(d, idx) in c.dots" :key="`d-${idx}`" :cx="d.x" :cy="d.y" r="1.7" fill="#f8fafc" />
              </g>

              <!-- 亮星与天狼星标注 -->
              <g v-for="star in projectedMajorStars" :key="star.id">
                <circle
                  v-if="star.gold"
                  :cx="star.x"
                  :cy="star.y"
                  r="8"
                  fill="#fbbf24"
                  fill-opacity="0.24"
                />
                <circle
                  :cx="star.x"
                  :cy="star.y"
                  :r="star.r"
                  :fill="star.gold ? '#fde047' : '#ffffff'"
                />
                <text
                  v-if="star.label"
                  :transform="`rotate(${-skyRotationDeg} ${star.x} ${star.y})`"
                  :x="star.x + (star.gold && Math.sin((star.ra*15+skyRotationDeg)*Math.PI/180)>0 ? -8 : 8)"
                  :text-anchor="star.gold && Math.sin((star.ra*15+skyRotationDeg)*Math.PI/180)>0 ? 'end' : 'start'"
                  :y="star.y + 4"
                  stroke="#07142a" stroke-width="2.6" paint-order="stroke"
                  font-size="11.5"
                  :fill="star.gold ? '#fde047' : '#bae6fd'"
                  :font-weight="star.gold ? '700' : '500'"
                >
                  {{ star.label }}
                </text>
              </g>
            </g>

            <!-- LAYER 3（表镜内侧固定印刷层）：日内瓦 46°N 椭圆地平线视窗与子午线 -->
            <g :opacity="horizonOpacity / 100">
              <!-- 地平线以外的半透明暗区，突出当前肉眼可见星空 -->
              <path :d="horizonOuterMask" fill="#030712" fill-opacity="0.54" fill-rule="evenodd" />

              <!-- 12点-6点子午线（天狼星中天时点亮） -->
              <line
                :x1="chartCenter.x"
                :y1="chartCenter.y - 116"
                :x2="chartCenter.x"
                :y2="chartCenter.y + 44"
                :stroke="siriusStatus.transit ? '#fde047' : '#60a5fa'"
                :stroke-opacity="siriusStatus.transit ? 0.9 : 0.32"
                :stroke-width="siriusStatus.transit ? 1.6 : 1"
                stroke-dasharray="3 3"
              />

              <!-- 椭圆地平线框 -->
              <ellipse
                :cx="chartCenter.x"
                :cy="chartCenter.y - 36"
                rx="94"
                ry="80"
                fill="none"
                stroke="#f8fafc"
                stroke-opacity="0.88"
                stroke-width="1.6"
              />
            </g>

            <!-- 中心镂空平太阳时/分针示意（极轻描边，不遮挡星图） -->
            <circle :cx="chartCenter.x" :cy="chartCenter.y" r="3.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1" />
          </g>

          <!-- 2 点位与 4 点位双表冠示意 -->
          <g fill="#c89d54" stroke="#fef3c7" stroke-width="0.9">
            <rect :x="chartCenter.x + 114" :y="chartCenter.y - 76" width="13" height="16" rx="2.5" :transform="`rotate(-30 ${chartCenter.x + 120} ${chartCenter.y - 68})`" />
            <rect :x="chartCenter.x + 114" :y="chartCenter.y + 60" width="13" height="16" rx="2.5" :transform="`rotate(30 ${chartCenter.x + 120} ${chartCenter.y + 68})`" />
          </g>
          <text :x="chartCenter.x + 122" :y="chartCenter.y - 84" text-anchor="middle" font-size="9.5" fill="#fde68a">2点冠·调时</text>
          <text :x="chartCenter.x + 122" :y="chartCenter.y + 92" text-anchor="middle" font-size="9.5" fill="#93c5fd">4点冠·星图</text>

          <text :x="chartCenter.x" y="349" text-anchor="middle" font-size="10.5" fill="#94a3b8">
            白色椭圆示意日内瓦上空的地平线范围
          </text>

          <!-- 右侧面板：平太阳时 vs 恒星时双钟对比 + 实时天象监控 -->
          <g transform="translate(362, 22)">
            <!-- 双钟对照卡片 -->
            <rect x="0" y="0" width="302" height="168" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />
            <text x="16" y="24" font-size="12" fill="#93c5fd" font-weight="600">
              两套时间体系实时对照（经过 {{ elapsedDays }} 天）
            </text>

            <!-- 左钟：平太阳时 -->
            <rect x="14" y="38" width="132" height="72" rx="8" fill="#09142b" stroke="#334155" stroke-width="1" />
            <text x="24" y="57" font-size="10.5" fill="#94a3b8">平太阳时（普通表）</text>
            <text x="24" y="84" font-size="18.5" font-weight="700" fill="#f8fafc">{{ formatHMS(solarClockHours) }}</text>
            <text x="24" y="101" font-size="9.5" fill="#64748b">24h 00m 00s / 圈</text>

            <!-- 右钟：恒星时 -->
            <rect x="156" y="38" width="132" height="72" rx="8" fill="#09142b" stroke="#3b82f6" stroke-width="1" />
            <text x="166" y="57" font-size="10.5" fill="#93c5fd">恒星时（星空盘）</text>
            <text x="166" y="84" font-size="18.5" font-weight="700" fill="#fde047">{{ formatHMS(siderealClockHours) }}</text>
            <text x="166" y="101" font-size="9.5" fill="#60a5fa">23h 56m 04s / 圈</text>

            <text x="16" y="134" font-size="11.5" fill="#cbd5e1">
              恒星时累计超前：
              <tspan fill="#34d399" font-weight="700">{{ formatLead(siderealLeadMinutes) }}</tspan>
            </text>
            <text x="16" y="154" font-size="10.5" fill="#94a3b8">
              点「+1 天」，对照两种时钟的读数。
            </text>

            <!-- 天狼星与月行状态卡片 -->
            <rect x="0" y="180" width="302" height="148" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />
            <text x="16" y="204" font-size="12" fill="#93c5fd" font-weight="600">
              星体位置示意
            </text>

            <text x="16" y="229" font-size="11.5" fill="#cbd5e1">天狼星（Sirius）状态：</text>
            <text
              x="16"
              y="251"
              font-size="13"
              font-weight="700"
              :fill="siriusStatus.transit ? '#fde047' : siriusStatus.visible ? '#34d399' : '#94a3b8'"
            >
              {{ siriusStatus.text }}
            </text>

            <line x1="16" y1="266" x2="286" y2="266" stroke="#1e3a8a" stroke-width="1" />

            <text x="16" y="288" font-size="11.5" fill="#cbd5e1">
              月行盘（太阴日 24h50m28s）：
              <tspan fill="#fde68a" font-weight="600">{{ moonPhaseLabel }}</tspan>
            </text>
            <text x="16" y="310" font-size="10.8" fill="#94a3b8">
              月龄 {{ currentLunarDay.toFixed(1) }} 天 · 月亮相对恒星逐日东移
            </text>
          </g>
        </svg>
      </AstroDiagram>

      <div class="lab-result">
        <strong>平太阳时 {{ formatHMS(solarClockHours) }}</strong> · <strong>恒星时 {{ formatHMS(siderealClockHours) }}</strong><div>累计经过 {{ elapsedDays }} 天 · 恒星时超前 {{ formatLead(siderealLeadMinutes) }}</div>
        <div>天狼星：{{ siriusStatus.text }} · 月相：{{ moonPhaseLabel }}</div>
      </div>

      <div class="astro-controls">
        <div class="playback-row">
          <button type="button" class="ctrl-btn primary" @click="togglePlay">
            {{ playing ? '暂停运转' : '播放星图' }}
          </button>
          <button type="button" class="ctrl-btn" @click="advanceHours(1)">+1 小时</button>
          <button type="button" class="ctrl-btn" @click="advanceHours(24)">+1 天</button>
          <button type="button" class="ctrl-btn" @click="advanceHours(24 * 30)">+30 天</button>
        </div>

        <div class="layer-sliders" role="group" aria-label="三层蓝宝石圆盘透明度控制">
          <label class="layer-control">
            <span>恒星穹顶盘（顶层）<strong>{{ skyOpacity }}%</strong></span>
            <input v-model.number="skyOpacity" type="range" min="0" max="100" step="1" @input="panel=0" />
          </label>
          <label class="layer-control">
            <span>月行与月相盘（中/底层）<strong>{{ moonLayerOpacity }}%</strong></span>
            <input v-model.number="moonLayerOpacity" type="range" min="0" max="100" step="1" @input="panel=0" />
          </label>
          <label class="layer-control">
            <span>地平线椭圆框（表镜层）<strong>{{ horizonOpacity }}%</strong></span>
            <input v-model.number="horizonOpacity" type="range" min="0" max="100" step="1" @input="panel=0" />
          </label>
        </div>
      </div>
    </div>
  </FunctionLab>
</template>

<style scoped>
.layer-sliders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(175px,100%), 1fr));
  gap: 8px 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--lab-tint);
}
.layer-control {
  display: grid;
  gap: 2px;
  font-size: var(--lab-size);
  color: var(--lab-muted);
}
.layer-control span {
  display: flex;
  justify-content: space-between;
  gap: 6px;
}
.layer-control strong {
  color: var(--lab-accent);
}
</style>
