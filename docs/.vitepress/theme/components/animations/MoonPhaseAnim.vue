<script setup lang="ts">
import FunctionLab from './functions/FunctionLab.vue'
import AstroDiagram from './functions/AstroDiagram.vue'

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type GearType = 59 | 135
type Hemisphere = 'north' | 'south'

const SYNODIC_MONTH = 29.530588

const panel = ref(0)
const rootEl = ref<HTMLElement | null>(null)
const isVisible = ref(true)
const prefersReducedMotion = ref(false)

const lunarDay = ref(14.77) // 默认停在满月附近
const gearType = ref<GearType>(135)
const hemisphere = ref<Hemisphere>('north')
const showXray = ref(false)
const playing = ref(false)
let rafId: number | null = null
let lastTs = 0

const moonPresets = [
  { label: '新月 0天', day: 0 },
  { label: '蛾眉 3.7天', day: 3.7 },
  { label: '上弦 7.4天', day: 7.38 },
  { label: '盈凸 11.1天', day: 11.1 },
  { label: '满月 14.8天', day: 14.77 },
  { label: '亏凸 18.5天', day: 18.45 },
  { label: '下弦 22.1天', day: 22.15 },
  { label: '残月 25.9天', day: 25.85 }
]

const normalizedLunarDay = computed(() => {
  const d = lunarDay.value % SYNODIC_MONTH
  return d < 0 ? d + SYNODIC_MONTH : d
})

const moonPhaseInfo = computed(() => {
  const d = normalizedLunarDay.value
  const ratio = d / SYNODIC_MONTH
  const illum = Math.round(((1 - Math.cos(2 * Math.PI * ratio)) / 2) * 100)
  const waxing = d >= 1.2 && d < SYNODIC_MONTH / 2
  const waning = d > SYNODIC_MONTH / 2 && d < 28.3
  let name = '新月（朔）'
  if (d < 1.2 || d >= 28.3) name = '新月（朔）'
  else if (d < 6.4) name = '蛾眉月'
  else if (d < 8.4) name = '上弦月'
  else if (d < 13.5) name = '盈凸月'
  else if (d < 16.0) name = '满月（望）'
  else if (d < 21.1) name = '亏凸月'
  else if (d < 23.1) name = '下弦月'
  else name = '残月'

  let litSideHint = '月面暗藏于拱桥下'
  if (d >= 13.5 && d < 16.0) {
    litSideHint = '满月前后，亮面接近完整'
  } else if (waxing) {
    litSideHint = hemisphere.value === 'north' ? '北半球渐盈：右侧先亮' : '南半球渐盈：左侧先亮'
  } else if (waning) {
    litSideHint = hemisphere.value === 'north' ? '北半球渐亏：左侧余亮' : '南半球渐亏：右侧余亮'
  }
  return { name, illum, ratio, litSideHint }
})

// 双月亮圆盘转角：每朔望月转 180°
// 北半球顺时针（左→顶→右），渐盈右亮、渐亏左亮；南半球逆时针（右→顶→左），渐盈左亮、渐亏右亮
const discAngleDeg = computed(() => {
  const progress = (normalizedLunarDay.value / SYNODIC_MONTH) * 180
  return hemisphere.value === 'north' ? progress - 90 : 90 - progress
})

const moonCenter = { x: 188, y: 205 }
const moonOrbitRadius = 56

const moonPositions = computed(() => {
  const rad1 = ((discAngleDeg.value - 90) * Math.PI) / 180
  const rad2 = rad1 + Math.PI
  return [
    {
      x: moonCenter.x + moonOrbitRadius * Math.cos(rad1),
      y: moonCenter.y + moonOrbitRadius * Math.sin(rad1)
    },
    {
      x: moonCenter.x + moonOrbitRadius * Math.cos(rad2),
      y: moonCenter.y + moonOrbitRadius * Math.sin(rad2)
    }
  ]
})

const gearTeethPath = computed(() => {
  const teeth = gearType.value
  const rOuter = 96
  const rInner = 91
  const cx = moonCenter.x
  const cy = moonCenter.y
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a1 = (i / teeth) * Math.PI * 2
    const a2 = ((i + 0.45) / teeth) * Math.PI * 2
    const x1 = cx + rInner * Math.cos(a1)
    const y1 = cy + rInner * Math.sin(a1)
    const x2 = cx + rOuter * Math.cos(a1 + 0.01)
    const y2 = cy + rOuter * Math.sin(a1 + 0.01)
    const x3 = cx + rOuter * Math.cos(a2)
    const y3 = cy + rOuter * Math.sin(a2)
    const x4 = cx + rInner * Math.cos(a2 + 0.01)
    const y4 = cy + rInner * Math.sin(a2 + 0.01)
    d += `${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x4.toFixed(1)} ${y4.toFixed(1)} `
  }
  return d + 'Z'
})

