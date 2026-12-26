<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { chooseWatch } from '../../modelCompare'
import { useChronograph } from '../functions/useChronograph'
import { dd, daytona, diver, gmt, yacht, size, rainbow } from './catalog'
import { topics } from './topics'
import TrainingDial from './TrainingDial.vue'
import '../patek/reader.css'

const props = defineProps<{ model?: string; topic?: string }>()
const pool = props.model ? [props.model] : topics[props.topic!].ids
const selection = defineModel<string[]>('selection')
const pair = computed(() => selection.value ?? pool.slice(0, 2))
const chrono = daytona(pool[0])
const calendar = dd(pool[0]) || pool[0] === '126334'
const hasZone = computed(() => pair.value.some(gmt))
const hasMinute = computed(() => pair.value.some((id) => diver(id) || yacht(id)))
const hasDay = computed(() => pair.value.some(dd))
const { running, elapsed, play, reset } = useChronograph()
const box = ref<HTMLElement>()
const seconds = ref(0),
  extra = ref(0)
const locked = ref(true),
  message = ref('')
const offset = ref(0),
  zone = ref(0),
  ring = ref(0),
  yachtRing = ref(0)
const aligned = ref(false)
const minutes = ref(calendar ? 1420 : 610),
  date = ref(calendar ? 31 : 15),
  weekday = ref(0)
const amount = computed(() => elapsed.value + extra.value)
const overlay = ref(false)
const mod = (x: number, n: number) => ((x % n) + n) % n
let frame = 0,
  observer: IntersectionObserver | undefined
function tick(now: number) {
  seconds.value = now / 1000
  frame = requestAnimationFrame(tick)
}
onMounted(() => {
  if (!window.IntersectionObserver) {
    frame = requestAnimationFrame(tick)
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry.isIntersecting) frame = requestAnimationFrame(tick)
  })
  observer.observe(box.value!)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
