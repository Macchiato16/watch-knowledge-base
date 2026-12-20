<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { chooseWatch } from '../../modelCompare'
import { useChronograph, clock, pad } from '../functions/useChronograph'
import { profiles, flyback } from './catalog'
import { topics } from './topics'
import TrainingDial from './TrainingDial.vue'
import Balance from './Balance.vue'
import '../patek/reader.css'

const props = defineProps<{ model?: string; topic?: string }>()
const pool = props.model ? [props.model] : topics[props.topic!].ids
const selection = defineModel<string[]>('selection')
const pair = computed(() => selection.value ?? pool.slice(0, 2))
const family = (id: string) => profiles[id].family
const has = (f: string) => pair.value.some((id) => family(id) === f)
const calendar = computed(() => pair.value.some((id) => ['auto', 'quartz', 'jumbo'].includes(family(id))))
const hasQuick = computed(() => pair.value.some((id) => id !== '15202' && family(id) !== 'chrono'))
const { running, elapsed, play, reset } = useChronograph()
const extra = ref(0),
  splitAt = ref(0),
  previous = ref<number>()
const seconds = ref(0),
  root = ref<HTMLElement>()
const paused = ref(false),
  slow = ref(false),
  split = ref(false),
  swing = ref(0)
const midnight = ref(false),
  crossed = ref(false),
  quick = ref(0)
const minutes = ref(0),
  aligned = ref(false),
  bump = ref(0)
const message = ref('')
const amount = (id: string) => Math.max(0, elapsed.value + extra.value - (flyback(id) ? splitAt.value : 0))
const time = (id: string) =>
  family(id) === 'diver' ? 610 + minutes.value : midnight.value ? (crossed.value ? 1450 : 1430) : 610
const day = (id: string) => {
  if (family(id) === 'diver') return 15
  return 1 + ((14 + (crossed.value ? 1 : 0) + (id === '15202' ? 0 : quick.value)) % 31)
}
const handTime = (id: string) => pad((time(id) / 60) % 24) + ':' + pad(time(id) % 60)
const read = (id: string) => clock(amount(id)) + '.' + pad((amount(id) * 100) % 100)
const zero = computed(() => (aligned.value ? -50 - bump.value : 0))
function resetLab() {
  reset()
  splitAt.value = extra.value = quick.value = minutes.value = bump.value = swing.value = 0
  previous.value = undefined
  midnight.value = crossed.value = aligned.value = slow.value = split.value = false
  paused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  message.value = ''
}
watch(pair, resetLab)
let frame = 0,
  last = 0,
  observer: IntersectionObserver | undefined
function tick(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  if (!has('balance')) seconds.value = now / 1000
  if (has('balance') && !paused.value) swing.value += dt * (slow.value ? 1.4 : 4)
  frame = requestAnimationFrame(tick)
}
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused.value = true
  if (!window.IntersectionObserver) {
    frame = requestAnimationFrame(tick)
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry.isIntersecting) frame = requestAnimationFrame(tick)
  })
  observer.observe(root.value!)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