// 拱形扇窗遮罩（外圆 + 双拱桥遮罩内窗，evenodd 填充）
// The lower arches sit over the two moon centres at new moon.
// Use the same outline for the opening and its gold rim.
const aperture = 'M100 186 A90 90 0 0 1 276 186 A32 32 0 0 0 212 186 Q188 178 164 186 A32 32 0 0 0 100 186Z'
const dialMaskPath = 'M188 172 m-124 0 a124 124 0 1 0 248 0 a124 124 0 1 0 -248 0Z ' + aperture

// 右上月龄指针副盘（0–29.53 天，严格还原百达翡丽 5002P：底部 6 点为 0 天新月、顶部 12 点为 14.8 天满月，顺时针绕行）
const ageCenter = { x: 432, y: 112 }
const agePointerDeg = computed(() => 180 + (normalizedLunarDay.value / SYNODIC_MONTH) * 360)

const ageTicks = computed(() => {
  const ticks: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = []
  for (let i = 0; i < 30; i++) {
    const angle = ((i / SYNODIC_MONTH) * 360 + 90) * (Math.PI / 180)
    const major = i === 0 || i === 7 || i === 15 || i === 22
    const rIn = major ? 50 : 54
    const rOut = 60
    ticks.push({
      x1: ageCenter.x + rIn * Math.cos(angle),
      y1: ageCenter.y + rIn * Math.sin(angle),
      x2: ageCenter.x + rOut * Math.cos(angle),
      y2: ageCenter.y + rOut * Math.sin(angle),
      major
    })
  }
  return ticks
})