function restart() {
  reset()
  locked.value = true
  offset.value = zone.value = extra.value = ring.value = yachtRing.value = weekday.value = 0
  minutes.value = calendar ? 1420 : 610
  date.value = calendar ? 31 : 15
  message.value = ''
  aligned.value = false
}
watch(pair, restart)
function lock() {
  if (running.value) return
  locked.value = !locked.value
  message.value = locked.value ? '按把已锁紧。' : '两枚按把已解锁。点右上键开始计时。'
}
function start() {
  if (locked.value) return lock()
  play()
  message.value = running.value
    ? '中央计时针正在走，6 点小秒独立运行。'
    : '中央针已停。可以继续累计，或按右下键归零。'
}
function zero() {
  if (locked.value) {
    message.value = '先解锁按把，再操作计时。'
    return
  }
  if (running.value) {
    message.value = '迪通拿没有飞返。先按上键暂停，再按下键归零。'
    return
  }
  reset()
  extra.value = 0
  message.value = '计时针与累计盘已归零，走时小秒继续运行。'
}
function speedExample() {
  reset()
  extra.value = 30
  message.value =
    '示例已停在 30 秒。沿中央红针向外看，6 点处标着 120。跑完 1 公里用时 30 秒，平均时速为 3600 ÷ 30 = 120 公里。'
}
function jump(n: number) {
  const prevDay = Math.floor((1400 + 60 * offset.value) / 1440)
  offset.value = Math.max(-12, Math.min(12, offset.value + n))
  const nextDay = Math.floor((1400 + 60 * offset.value) / 1440)
  message.value =
    nextDay !== prevDay
      ? `当地短时针已跨过午夜，日历同步${nextDay > prevDay ? '向前进一天' : '向后倒退一天'}（3285 靠短时针双向调历，无独立快调档）。`
      : '当地短时针独立跳动 1 小时，秒针继续走时不停秒，分针与 24 小时参考针不受调校干扰。'
}
function turnZone(n: number) {
  zone.value += n
  message.value = '基准时间仍为 15:20。只转动外圈，不改变各根指针或日期。'
}
function align() {
  const difference = mod(ring.value - minutes.value, 60)
  ring.value -= difference
  yachtRing.value -= mod(yachtRing.value - minutes.value, 60)
  aligned.value = true
  message.value = '零位三角已对齐分针。再推进时间，观察分针指向的外圈刻度。'
}
function turnRing(n: number) {
  if (n < 0) ring.value += n
  yachtRing.value += n
  aligned.value = false
  if (n > 0) {
    message.value = pair.value.some(yacht)
      ? '只有游艇名仕顺时针转动，潜航者的单向安全外圈保持锁死不动。'
      : '潜航者采用逆时针单向 120 格安全外圈，顺时针锁死推不动，防止水下误碰低估已用时间。'
  } else {
    message.value = '分钟外圈已逆时针转动 5 分钟刻度。'
  }
}
function nextWeekday() {
  weekday.value = (weekday.value + 1) % 7
  message.value = '只改变星期日历型的星期窗，日期保持不变。'
}
function nextDate() {
  date.value = (date.value % 31) + 1
  message.value = '单独快调日期，时分针和星期保持不动。'
}
function advance(n: number) {
  const previous = Math.floor(minutes.value / 1440)
  minutes.value += n
  if (Math.floor(minutes.value / 1440) > previous) {
    date.value = (date.value % 31) + 1
    weekday.value = (weekday.value + 1) % 7
    message.value = hasDay.value ? '已跨午夜。星期日历型的星期和日期一起前进。' : '已跨午夜，日期前进一天。'
  } else
    message.value = calendar
      ? '时分针前进 30 分钟。'
      : aligned.value
        ? '从零位沿顺时针读到分针。外圈每 60 分钟重复一次。'
        : '先对齐零位再计时，当前刻度仅表示分针位置。'
}
</script>
<template>
  <section
    ref="box"
    :id="model ? 'rolex-operation' : 'rolex-sync'"
    class="pp-lab pp-stack rolex-lab"
    :aria-label="model ? '整表操作' : '同步操作'"
  >
    <div class="pp-between">
      <strong
        >{{ model ? '整表操作' : '同步操作' }} ·
        {{ chrono ? '计时' : calendar ? '换日' : hasMinute ? '旋转外圈' : '跨时区' }}</strong
      ><button @click="restart">复位</button>
    </div>
    <div v-if="pool.length > 2" class="pp-pair">
      <select
        v-for="(id, i) in pair"
        :key="i"
        :value="id"
        :aria-label="i ? '右侧演示' : '左侧演示'"
        @change="selection = chooseWatch(pair, i, $event)"
      >
        <option v-for="option in pool" :key="option" :value="option">
          {{ option.toUpperCase() }}
        </option>
      </select>
    </div>
    <small v-if="chrono">右上键启停，右下键归零。红色长针计秒，6 点小秒显示正常走时。</small>
    <small v-if="hasZone"
      >基准时间 15:20。点表冠侧的 ＋ 调当地时间，点 ⇄ 双向转动 24
      小时圈。外圈三角回到正上方，箭头针重新读基准时间。</small
    >
    <small v-if="hasMinute">先对齐零位，再推进 5 分钟。点 ↶ 试转分钟圈，表冠侧的 ＋ 用来快调日期。</small>
    <small v-if="calendar">从 31 日 23:40 开始，推进半小时观察跨日。表冠侧的 ＋ 单独调整日期。</small>
    <div :class="{ 'pp-pair': !model }">
      <TrainingDial
        v-for="id in pair"
        :key="id"
        :id="id"
        :seconds="seconds"
        :elapsed="amount"
        :locked="locked"
        :running="running"
        :minutes="minutes"
        :date="date"
        :weekday="weekday"
        :zone="zone"
        :offset="offset"
        :ring="yacht(id) ? yachtRing : ring"
        @start="start"
        @zero="zero"
        @advance="gmt(id) ? jump(1) : nextDate()"
        @turn="gmt(id) ? turnZone(1) : turnRing(-5)"
      />
    </div>
    <template v-if="chrono">
      <div class="pp-row">
        <button :disabled="running" @click="lock">{{ locked ? '解锁按把' : '锁紧按把' }}</button>
        <button :disabled="locked" :aria-pressed="running" @click="start">
          {{ running ? '暂停' : amount ? '继续' : '启动' }}
        </button>
        <button @click="zero" :disabled="locked">归零</button>
      </div>
      <div class="pp-row">
        <button :disabled="locked" @click="extra += 75; message = '快进 75 秒：观察 3 点 30 分钟累计盘推进 1 格，中央秒针指向 15 秒。'">快进 75 秒</button
        ><button :disabled="locked" @click="extra += 3900; message = '快进 1 时 5 分：观察 9 点 12 小时盘与 3 点分钟盘同步累计。'">快进 1 时 5 分</button>
      </div>
      <button v-if="!rainbow(pool[0])" :disabled="locked || running" @click="speedExample">
        读测速圈 · 1 公里用时 30 秒
      </button>
    </template>
    <template v-if="hasMinute">
      <div class="pp-row">
        <button @click="align">对齐零位</button><button @click="advance(5)">推进 5 分钟</button>
      </div>
      <div class="pp-row">
        <button @click="turnRing(-5)">逆时针转圈</button
        ><button @click="turnRing(5)">顺时针转圈</button>
      </div>
    </template>
    <template v-if="hasZone">
      <div class="pp-row">
        <button :disabled="offset <= -12" @click="jump(-1)">当地 −1 小时</button
        ><button :disabled="offset >= 12" @click="jump(1)">当地 +1 小时</button>
      </div>
      <div class="pp-row">
        <button @click="turnZone(-1)">外圈 −1 时</button><button @click="turnZone(1)">外圈 +1 时</button
        ><button @click="turnZone(-zone)">对回零位</button>
      </div>
    </template>
    <div v-if="calendar" class="pp-row">
      <button @click="advance(30)">推进半小时</button><button @click="nextDate">快调日期</button>
      <button v-if="hasDay" @click="nextWeekday">快调星期</button>
    </div>
    <div class="pp-note" role="status">
      {{
        message ||
        (chrono
          ? '先解锁按把，再按启动。快进可直接观察两枚累计针。'
          : hasMinute
            ? '潜航者只可逆时针转圈，游艇名仕可双向转动。'
            : hasZone
              ? '先把当地时间加一小时，找出发生变化的显示。'
              : hasDay
                ? '先试跨日，再把快调日期与快调星期分开练习。'
                : '先试跨日，再快调一次日期，比较两次操作后时分针的位置。')
      }}
    </div>
    <template v-if="calendar && !model">
      <button :aria-pressed="overlay" @click="overlay = !overlay">
        {{ overlay ? '收起' : '展开' }}尺寸叠放
      </button>
      <div v-if="overlay" class="pp-note">
        <svg viewBox="0 0 200 190" class="sizes">
          <circle
            v-for="(id, i) in pair"
            :key="id"
            cx="100"
            cy="95"
            :r="size(id) * 2.2"
            fill="none"
            :stroke="i ? 'var(--vp-c-brand-1)' : 'var(--vp-c-text-1)'"
            :stroke-dasharray="i ? '5 3' : undefined"
            stroke-width="1.5"
          />
        </svg>
        实线 {{ pair[0].toUpperCase() }} · {{ size(pair[0]) }} mm，虚线 {{ pair[1].toUpperCase() }} ·
        {{ size(pair[1]) }} mm。按标称表径同比例绘制。
      </div>
    </template>
    <small
      >教学示意仅保留本节相关显示。{{
        chrono
          ? '演示将两枚按把的解锁合并为一步，快进只改变计时读数。'
          : '按键用于模拟操作结果，实际档位与旋转方向请按对应说明书确认。'
      }}</small
    >
  </section>
</template>
<style scoped>
.rolex-lab {
  scroll-margin-top: 85px;
}
.sizes {
  display: block;
  max-width: 260px;
  width: 90%;
  margin: 0 auto 8px;
}
</style>