function act(action: 'upper' | 'lower' | 'align' | 'time' | 'date') {
  if (action === 'upper') {
    play()
    message.value = running.value
      ? '中央橙针开始累计。再按上键可暂停，6 点小秒仍然在走。'
      : '累计时间已保留。再按上键继续，或按下键归零。'
  } else if (action === 'lower') {
    if (!running.value) {
      reset()
      splitAt.value = extra.value = 0
      previous.value = undefined
      message.value = '计时归零，走时小秒继续运行。'
    } else if (pair.value.some(flyback)) {
      previous.value = elapsed.value + extra.value - splitAt.value
      splitAt.value = elapsed.value + extra.value
      message.value =
        '飞返款回零后立即开始下一段。' +
        (pair.value.some((id) => profiles[id].cal === '2385')
          ? '2385 不能在运行中归零，继续累计原读数。'
          : '')
    } else message.value = '2385 没有飞返功能。请先按上键暂停，再按下键归零。'
  } else if (action === 'date') {
    if (midnight.value) {
      message.value = '示例已进入换日时段。请先重置至上午，再试独立快调。'
      return
    }
    quick.value++
    message.value =
      '快调使日历前进一天，时分针保持原位。' +
      (pair.value.includes('15202') ? '15202 没有这一档，日期保持原值。' : '')
  } else if (action === 'time') {
    if (crossed.value) {
      resetLab()
      return
    }
    if (midnight.value) {
      crossed.value = true
      message.value = '跨过午夜，日期随时分针一起前进了一天。'
    } else {
      midnight.value = true
      message.value = '已切到深夜 23:50。再点一次让分针越过 12 点，观察日期。'
    }
  } else if (!aligned.value) {
    aligned.value = true
    message.value = '内圈三角已对准分针。推进 5 分钟，读分针指向的内圈数字。'
  } else if (minutes.value + bump.value < 55) {
    bump.value += 5
    message.value = '零位逆移五格，读数多出 5 分钟。这解释了单向计时圈的设计。'
  } else message.value = '本轮接近 60 分钟，请重置后再练。'
}
function skip() {
  extra.value += 65
  message.value = '推进了 1 分 5 秒。注意分钟累计盘跳动一格，中央秒针多走 5 秒。'
}
function advance() {
  minutes.value += 5
  message.value = '看分针与三角零位之间的弧长，每一格代表 1 分钟。'
}
function help(id: string) {
  const { family: f, cal } = profiles[id]
  if (f === 'chrono')
    return cal === '2385'
      ? '3 点分钟 · 9 点小时 · 无飞返'
      : (id === '26238' ? '9 点分钟 · 12 点小时' : '9 点分钟 · 3 点小时') + ' · 可飞返'
  if (f === 'diver')
    return aligned.value
      ? '实际 ' + minutes.value + ' 分钟 · 内圈 ' + (minutes.value + bump.value) + ' 分钟'
      : '左上表冠控制内圈'
  if (f === 'balance') return (id === '15407' ? '金属壳' : '陶瓷壳') + ' · 同轴双摆轮'
  return id === '15202'
    ? '双针 · 拨针跨日'
    : f === 'quartz'
      ? '石英双针 · 日期快调'
      : f === 'jumbo'
        ? '双针 · 日期快调'
        : '自动三针 · 日期快调'
}
</script>
<template>
  <section ref="root" id="ap-lab" class="pp-lab pp-stack ap-lab" aria-label="爱彼功能演示">
    <div class="pp-between">
      <strong>{{ pair.length > 1 ? '同一步操作，看两款反应' : '动手试一试' }}</strong><button
        @click="resetLab"
      >
        重置
      </button>
    </div>
    <div v-if="pool.length > 2" class="pp-pair">
      <select
        v-for="(id, i) in pair"
        :key="i"
        :value="id"
        :aria-label="(i ? '右' : '左') + '侧演示型号'"
        @change="selection = chooseWatch(pair, i, $event)"
      >
        <option v-for="option in pool" :key="option" :value="option">{{ option }}</option>
      </select>
    </div>
    <div :class="pair.length > 1 ? 'pp-pair' : 'single'">
      <div v-for="id in pair" :key="id" class="sample">
        <b>{{ id }}</b><small>Cal. {{ profiles[id].cal }}</small>
        <Balance
          v-if="family(id) === 'balance'"
          :ceramic="id === '15416'"
          :split="split"
          :phase="Math.sin(swing) * 105"
          @toggle="split = !split"
        />
        <TrainingDial
          v-else
          :id="id"
          :time="time(id)"
          :day="day(id)"
          :seconds="seconds"
          :total="amount(id)"
          :ring="zero"
          :aligned="aligned"
          :running="running"
          :shift="midnight ? 6 : 0"
          @action="act"
        />
        <output v-if="family(id) === 'chrono'" :aria-label="id + ' 计时读数'" aria-live="off">{{
          read(id)
        }}</output>
        <output v-else-if="family(id) !== 'balance'">{{ handTime(id) }} · {{ day(id) }} 日</output>
        <small>{{ help(id) }}</small>
      </div>
    </div>
    <template v-if="has('chrono')">
      <div class="pp-row">
        <button class="active" @click="act('upper')">
          上键 · {{ running ? '暂停' : elapsed ? '继续' : '启动' }}
        </button>
        <button @click="act('lower')">下键 · {{ running && pair.some(flyback) ? '飞返' : '归零' }}</button>
        <button :disabled="!running" @click="skip">快进 65 秒</button>
      </div>
      <small v-if="previous !== undefined"
        >上次飞返前 {{ clock(previous) }}.{{ pad((previous * 100) % 100) }}（教学记录）</small
      >
    </template>
    <template v-if="has('diver')">
      <div class="pp-row">
        <button class="active" @click="act('align')">
          {{ aligned ? '模拟零位逆移 5 格' : '左上冠 · 对齐分针' }}
        </button>
        <button :disabled="!aligned || minutes + bump >= 55" @click="advance">经过 5 分钟</button>
      </div>
    </template>
    <div v-if="calendar" class="pp-row">
      <button v-if="hasQuick" :disabled="midnight" @click="act('date')">快调日期 +1</button>
      <button class="active" @click="act('time')">
        {{ crossed ? '回到上午' : midnight ? '拨针经过午夜' : '切到 23:50' }}
      </button>
    </div>
    <div v-if="has('balance')" class="pp-row">
      <button :aria-pressed="split" @click="split = !split">
        {{ split ? '合拢摆轮' : '沿轴展开' }}</button><button :aria-pressed="slow" @click="slow = !slow">
        慢放</button
      ><button @click="paused = !paused">{{ paused ? '继续' : '暂停' }}</button>
    </div>
    <div class="pp-note" role="status">
      {{
        message ||
        (has('balance')
          ? '点图展开两枚摆轮。红点标记摆轮的角度，中间的金色轴连接两枚摆轮。'
          : '点表上的蓝色按钮或下方同名按键。' + (pair.length > 1 ? '两表同步演示各自支持的操作。' : ''))
      }}
    </div>
    <small
      >原理示意，{{
        has('balance') ? '振幅和轴向间距为观察而简化。' : '简化表冠档位与操作步骤，实表按对应说明书操作。'
      }}{{ has('chrono') ? '快进只作用于计时读数。' : ''
      }}{{ has('diver') ? '内圈练习仅演示一小时内的读法。' : '' }}</small
    >
  </section>
</template>
<style scoped>
.ap-lab .sample {
  text-align: center;
  min-width: 0;
  text-wrap: balance;
}
.ap-lab .pp-pair {
  align-items: start;
  gap: 10px;
}
.sample output {
  display: block;
  margin-top: 8px;
  font: 600 clamp(14px, 4cqw, 19px)/1.6 var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}
.sample small {
  margin: 2px 0 8px;
}
</style>