const gearStats = computed(() => {
  if (gearType.value === 59) {
    return {
      period: '29.5 天 / 周期',
      monthErr: '每周期快约 44 分 3 秒',
      oneDayErr: '约 2 年 7 个半月累积 1 天误差',
      tenYearDrift: '约 3.8 天'
    }
  }
  return {
    period: '29.53125 天 / 周期',
    monthErr: '每周期慢约 57 秒',
    oneDayErr: '约 122 年才累积 1 天误差',
    tenYearDrift: '仅约 0.08 天'
  }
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
  const speed = prefersReducedMotion.value ? 1.2 : 2.6
  lunarDay.value = (lunarDay.value + dt * speed) % SYNODIC_MONTH
  rafId = requestAnimationFrame(step)
}

function stepDay(delta: number) {
  playing.value = false
  lunarDay.value = (lunarDay.value + delta + SYNODIC_MONTH) % SYNODIC_MONTH
}

function resetFullMoon() {
  playing.value = false
  lunarDay.value = 14.77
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
  <FunctionLab lesson="astronomical-moonphase">
    <div ref="rootEl" class="astro-card astro-moonphase">
      <div class="astro-toolbar">
        <div class="btn-group" role="group" aria-label="月相齿轮规格">
          <button type="button" :class="['pill-btn', { active: gearType === 59 }]" :aria-pressed="gearType === 59" @click="gearType = 59">
            59 齿
          </button>
          <button type="button" :class="['pill-btn', { active: gearType === 135 }]" :aria-pressed="gearType === 135" @click="gearType = 135">
            135 齿
          </button>
        </div>
        <div class="btn-group" role="group" aria-label="观测半球">
          <button type="button" :class="['pill-btn', { active: hemisphere === 'north' }]" :aria-pressed="hemisphere === 'north'" @click="panel=0; hemisphere = 'north'">
            北半球
          </button>
          <button type="button" :class="['pill-btn', { active: hemisphere === 'south' }]" :aria-pressed="hemisphere === 'south'" @click="panel=0; hemisphere = 'south'">
            南半球
          </button>
        </div>
        <button type="button" :class="['pill-btn', { active: showXray }]" :aria-pressed="showXray" @click="panel=0; showXray = !showXray">
          {{ showXray ? '关闭透视' : '透视遮罩' }}
        </button>
      </div>

      <AstroDiagram v-model="panel" :labels="['月相盘', '月龄针']"
        :frames="['36 4 302 347', '330 6 344 345', '0 0 680 355']" v-slot="{ viewBox }">
        <svg :viewBox="viewBox" class="astro-svg" role="img" aria-label="月相双月盘遮罩与月龄指针同步原理图">
          <defs>
            <radialGradient id="mpSkyBg" cx="45%" cy="38%" r="70%">
              <stop offset="0%" stop-color="#172c59" />
              <stop offset="100%" stop-color="#071022" />
            </radialGradient>
            <radialGradient id="mpGoldMoon" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fef08a" />
              <stop offset="65%" stop-color="#eab308" />
              <stop offset="100%" stop-color="#b45309" />
            </radialGradient>
            <clipPath id="mpDialClip">
              <circle cx="188" cy="172" r="122" />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="680" height="355" rx="12" fill="url(#mpSkyBg)" />

          <!-- 背景微星点 -->
          <g fill="#e2e8f0" opacity="0.4">
            <circle cx="38" cy="40" r="1.2" />
            <circle cx="322" cy="52" r="1.3" />
            <circle cx="52" cy="296" r="1" />
            <circle cx="330" cy="304" r="1.1" />
            <circle cx="645" cy="36" r="1.2" />
          </g>

          <!-- 左侧：月相扇形拱窗与双月亮齿轮 -->
          <text x="188" y="30" text-anchor="middle" font-size="12" fill="#93c5fd" font-weight="600">
            月相盈亏（拱窗遮罩式 · {{ hemisphere === 'north' ? '北半球视角' : '南半球视角' }}）
          </text>

          <g clip-path="url(#mpDialClip)">
            <rect x="58" y="42" width="260" height="260" fill="#0b1836" />

            <!-- 旋转齿轮与双月圆盘 -->
            <g :transform="`rotate(${discAngleDeg} ${moonCenter.x} ${moonCenter.y})`">
              <path :d="gearTeethPath" fill="#1e3a8a" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1" />
              <circle :cx="moonCenter.x" :cy="moonCenter.y" r="88" fill="#0f2352" stroke="#60a5fa" stroke-opacity="0.35" stroke-width="1" />
              <g fill="#fef08a" opacity="0.8">
                <circle cx="148" cy="173" r="1.5" />
                <circle cx="228" cy="173" r="1.5" />
                <circle cx="148" cy="238" r="1.5" />
                <circle cx="228" cy="238" r="1.5" />
                <circle cx="188" cy="129" r="1.2" />
                <circle cx="188" cy="281" r="1.2" />
              </g>
            </g>

            <!-- 两枚相距 180° 的金色月亮 -->
            <g v-for="(m, idx) in moonPositions" :key="idx">
              <circle :cx="m.x" :cy="m.y" r="27" fill="url(#mpGoldMoon)" stroke="#fef3c7" stroke-width="1" />
              <circle :cx="m.x - 7" :cy="m.y - 6" r="4" fill="#ca8a04" opacity="0.26" />
              <circle :cx="m.x + 8" :cy="m.y + 5" r="5.5" fill="#ca8a04" opacity="0.22" />
            </g>

            <circle :cx="moonCenter.x" :cy="moonCenter.y" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5" />

            <!-- 上层扇形拱窗遮罩 -->
            <path :d="dialMaskPath" fill="#0a1328" :fill-opacity="showXray ? 0.52 : 1" fill-rule="evenodd" />
          </g>

          <!-- 表壳外圈与拱窗金边 -->
          <circle cx="188" cy="172" r="124" fill="none" stroke="#94a3b8" stroke-width="2.5" />
          <circle cx="188" cy="172" r="118" fill="none" stroke="#eab308" stroke-opacity="0.4" stroke-width="1" />
          <path
            :d="aperture"
            fill="none"
            stroke="#f5c565"
            stroke-width="2"
          />

          <text x="188" y="317" text-anchor="middle" font-size="11.5" fill="#fde68a">
            {{ moonPhaseInfo.litSideHint }}
          </text>
          <text x="188" y="337" text-anchor="middle" font-size="10.5" fill="#94a3b8">
            {{ showXray ? `透视 ${gearType} 齿圆盘（两月相距 180°）· 转角 ${Math.round(discAngleDeg)}°` : '拱窗示意 · 金色部分随月龄变化' }}
          </text>

          <!-- 右上：同步指针式月龄副盘 + 实时状态 -->
          <g>
            <rect x="342" y="20" width="320" height="176" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />
            <text x="358" y="42" font-size="11.5" fill="#93c5fd" font-weight="600">
              同步月龄显示（0–29.5 天 · 仿 5002P 指针副盘）
            </text>

            <!-- 月龄小表盘 -->
            <circle :cx="ageCenter.x" :cy="ageCenter.y" r="62" fill="#09142b" stroke="#60a5fa" stroke-opacity="0.55" stroke-width="1.4" />
            <g v-for="(t, i) in ageTicks" :key="i">
              <line
                :x1="t.x1"
                :y1="t.y1"
                :x2="t.x2"
                :y2="t.y2"
                :stroke="t.major ? '#fde68a' : '#64748b'"
                :stroke-width="t.major ? 1.8 : 1"
              />
            </g>
            <text :x="ageCenter.x" :y="ageCenter.y - 38" text-anchor="middle" font-size="9.5" fill="#fde68a">14.8 望</text>
            <text :x="ageCenter.x + 41" :y="ageCenter.y + 3" text-anchor="middle" font-size="9.5" fill="#cbd5e1">22.1</text>
            <text :x="ageCenter.x" :y="ageCenter.y + 46" text-anchor="middle" font-size="9.5" fill="#94a3b8">0 朔</text>
            <text :x="ageCenter.x - 41" :y="ageCenter.y + 3" text-anchor="middle" font-size="9.5" fill="#cbd5e1">7.4</text>

            <!-- 月龄指针 -->
            <g :transform="`rotate(${agePointerDeg} ${ageCenter.x} ${ageCenter.y})`">
              <line :x1="ageCenter.x" :y1="ageCenter.y + 10" :x2="ageCenter.x" :y2="ageCenter.y - 52" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" />
              <circle :cx="ageCenter.x" :cy="ageCenter.y" r="4" fill="#fde68a" stroke="#0f172a" stroke-width="1" />
            </g>

            <!-- 读数说明 -->
            <text x="514" y="76" font-size="11.5" fill="#93c5fd">当前月相</text>
            <text x="514" y="102" font-size="20" font-weight="700" fill="#fde68a">{{ moonPhaseInfo.name }}</text>
            <text x="514" y="128" font-size="12.5" fill="#e2e8f0">月龄：{{ normalizedLunarDay.toFixed(2) }} 天</text>
            <text x="514" y="150" font-size="12.5" fill="#e2e8f0">亮部占比：{{ moonPhaseInfo.illum }}%</text>
            <text x="514" y="174" font-size="10.5" fill="#94a3b8">朔望月 = 29.53 天</text>
          </g>

          <!-- 右下：59 齿 vs 135 齿齿轮误差面板 -->
          <g transform="translate(342, 208)">
            <rect x="0" y="0" width="320" height="128" rx="10" fill="#0f1e3d" stroke="#1e3a8a" stroke-width="1.2" />
            <text x="16" y="25" font-size="12" fill="#93c5fd" font-weight="600">
              齿轮精度对比（当前：{{ gearType }} 齿）
            </text>
            <text x="16" y="50" font-size="12" fill="#e2e8f0">• 机械周期：{{ gearStats.period }}</text>
            <text x="16" y="72" font-size="12" fill="#e2e8f0">• 单月误差：{{ gearStats.monthErr }}</text>
            <text x="16" y="94" font-size="12" fill="#fbbf24" font-weight="600">• 累积精度：{{ gearStats.oneDayErr }}</text>
            <text x="16" y="116" font-size="11" fill="#94a3b8">• 连续走时 10 年累积偏差：{{ gearStats.tenYearDrift }}</text>
          </g>
        </svg>
      </AstroDiagram>

      <div class="lab-result">
        <strong>{{ moonPhaseInfo.name }}</strong> · 月龄 {{ normalizedLunarDay.toFixed(2) }} 天 · 亮部 {{ moonPhaseInfo.illum }}%
        <div>{{ hemisphere === 'north' ? '北半球' : '南半球' }} · {{ gearType }} 齿 · {{ gearStats.oneDayErr }}</div>
      </div>

      <div class="astro-controls">
        <div class="slider-row">
          <label class="slider-label" for="mp-day-slider">
            拖动月龄 · 0 天为新月，约 14.77 天为满月
          </label>
          <input
            id="mp-day-slider"
            v-model.number="lunarDay"
            type="range"
            min="0"
            max="29.53"
            step="0.01"
            @input="playing = false"
          />
        </div>
        <div class="playback-row">
          <button type="button" class="ctrl-btn primary" @click="togglePlay">
            {{ playing ? '暂停演示' : '播放月相' }}
          </button>
          <button type="button" class="ctrl-btn" @click="stepDay(-1)">-1 天</button>
          <button type="button" class="ctrl-btn" @click="stepDay(1)">+1 天</button>
          <button type="button" class="ctrl-btn" @click="resetFullMoon">重置满月</button>
        </div>
        <div class="preset-row">
          <button
            v-for="p in moonPresets"
            :key="p.label"
            type="button"
            class="preset-chip"
            :aria-pressed="Math.abs(normalizedLunarDay - p.day) < 0.15"
            @click="playing = false; lunarDay = p.day"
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
