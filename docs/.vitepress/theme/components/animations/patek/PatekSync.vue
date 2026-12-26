<script setup lang="ts">
import { computed, ref } from 'vue'
import { topics } from './compareData'
import SyncDial from './SyncDial.vue'
import { useChronograph, clock } from '../functions/useChronograph'
import './reader.css'
const props = defineProps<{
  calendarHint?: string
  startInApril?: boolean
  topic: string
  mode: 'calendar' | 'chrono' | 'seconds' | 'size' | 'travel' | 'mixed'
}>()
const ids = topics[props.topic].ids
const { elapsed, running, lastLap, play, flyback, reset } = useChronograph()
const jumps = ref(0)
const bonus = ref(0)
const priorBonus = ref(0)
const timing = props.mode === 'chrono' || props.mode === 'mixed'
const travelling = timing || props.mode === 'travel'
const jump = (n: number) => {
  jumps.value = Math.max(-12, Math.min(12, jumps.value + n))
}
function back() {
  priorBonus.value = bonus.value
  bonus.value = 0
  flyback()
}
function restart() {
  reset()
  jumps.value = bonus.value = priorBonus.value = 0
}
const widths: Record<string, number> = { 5167: 40.8, 5168: 42.2, 5821: 45, 7128: 40, 5822: 45 }
const maximum = Math.max(...ids.map((id) => widths[id] ?? 40))
const ratio = (id: string) => (widths[id] ?? 40) / maximum
const overlay = ref(false)
const highlighted = ref(ids[0])
const outline = (id: string) => 'scale(' + ratio(id) + ')'
const segments = [
  { label: '平年二月', start: '2027-02-28' },
  { label: '闰年二月', start: '2028-02-28' },
  { label: '四月底', start: '2027-04-30' },
]
const month = ref(props.startInApril ? 2 : 0),
  step = ref(0),
  fixed = ref<string[]>([])
const today = computed(() => {
  const d = new Date(segments[month.value].start + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + step.value)
  return d
})
const date = computed(() => today.value.getUTCMonth() + 1 + ' 月 ' + today.value.getUTCDate() + ' 日')
const pending = (id: string) =>
  today.value.getUTCDate() === 1 &&
  !fixed.value.includes(id) &&
  (id === '5712' || (id === '5726' && month.value !== 2))
