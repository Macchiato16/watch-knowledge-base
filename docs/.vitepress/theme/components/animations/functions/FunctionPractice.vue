<script setup lang="ts">
import { computed, ref } from 'vue'
import '../patek/reader.css'
import CalendarWheels from './CalendarWheels.vue'
import { pad, clock, useChronograph } from './useChronograph'
type Mode = '日期' | '普通计时' | '两地时' | '飞返计时' | '年历' | '大日历' | '动力存储'
const { mode } = defineProps<{ mode: Mode; guide: string }>()
const standard = computed(() => mode === '普通计时')
const pausedOnce = ref(false)
const standardDone = ref(false)
const travel = computed(() => mode === '两地时')
const chrono = computed(() => standard.value || mode === '飞返计时')
const power = computed(() => mode === '动力存储')
const offset = ref(0)
const home = 22
const local = computed(() => (home + offset.value + 24) % 24)
const daylight = (h: number) => (h >= 6 && h < 18 ? '昼' : '夜')
const reserve = ref(36)
const consumedFromTwelve = ref(false)
const { elapsed, running, lastLap, play, flyback, reset: resetClock } = useChronograph()
const twoHands = mode === '飞返计时'
const minuteCycle = twoHands ? 30 : 60
const scenes =
  mode === '大日历'
    ? ['2025-01-09', '2025-01-19', '2025-01-31']
    : ['2025-02-28', '2024-02-28', '2025-04-30', '2025-01-31']
