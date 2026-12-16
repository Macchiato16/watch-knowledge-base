<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from 'vue'
import './reader.css'
const { model } = defineProps<{ model: string }>()
type Mode = '两地时' | '飞返计时' | '年历' | '万年历' | '大日历' | '动力存储'
const modes: Record<string, Mode[]> = {
  '5712': ['动力存储'],
  '5726': ['年历'],
  '5740': ['万年历'],
  '5261': ['年历'],
  '5822': ['大日历'],
  '5164': ['两地时'],
  '5269': ['两地时'],
  '5990': ['两地时', '飞返计时'],
  '5980': ['飞返计时'],
  '5968': ['飞返计时']
}
const mode = ref<Mode>(modes[model][0])
const travel = computed(() => mode.value === '两地时')
const chrono = computed(() => mode.value === '飞返计时')
const power = computed(() => mode.value === '动力存储')
const offset = ref(0)
const home = 22
const local = computed(() => (home + offset.value + 24) % 24)
const daylight = (h: number) => (h >= 6 && h < 18 ? '昼' : '夜')
const reserve = ref(36)
const consumedFromTwelve = ref(false)
const elapsed = ref(0)
const lastLap = ref<number>()
const running = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
function stop() {
  clearInterval(timer)
  running.value = false
}
function play() {
  if (running.value) return stop()
  const start = performance.now() - elapsed.value * 1000
  running.value = true
  timer = setInterval(() => (elapsed.value = (performance.now() - start) / 1000), 50)
}
function flyback() {
  if (!running.value) return
  lastLap.value = elapsed.value
  stop()
  elapsed.value = 0
  play()
}
onBeforeUnmount(stop)
const twoHands = model === '5980'
const minuteCycle = twoHands ? 30 : 60
const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')
function clock(s: number) {
  return [pad(s / 3600), pad((s / 60) % 60), pad(s % 60)].join(':')
}
const scenes =
  model === '5822'
    ? ['2025-01-09', '2025-01-19', '2025-01-31']
    : ['2025-02-28', '2024-02-28', '2025-04-30', '2025-01-31']