const wrongReading = (id: string) => {
  if (id === '5712') return month.value === 2 ? '31 日（须手动调至 1 日）' : '29 日（须手动调至 1 日）'
  if (id === '5726') return month.value === 1 ? '2 月 30 日（须调至 3 月 1 日）' : '2 月 29 日（须调至 3 月 1 日）'
  return '待校正'
}
function rewind(i: number) {
  month.value = i
  step.value = 0
  fixed.value = []
}
</script>
<template>
  <section class="pp-lab pp-stack sync" aria-label="同步演示">
    <template v-if="mode === 'calendar'">
      <div class="pp-row">
        <button v-for="(item, i) in segments" :key="item.start" :aria-pressed="month === i" @click="rewind(i)">
          {{ item.label }}
        </button>
      </div>
      <strong>实际日期　{{ today.getUTCFullYear() }} 年 {{ date }}</strong>
      <div class="pp-grid calendar" aria-live="polite">
        <div v-for="id in ids" :key="id" class="pp-note">
          <b>{{ id }}</b> · {{ id === '5712' ? '普通日期' : id === '5726' ? '年历' : '万年历' }}
          <div class="window" :class="{ due: pending(id) }" :key="step">
            {{ pending(id) ? wrongReading(id) : id === '5712' ? today.getUTCDate() + ' 日' : date }}
          </div>
          <button v-if="pending(id)" @click="fixed.push(id)">避开禁区 · 调校笔校正 {{ id }}</button>
          <small v-else>{{ fixed.includes(id) ? '已手动校正' : step ? '自动推进' : '起始读数' }}</small>
        </div>
      </div>
      <div class="pp-row">
        <button @click="rewind(month)">重新演示</button
        ><button @click="step++" :disabled="today.getUTCDate() === 1">推进一天</button>
      </div>
      <small v-if="calendarHint">{{ calendarHint }}</small>
      <small v-else
        >只演示月末是否需要校正。「待校正」表示需要人工介入，略去机芯过渡读数。校正按钮仅用于练习。</small
      >
    </template>
    <template v-else-if="mode === 'size'">
      <div class="pp-row">
        <button :aria-pressed="!overlay" @click="overlay = false">同比例并排</button
        ><button :aria-pressed="overlay" @click="overlay = true">居中叠放</button>
      </div>
      <div class="sizes" :class="{ overlay }">
        <div v-for="(id, i) in ids" :key="id" :class="{ chosen: id === highlighted }">
          <svg viewBox="-105 -105 210 210" aria-hidden="true">
            <g
              :transform="outline(id)"
              fill="none"
              :stroke="overlay && id !== highlighted ? 'var(--vp-c-text-2)' : 'var(--vp-c-brand-1)'"
              :stroke-width="overlay ? 1.6 : 3"
            >
              <rect
                x="-90"
                y="-90"
                width="180"
                height="180"
                :rx="topic === 'size' ? 68 : 29"
                :stroke-dasharray="overlay && id !== highlighted ? '5 4' : undefined"
              />
              <template v-if="!overlay">
                <rect x="-81" y="-81" width="162" height="162" :rx="topic === 'size' ? 60 : 23" stroke-width="1" />
                <path d="M-77 -52L77 52" stroke-width="1.5" />
                <path d="M-64 -52H-77V-39M64 52H77V39" />
              </template>
            </g>
          </svg>
          <b v-if="!overlay">{{ id }}<br />{{ widths[id] }} mm</b>
        </div>
      </div>
      <div v-if="overlay" class="pp-row">
        <button v-for="id in ids" :key="id" :aria-pressed="id === highlighted" @click="highlighted = id">
          {{ id }} · {{ widths[id] }} mm
        </button>
      </div>
      <div class="pp-note">
        {{ overlay ? '实线为 ' + highlighted + '，虚线为其他尺寸。' : ''
        }}{{
          topic === 'size'
            ? '5168 比 5167 大 1.4 mm。'
            : topic === 'square'
              ? '5821 比 7128 大 5 mm。'
              : '5821 和 5822 的标称对角线相同，轮廓重合。7128 小 5 mm。'
        }}
      </div>
      <small>轮廓按标称尺寸比例绘制，省略表冠和表耳。屏幕显示大小随设备变化，不能用来测量实物。</small>
    </template>
    <template v-else>
      <div class="pp-between">
        <strong>{{
          mode === 'seconds'
            ? '同步看秒针'
            : mode === 'travel'
              ? '同步调当地时间'
              : mode === 'mixed'
                ? '分开操作三种功能'
                : '同步操作计时'
        }}</strong><button @click="restart">复位</button>
      </div>
      <div v-if="travelling" class="pp-note">
        家乡 15:40 · 昼　{{
          mode === 'travel'
            ? '三款同步调时，5269 的加减代表转动表冠。'
            : (mode === 'mixed' ? '5164' : '5990') + ' 可单独调当地时间。'
        }}实心针看当地，镂空针看家乡。
      </div>
      <div class="pp-grid instruments" :class="{ two: ids.length === 2 }">
        <SyncDial
          v-for="id in ids"
          :key="id"
          :id="id"
          :mode="mode"
          :time="elapsed + bonus"
          :offset="jumps"
          :running="running"
          @play="play"
          @flyback="back"
          @jump="jump"
        />
      </div>
      <div v-if="timing || mode === 'seconds'" class="pp-row">
        <button :aria-pressed="running" @click="play">
          {{ running ? '暂停' : elapsed ? '继续' : '启动' }}{{ mode === 'mixed' ? ' 5968' : '' }}
        </button>
        <button v-if="timing" @click="back">{{ running ? '飞返' : '归零' }}</button>
        <button v-if="timing" @click="bonus += mode === 'chrono' ? 3900 : 300">
          {{ mode === 'chrono' ? '快进 1 时 5 分' : '快进 5 分钟' }}
        </button>
      </div>
      <div v-if="travelling" class="pp-row">
        <button :disabled="jumps <= -12" @click="jump(-1)">当地 −1 小时</button>
        <button :disabled="jumps >= 12" @click="jump(1)">当地 +1 小时</button>
      </div>
      <div v-if="timing && lastLap !== undefined" role="status">
        飞返前 {{ clock(lastLap + priorBonus) }}.{{ Math.floor(lastLap * 10) % 10 }} · 新一段{{
          running ? '计时中' : '已暂停'
        }}
      </div>
      <small v-if="mode === 'chrono'"
        >下方白针累计分钟，5980 的短橙针累计小时。5980 的分钟针每 30 分钟转一圈，5990 每 60
        分钟转一圈。数字计时用于辅助读数。</small
      >
      <small v-else-if="mode === 'seconds'"
        >橙色针为中央秒针。机械扫秒用连续运动示意，实际步进频率视机芯而定。</small
      >
      <small v-else>示意图只保留本题涉及的显示。跨日以当地时间为准，昼夜窗以浅色和深色分别表示昼和夜。</small>
    </template>
  </section>
</template>
<style scoped>
.sync .two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.calendar {
  grid-template-columns: repeat(auto-fit, minmax(min(125px, 100%), 1fr));
}
.calendar .pp-note {
  text-align: center;
  padding: 10px 4px;
}
.window {
  font-variant-numeric: tabular-nums;
  margin: 12px auto;
  box-shadow: inset 0 1px 4px #0005;
  padding: 10px 4px;
  border-radius: 7px;
  color: #192e40;
  background: #fffdf6;
  font-size: 1.1em;
  font-weight: bold;
  animation: roll 0.32s ease;
}
.window.due {
  background: #ffe6b6;
  color: #6d400c;
}
@keyframes roll {
  from {
    transform: translateY(-5px);
    opacity: 0.5;
  }
}
@media (prefers-reduced-motion: reduce) {
  .window {
    animation: none;
  }
}
.sizes {
  display: flex;
  justify-content: center;
  text-align: center;
}
.sizes > div {
  flex: 1;
  min-width: 0;
  max-width: 280px;
}
.sizes svg {
  display: block;
  width: 100%;
}
.sizes.overlay {
  display: grid;
  grid-template-columns: minmax(0, 360px);
}
.overlay > div {
  grid-area: 1/1;
  max-width: none;
}
.chosen {
  z-index: 1;
}
@container (max-width:549px) {
  .instruments:not(.two) > :last-child {
    grid-column: 1/-1;
    width: calc(50% - 6px);
    justify-self: center;
  }
}
</style>
