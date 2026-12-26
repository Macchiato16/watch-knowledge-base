<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import NautilusDial from './NautilusDial.vue'
import { clock, pad, useChronograph } from '../functions/useChronograph'
import './reader.css'
const { elapsed, running, lastLap, play, flyback, reset: resetChrono } = useChronograph()
const home = ref(22 * 60 + 8)
// The dial ticks independently of the stopwatch and of manual time-zone jumps.
let origin = 0
let timer: ReturnType<typeof setInterval>
onMounted(() => {
  origin = performance.now()
  timer = setInterval(() => {
    const minutes = Math.floor((performance.now() - origin) / 60000)
    if (minutes) {
      home.value += minutes
      origin += minutes * 60000
    }
  }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))
const offset = ref(0)
const dateBase = ref(18)
const local = computed(() => home.value + 60 * offset.value)
const mod = (n: number, m: number) => ((n % m) + m) % m
const date = computed(() => dateBase.value + Math.floor(local.value / 1440))
const hour = (m: number) => Math.floor(mod(m, 1440) / 60)
const light = (m: number) => hour(m) >= 6 && hour(m) < 18
const time = (m: number) => pad(hour(m)) + ':' + pad(mod(m, 60))
const crown = ref(false)
const wind = ref(0)
const task = ref(false)
const ready = computed(() => offset.value === 4 && running.value && lastLap.value !== undefined)
const message = ref('')
const blocked = computed(() => hour(local.value) >= 22 || hour(local.value) < 2)
const controls = computed(() => [
  { label: '−1 小时', icon: '−', x: 12, y: 38, disabled: offset.value <= -12 },
  { label: '+1 小时', icon: '＋', x: 12, y: 58, disabled: offset.value >= 14 },
  {
    label: running.value ? '暂停' : elapsed.value ? '继续' : '启动',
    icon: running.value ? 'Ⅱ' : '▶',
    x: 83,
    y: 20,
    disabled: false
  },
  {
    label: running.value ? '飞返' : '归零',
    icon: '↺',
    x: 83,
    y: 76,
    disabled: !running.value && !elapsed.value
  }
])
function press(i: number) {
  if (controls.value[i].disabled) return
  if (i < 2) {
    const previous = date.value
    offset.value += i ? 1 : -1
    message.value =
      previous !== date.value
        ? '跨过午夜，12 点日期针随当地时间变化。'
        : '实心针跳转一小时，家乡时间保持不变。'
  } else if (i === 2) {
    play()
    message.value = running.value
      ? '橙色中央针计秒，6 点小盘累计分钟。'
      : '计时已暂停。可以继续，或用右下键归零。'
  } else {
    flyback()
    message.value = running.value ? '两根计时针同时归零，新一段已开始。' : '计时已归零，保持停止。'
  }
}
function reset() {
  resetChrono()
  origin = performance.now()
  home.value = 22 * 60 + 8
  offset.value = 0
  dateBase.value = 18
  crown.value = false
  wind.value = 0
  message.value = ''
}
</script>
<template>
  <section id="pp-practice" class="pp-lab integrated" aria-label="5990 整表联动">
    <div class="pp-between title"><strong>5990 · 整表联动</strong></div>
    <div class="pp-split">
      <div>
        <div class="watch">
          <NautilusDial
            :local="local"
            :home="home"
            :day="date"
            :elapsed="elapsed"
            :local-day="light(local)"
            :home-day="light(home)"
          />
          <button
            v-for="(key, i) in controls"
            :key="i"
            class="pp-pin pusher"
            :disabled="key.disabled"
            :style="{ left: key.x + '%', top: key.y + '%' }"
            :aria-label="'表壳' + key.label"
            @click="press(i)"
          >
            <span>{{ key.icon }}</span>
          </button>
          <button
            class="pp-pin pusher crown"
            :class="{ pulled: crown }"
            :aria-expanded="crown"
            aria-label="调节表冠"
            @click="crown = !crown"
          >
            <span :style="{ transform: 'rotate(' + wind * 90 + 'deg)' }">⚙</span>
          </button>
        </div>
        <div class="readings">
          <div v-for="(m, i) in [local, home]" :key="i">
            <small
              >{{ i ? '家乡' : '当地' }} · {{ light(m) ? '昼' : '夜' }}
              {{ i ? '' : mod(date - 1, 31) + 1 + ' 日' }}</small
            >
            <b>{{ time(m) }}</b>
          </div>
          <div>
            <small>{{ running ? '计时中' : '计时' }} · 分秒</small
            ><b>{{ pad(elapsed / 60) }}:{{ pad(elapsed % 60) }}.{{ Math.floor(elapsed * 10) % 10 }}</b>
          </div>
        </div>
      </div>
      <div class="pp-stack">
        <div class="actions">
          <button
            v-for="(key, i) in controls"
            :key="i"
            :disabled="key.disabled"
            :class="{ active: i === 2 && !running }"
            @click="press(i)"
          >
            {{ key.label }}
          </button>
        </div>
        <div class="pp-note" role="status">
          {{
            message ||
            '点表壳左侧调时区，右侧操作计时。试着启动后连按两次左下键，观察跨日时秒针是否继续走。'
          }}
        </div>
        <small v-if="lastLap !== undefined"
          >上一段练习 {{ clock(lastLap) }}.{{ Math.floor(lastLap * 10) % 10 }}</small
        >
        <button :aria-expanded="crown" @click="crown = !crown">
          表冠与日期校正 {{ crown ? '−' : '＋' }}
        </button>
        <div v-if="crown" class="pp-stack">
          <small>表冠拉出调时，两地同调。调时不影响计时。</small>
          <div class="pp-row">
            <button @click="home -= 10">−10 分</button><button @click="home += 10">+10 分</button>
          </div>
          <div class="pp-row">
            <button @click="wind++">上链 · {{ wind }} 次</button
            ><button :disabled="blocked" @click="dateBase++">日期孔 +1 日</button>
          </div>
          <small v-if="blocked">当地 22:00 至次日 02:00 暂停日期孔校正。</small>
          <small>上链次数仅作练习记录，不换算剩余动力。</small>
        </div>
      </div>
    </div>
    <div v-if="task" class="pp-note mission" role="status">
      {{
        ready
          ? '完成了。两地相差 4 小时，飞返后的计时仍在继续。'
          : '让当地比家乡快 4 小时，启动计时并完成一次飞返。'
      }}
    </div>
    <div class="pp-between footer">
      <button :aria-pressed="task" @click="task = !task">
        {{ task ? '结束练习' : '试做一题' }}</button><button @click="reset">重置整表</button>
    </div>
    <small
      >教学示意 · 时分按分钟步进，计时独立运行。白窗表示白天，蓝窗表示夜晚。橙色用于突出计时秒针。</small
    >
  </section>
</template>
<style scoped>
.integrated {
  scroll-margin-top: 82px;
}
.title,
.footer {
  margin-bottom: 12px;
}
.watch {
  position: relative;
  overflow: hidden;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 12px;
  box-shadow: inset 0 0 0 1px var(--vp-c-divider);
}
.pusher {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  touch-action: manipulation;
}
.pusher span {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  background: #19496d;
  color: white;
  border: 1.6px solid white;
  border-radius: 50%;
  box-shadow: 0 2px 6px #0003;
  font: 600 16px/1 system-ui;
  transition: transform 0.12s;
}
.pusher:active span {
  transform: scale(0.84);
}
.crown {
  left: 92%;
  top: 47.5%;
}
.crown.pulled span {
  outline: 2px solid var(--vp-c-brand-1);
}
.crown span {
  background: #fff;
  color: #19496d;
  border-color: #567;
}
.readings {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  text-align: center;
  gap: 3px;
  margin-top: 10px;
}
.readings b {
  font-variant-numeric: tabular-nums;
}
.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  grid-auto-flow: column;
  gap: 6px;
}
.footer,
.mission {
  margin-top: 12px;
}
@container (min-width:620px) {
  .integrated .pp-split {
    grid-template-columns: 1.2fr 1fr;
    align-items: start;
    gap: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pusher span {
    transition: none;
  }
}
</style>