const scene = ref(0)
const days = ref(0)
const needsCorrection = ref(false)
const date = computed(() => new Date(Date.parse(scenes[scene.value] + 'T00:00:00Z') + days.value * 86400000))
const day = computed(() => date.value.getUTCDate())
const month = computed(() => date.value.getUTCMonth() + 1)
const week = computed(() => '日一二三四五六'[date.value.getUTCDay()])
const dateOnly = computed(() => mode === '日期')
const displayedDay = computed(() => (needsCorrection.value ? day.value + 1 : day.value))
function advance() {
  const tomorrow = new Date(date.value.getTime() + 86400000)
  if (
    (dateOnly.value || (mode === '年历' && month.value === 2)) &&
    day.value < 31 &&
    tomorrow.getUTCDate() === 1 &&
    !needsCorrection.value
  ) {
    needsCorrection.value = true
    return
  }
  needsCorrection.value = false
  days.value++
}
function reset() {
  resetClock()
  pausedOnce.value = false
  standardDone.value = false
  consumedFromTwelve.value = false
  offset.value = 0
  reserve.value = 36
  days.value = 0
  needsCorrection.value = false
}
const task = computed(() => {
  if (travel.value)
    return [
      '家乡 22:00，让当地时间比家乡快 4 小时。',
      offset.value === 4,
      '当地已到次日 02:00，家乡时针仍指向 22:00。'
    ]
  if (standard.value) return ['启动计时，暂停读数，再归零。', standardDone.value, '普通计时要先停，再归零。']
  if (dateOnly.value)
    return [
      '选择小月，过一天后校正日期。',
      scene.value === 2 && days.value === 1,
      '普通日历轮会走到 31，需要校正到 1 日。'
    ]
  if (chrono.value)
    return [
      '启动计时，完成一次飞返，让下一段继续走。',
      lastLap.value !== undefined && running.value,
      '计时指针同时归零，新一段已自动开始。'
    ]
  if (power.value)
    return [
      '把余量调到 12 小时，再模拟经过 6 小时。',
      consumedFromTwelve.value && reserve.value === 6,
      '按线性消耗示意，余量还剩 6 小时。'
    ]
  if (mode === '大日历')
    return [
      '选择 1 月 31 日，观察跨月后两位数字的变化。',
      scene.value === 2 && days.value === 1,
      '十位归零，个位保持 1，星期也前进一天。'
    ]
  return [
    '选择平年二月，把日期推进到 3 月 1 日。',
    scene.value === 0 && days.value === 1,
    '二月底需要人工校正。'
  ]
})
function toggleClock() {
  if (running.value) pausedOnce.value = true
  standardDone.value = false
  play()
}
function lowerButton() {
  if (standard.value && running.value) return
  if (standard.value) standardDone.value = pausedOnce.value
  flyback()
}
const exercise = ref(false)
function selectScene(i: number) {
  scene.value = i
  reset()
}
function toggleExercise() {
  exercise.value = !exercise.value
  selectScene(0)
}
function drain() {
  consumedFromTwelve.value = reserve.value === 12
  reserve.value = Math.max(0, reserve.value - 6)
}
</script>
<template>
  <section
    :id="mode === '大日历' ? 'big-date-lab' : mode === '飞返计时' ? 'counter-lab' : 'pp-practice'"
    class="pp-lab"
  >
    <div class="pp-stack">
      <div class="guide">{{ guide }}</div>
      <div class="pp-between">
        <strong>{{ twoHands ? '飞返计时 · 同轴双针读数' : mode + '模拟' }}</strong>
        <button :aria-pressed="exercise" @click="toggleExercise">
          {{ exercise ? '结束练习' : '试做一题' }}
        </button>
      </div>
      <div v-if="exercise" class="pp-note" role="status">{{ task[1] ? '完成了。' + task[2] : task[0] }}</div>
      <div v-if="travel || chrono || power" class="pp-split">
        <svg viewBox="0 0 240 220" role="img" :aria-label="mode + '读数示意'">
          <circle cx="120" cy="110" r="104" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
          <path
            v-if="power"
            d="M42 155 A90 90 0 1 1 198 155"
            stroke="var(--vp-c-brand-soft)"
            stroke-width="10"
            fill="none"
          />
          <g
            v-for="n in power ? 49 : 60"
            :key="n"
            :transform="'rotate(' + (power ? (n - 1) * 5 - 120 : n * 6) + ' 120 110)'"
          >
            <path
              :d="(power ? (n - 1) % 4 : n % 5) ? 'M120 12v4' : 'M120 12v9'"
              stroke="currentColor"
              :opacity="(power ? (n - 1) % 4 : n % 5) ? 0.32 : 1"
            />
          </g>
          <g text-anchor="middle" fill="currentColor" :font-size="chrono ? 10 : 12">
            <text
              v-for="n in power ? 13 : 12"
              :key="n"
              :x="120 + (chrono ? 82 : 78) * Math.sin(power ? ((n - 7) * Math.PI) / 9 : (n * Math.PI) / 6)"
              :y="114 - (chrono ? 82 : 78) * Math.cos(power ? ((n - 7) * Math.PI) / 9 : (n * Math.PI) / 6)"
            >
              {{ travel ? n : power ? (n - 1) * 4 : n * 5 }}
            </text>
          </g>
          <g v-if="travel">
            <g v-for="(h, i) in [local, home]" :key="i" :transform="'translate(' + (i ? 164 : 76) + ' 118)'">
              <rect
                x="-10"
                y="-7"
                width="20"
                height="14"
                rx="3"
                stroke="#7d8c9f"
                class="shade"
                :fill="daylight(h) === '昼' ? '#fff' : '#15365c'"
              />
              <text text-anchor="middle" y="21" fill="currentColor" font-size="10">
                {{ i ? '家乡' : '当地' }}
              </text>
            </g>
            <text x="120" y="161" text-anchor="middle" font-size="13" fill="currentColor">
              {{ home + offset >= 24 ? '19 日' : '18 日' }}
            </text>
            <path
              d="M115 110V47L120 35L125 47V110Z"
              fill="none"
              stroke="var(--vp-c-text-2)"
              stroke-width="2"
              :transform="'rotate(' + home * 30 + ' 120 110)'"
            />
            <path d="M120 110V23" stroke="currentColor" stroke-width="2" />
            <path
              d="M120 110V50"
              stroke="var(--vp-c-brand-1)"
              stroke-width="6"
              class="hand"
              :style="{ transform: 'rotate(' + (offset + home) * 30 + 'deg)' }"
            />
          </g>
          <g v-else-if="chrono">
            <text x="120" y="74" font-size="11" text-anchor="middle" fill="currentColor">计时秒</text>
            <g transform="translate(120 150) scale(.93)">
              <circle r="35" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" />
              <g v-for="n in minuteCycle" :key="n" :transform="`rotate(${(n * 360) / minuteCycle})`">
                <path
                  :d="n % (minuteCycle / 6) ? 'M0 -34v2' : 'M0 -34v5'"
                  stroke="currentColor"
                  stroke-width=".8"
                />
              </g>
              <text
                v-for="n in 6"
                :key="n"
                :x="23 * Math.sin((n * Math.PI) / 3)"
                :y="3 - 23 * Math.cos((n * Math.PI) / 3)"
                font-size="9"
                text-anchor="middle"
                fill="currentColor"
              >
                {{ (n * minuteCycle) / 6 }}
              </text>
              <path
                v-if="twoHands"
                d="M0 0V-14"
                stroke="currentColor"
                stroke-width="3"
                :transform="`rotate(${elapsed / 120})`"
              />
              <path
                class="minutes"
                d="M0 0V-29"
                stroke="var(--vp-c-brand-1)"
                stroke-width="2"
                :transform="`rotate(${(elapsed * 6) / minuteCycle})`"
              />
              <circle r="2.5" fill="var(--vp-c-brand-1)" />
            </g>
            <g class="seconds" :transform="`rotate(${(elapsed % 60) * 6} 120 110)`">
              <path d="M120 116V14" stroke="var(--vp-c-brand-1)" stroke-width="2.2" stroke-linecap="round" />
              <path d="M120 12l-3 11h6Z" fill="var(--vp-c-brand-1)" />
            </g>
          </g>
          <g v-else>
            <path
              d="M120 110V42"
              class="hand"
              stroke="var(--vp-c-brand-1)"
              stroke-width="4"
              :style="{ transform: 'rotate(' + (reserve * 5 - 120) + 'deg)' }"
            />
            <text x="120" y="177" text-anchor="middle" fill="currentColor" font-size="13">余量 / 小时</text>
          </g>
          <circle cx="120" cy="110" r="5" fill="var(--vp-c-brand-1)" />
        </svg>
        <div v-if="travel" class="pp-stack">
          <b>当地 {{ pad(local) }}:00 · {{ daylight(local) }} {{ home + offset >= 24 ? '次日' : '当天' }}</b>
          <span>家乡 22:00 · 夜</span>
          <div class="pp-row">
            <button :disabled="offset <= -12" @click="offset--">−1 小时</button>
            <button :disabled="offset >= 14" @click="offset++">+1 小时</button>
          </div>
          <small
            >白窗为昼，蓝窗为夜。实心当地针与镂空家乡针{{ offset % 12 === 0 ? '重合' : '分开' }}。这里演示 12
            小时双时针，日期跟随当地时间。</small
          >
        </div>
        <div v-else-if="chrono" class="pp-stack">
          <strong
            >{{ clock(elapsed) }}.{{ Math.floor(elapsed * 10) % 10 }} ·
            {{ running ? '计时中' : '已停止' }}</strong
          >
          <div class="pp-row">
            <button @click="toggleClock">{{ running ? '暂停' : '启动' }}</button>
            <button :disabled="(standard && running) || (!running && !elapsed)" @click="lowerButton">
              {{ running && !standard ? '飞返' : '归零' }}
            </button>
            <button :disabled="running" @click="elapsed += 600">加 10 分</button>
          </div>
          <span v-if="lastLap !== undefined"
            >练习记录 · 上一段 {{ clock(lastLap) }}.{{ Math.floor(lastLap * 10) % 10 }}</span
          >
          <small
            >中央长针每分钟转一圈。6 点小盘{{
              twoHands ? '长针累计 30 分钟，短针累计 12 小时。' : '累计 60 分钟。'
            }}</small
          >
          <small v-if="standard">普通计时先暂停再归零。想继续累计，暂停后再次启动即可。</small>
          <small v-else>计时中点「飞返」立即从零重新计时。暂停后点「归零」则停在零位。</small>
        </div>
        <div v-else class="pp-stack">
          <strong
            >{{ reserve }} 小时 ·
            {{ reserve === 0 ? '动力耗尽' : reserve <= 8 ? '余量偏低' : '剩余动力' }}</strong
          >
          <input
            type="range"
            min="0"
            max="48"
            v-model.number="reserve"
            @input="consumedFromTwelve = false"
            aria-label="剩余动力小时数"
          />
          <div class="pp-row">
            <button @click="drain">经过 6 小时</button><button @click="reserve = 48">补满动力</button>
          </div>
          <small>示意上限为 48 小时，按线性消耗演示。实际续航及指示形状因机芯而异。</small>
        </div>
      </div>
      <template v-else>
        <div class="pp-row">
          <button v-for="(s, i) in scenes" :key="s" :aria-pressed="scene === i" @click="selectScene(i)">
            {{
              mode === '大日历'
                ? '1 月 ' + Number(s.slice(-2)) + ' 日'
                : ['平年二月', '闰年二月', '小月', '大月'][i]
            }}
          </button>
        </div>
        <CalendarWheels v-if="mode !== '大日历'" :annual="!dateOnly" :day="displayedDay" :month="month" />
        <div v-else class="calendar">
          <span v-if="!needsCorrection">{{ date.getUTCFullYear() }} 年 {{ month }} 月</span>
          <div class="digits" :key="displayedDay">
            <b v-for="(digit, i) in pad(displayedDay)" :key="i">{{ digit }}</b>
          </div>
          <span v-if="!needsCorrection">星期{{ week }}</span
          ><b v-else>待校正</b>
        </div>
        <div role="status" v-if="needsCorrection">
          实际已到 {{ month + 1 }} 月 1 日。日期轮仍显示 {{ displayedDay }} 日，请手动校正。
        </div>
        <small>{{
          dateOnly
            ? '普通日历轮每月按 31 天循环，短月结束后需要手动校正。'
            : mode === '年历'
              ? '年历能区分 30 天与 31 天的月份，二月底仍要人工校正。'
              : '观察双窗大日历的进位。本示例只演示一月到二月。'
        }}</small>
        <button @click="advance" :disabled="days >= 7">
          {{
            needsCorrection
              ? '校正到 ' + (month + 1) + ' 月 1 日'
              : days >= 7
                ? '场景结束，请重置'
                : '推进一天'
          }}
        </button>
      </template>
      <div class="pp-between">
        <small>教学示意，操作仅作用于模拟器。</small><button @click="reset">重置</button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.pp-lab {
  scroll-margin-top: 82px;
}
.shade {
  transition: fill 0.3s ease;
}
.hand {
  transform-origin: 120px 110px;
  transition: transform 0.28s ease;
}
@media (prefers-reduced-motion: reduce) {
  .hand,
  .shade {
    transition: none;
  }
}
svg {
  width: 100%;
  max-width: 285px;
  margin: auto;
}
.calendar,
.digits {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}
.calendar {
  background: var(--vp-c-bg-soft);
  padding: 20px 6px;
  border-radius: 10px;
}
.digits {
  gap: 3px;
  font: 600 2em/1.5 var(--vp-font-family-mono);
}
.digits b {
  background: var(--vp-c-bg);
  padding: 0 9px;
  border-radius: 6px;
}
input {
  width: 100%;
  accent-color: var(--vp-c-brand-1);
}
@media (prefers-reduced-motion: no-preference) {
  .digits b {
    animation: jump 0.2s ease-out;
  }
  @keyframes jump {
    from {
      transform: translateY(-6px);
      opacity: 0.4;
    }
  }
}
</style>