const scene = ref(0)
const days = ref(0)
const needsCorrection = ref(false)
const date = computed(() => new Date(Date.parse(scenes[scene.value] + 'T00:00:00Z') + days.value * 86400000))
const day = computed(() => date.value.getUTCDate())
const month = computed(() => date.value.getUTCMonth() + 1)
const week = computed(() => '日一二三四五六'[date.value.getUTCDay()])
function advance() {
  const tomorrow = new Date(date.value.getTime() + 86400000)
  if (mode.value === '年历' && month.value === 2 && tomorrow.getUTCMonth() === 2 && !needsCorrection.value) {
    needsCorrection.value = true
    return
  }
  needsCorrection.value = false
  days.value++
}
function reset() {
  stop()
  lastLap.value = undefined
  elapsed.value = 0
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
  if (chrono.value)
    return [
      '启动计时，完成一次飞返，让下一段继续走。',
      lastLap.value !== undefined && running.value,
      '上一段已记录，新一段从零开始。'
    ]
  if (power.value)
    return [
      '把余量调到 12 小时，再模拟经过 6 小时。',
      consumedFromTwelve.value && reserve.value === 6,
      '按线性消耗示意，余量还剩 6 小时。'
    ]
  if (model === '5822')
    return [
      '选择 1 月 31 日，观察跨月后两位数字的变化。',
      scene.value === 2 && days.value === 1,
      '十位归零，个位保持 1，星期也前进一天。'
    ]
  return [
    '选择平年二月，把日期推进到 3 月 1 日。',
    scene.value === 0 && days.value === 1,
    mode.value === '年历' ? '二月底需要人工校正。' : '万年历能识别平年二月底，直接跳至 3 月 1 日。'
  ]
})
const exercise = ref(false)
</script>
<template>
  <section id="pp-practice" class="pp-lab">
    <div class="pp-stack">
      <div class="pp-between">
        <strong>{{ model }} · {{ mode }}模拟</strong>
        <button
          :aria-pressed="exercise"
          @click="exercise = !exercise; reset(); scene = 0"
        >
          {{ exercise ? '结束练习' : '试做一题' }}
        </button>
      </div>
      <div v-if="modes[model].length > 1" class="pp-nav">
        <button
          v-for="m in modes[model]"
          :key="m"
          :aria-pressed="mode === m"
          @click="mode = m; reset()"
        >
          {{ m }}
        </button>
      </div>
      <div v-if="exercise" class="pp-note" role="status">{{ task[1] ? '完成了。' + task[2] : task[0] }}</div>
      <div v-if="travel || chrono || power" class="pp-split">
        <svg viewBox="0 0 240 220" role="img" :aria-label="mode + '读数示意'">
          <circle cx="120" cy="110" r="104" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
          <g v-for="n in 60" :key="n" :transform="'rotate(' + n * 6 + ' 120 110)'">
            <path :d="n % 5 ? 'M120 12v4' : 'M120 12v9'" stroke="currentColor" :opacity="n % 5 ? 0.32 : 1" />
          </g>
          <g text-anchor="middle" fill="currentColor" font-size="12">
            <text
              v-for="n in 12"
              :key="n"
              :x="120 + 78 * Math.sin((n * Math.PI) / 6)"
              :y="114 - 78 * Math.cos((n * Math.PI) / 6)"
            >
              {{ travel ? n : power ? (n === 12 ? '0/48' : n * 4) : ((n % 12) * minuteCycle) / 12 }}
            </text>
          </g>
          <g v-if="travel">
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
            <g v-if="twoHands">
              <text
                v-for="n in 12"
                :key="n"
                :x="120 + 50 * Math.sin((n * Math.PI) / 6)"
                :y="114 - 50 * Math.cos((n * Math.PI) / 6)"
                font-size="10"
                text-anchor="middle"
                fill="currentColor"
              >
                {{ n }}
              </text>
              <path
                d="M120 110V68"
                stroke="currentColor"
                stroke-width="5"
                :transform="'rotate(' + elapsed / 120 + ' 120 110)'"
              />
            </g>
            <path
              d="M120 110V40"
              stroke="var(--vp-c-brand-1)"
              stroke-width="3"
              :transform="'rotate(' + ((elapsed / 60) * 360) / minuteCycle + ' 120 110)'"
            />
          </g>
          <g v-else>
            <path
              d="M120 110V42"
              stroke="var(--vp-c-brand-1)"
              stroke-width="4"
              :transform="'rotate(' + reserve * 7.5 + ' 120 110)'"
            />
            <text x="120" y="154" text-anchor="middle" fill="currentColor" font-size="13">余量 / 小时</text>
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
            >实心当地针与镂空家乡针{{ offset % 12 === 0 ? '重合' : '分开' }}。{{
              model === '5269'
                ? '实表仅显示家乡昼夜，没有日期窗。'
                : '当地跨过午夜时，' + (model === '5990' ? '12' : '6') + ' 点日期盘随之变化。'
            }}</small
          >
        </div>
        <div v-else-if="chrono" class="pp-stack">
          <strong
            >{{ clock(elapsed) }}.{{ Math.floor(elapsed * 10) % 10 }} ·
            {{ running ? '计时中' : '已停止' }}</strong
          >
          <div class="pp-row">
            <button @click="play">{{ running ? '暂停' : '启动' }}</button>
            <button :disabled="!running" @click="flyback">飞返</button>
            <button :disabled="running" @click="elapsed += 600">加 10 分</button>
          </div>
          <span v-if="lastLap !== undefined">上一段 {{ clock(lastLap) }}</span>
          <small
            >这里只画累计盘。{{
              twoHands ? '长针每 30 分钟一圈，第二圈读数加 30；短针累计小时。' : '长针每 60 分钟一圈。'
            }}暂停时可快速增加分钟数。</small
          >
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
            <button
              @click="consumedFromTwelve = reserve === 12; reserve = Math.max(0, reserve - 6)"
            >
              经过 6 小时</button
            ><button @click="reserve = 48">补满动力</button>
          </div>
          <small>使用 48 小时上限和线性消耗演示，实表为扇形指示，实际续航会变化。</small>
        </div>
      </div>
      <template v-else>
        <div class="pp-row">
          <button
            v-for="(s, i) in scenes"
            :key="s"
            :aria-pressed="scene === i"
            @click="scene = i; reset()"
          >
            {{
              model === '5822'
                ? '1 月 ' + Number(s.slice(-2)) + ' 日'
                : ['平年二月', '闰年二月', '小月', '大月'][i]
            }}
          </button>
        </div>
        <div class="calendar">
          <span>{{ date.getUTCFullYear() }} 年 {{ month }} 月</span>
          <div class="digits" :key="days">
            <b v-for="(digit, i) in pad(day)" :key="i">{{ digit }}</b>
          </div>
          <span>星期{{ week }}</span>
          <span v-if="model === '5740'">{{ date.getUTCFullYear() % 4 === 0 ? '闰年' : '平年' }}</span>
        </div>
        <div role="status" v-if="needsCorrection">已到二月底。年历需要校正，画面暂留在校正前。</div>
        <small>{{
          model === '5822'
            ? '观察双窗大日历的进位。本示例只演示一月到二月。'
            : model === '5740'
              ? '实表用指针读日期，右侧小盘内圈显示闰年周期。'
              : model === '5261'
                ? '实表左盘读月，右盘读星期，6 点窗读日。'
                : '实表上方双窗读星期和月份，下方小窗读日期。'
        }}</small>
        <button @click="advance" :disabled="days >= 7">
          {{ needsCorrection ? '校正到 3 月 1 日' : days >= 7 ? '场景结束，请重置' : '推进一天' }}
        </button>
      </template>
      <div class="pp-between">
        <small>教学示意，操作仅作用于模拟器。</small><button @click="reset">重置</button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hand {
  transform-origin: 120px 110px;
  transition: transform 0.28s ease;
}
@media (prefers-reduced-motion: reduce) {
  .hand {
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
