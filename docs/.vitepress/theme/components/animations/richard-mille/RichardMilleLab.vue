<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { clock, pad, useChronograph } from '../functions/useChronograph'
import '../patek/reader.css'

const { model } = defineProps<{ model: string }>()
const annual = ['011', '11-03', '11-05'].includes(model)
const gmt = model === '11-05'
const split = model === '65-01'
const neutral = model === '07-04'
const chrono = annual || split || model === '72-01'
const steel = 'case-' + useId()
const chapters = [
  ...(chrono ? [split ? '双秒追针' : '飞返计时'] : []),
  ...(gmt ? ['第二时区'] : []),
  annual ? '年历换月' : '表冠档位',
  ...(split ? ['快速上链'] : []),
]
const tab = ref(chapters[0])
const timing = computed(() => chrono && tab.value === chapters[0])
const { elapsed, running, lastLap, play, flyback, reset } = useChronograph()
const held = ref<number>()
const gmtHours = ref(16)
const day = ref(annual ? 30 : 15)
const month = ref(4)
const minutes = ref(610)
const turns = ref(0)
const rotations = ref(0)
const pushes = ref(0)
const gears = neutral ? ['W', 'N', 'H'] : ['W', 'D', 'H']
const gear = ref(gears[0])
const action = neutral ? '4 点选择键' : split ? '表冠中央键' : '拉出一档'
const datePoint = annual ? [160, 101] : split ? [120, 93] : model === '72-01' ? [119, 229] : [203, 229]
const gearPoint = split
  ? [196, 226]
  : model === '07-04'
    ? [160, 228]
    : model === '72-01'
      ? [235, 160]
      : [211, 105]
const prompt = computed(() => {
  switch (tab.value) {
    case '飞返计时':
      return '按 2 点启动，观察橙色中央秒针。运行中按 4 点飞返，看看下一段从哪里开始。'
    case '双秒追针':
      return '先启动，再按 10 点定格蓝针。橙针继续走，再按一次让蓝针追上。'
    case '第二时区':
      return '按左侧 9 点键，让蓝色箭头前进一小时。用外圈 24 小时刻度读第二时区。'
    case '年历换月':
      return '从 4 月 30 日向前走一天，再试 5 月 30 日。比较上方日期和右下月份。'
    case '快速上链':
      return '按左下红色按钮，观察模拟上链进度。也可以一次演示连续按压。'
    default:
      return (
        '先转动表冠，再' + (neutral || split ? '按' : '') + action + '切换档位，比较同一个旋转动作的效果。'
      )
  }
})
function wind() {
  rotations.value++
  if (gear.value === 'W') turns.value++
  if (gear.value === 'D') day.value = (day.value % 31) + 1
  if (gear.value === 'H') {
    minutes.value += 15
    if (!neutral && minutes.value % 1440 < 15) day.value = (day.value % 31) + 1
  }
}
const unsafe = computed(() => minutes.value % 1440 >= 1200 || minutes.value % 1440 < 180)
function clearTiming() {
  flyback()
  held.value = undefined
}
function setMonth(value: number) {
  month.value = value
  day.value = 30
}
function advance() {
  // Compare two ordinary month boundaries only. February needs a separate correction.
  if (day.value === (month.value === 4 ? 30 : 31)) {
    month.value++
    day.value = 1
  } else day.value++
}
function restart() {
  reset()
  held.value = undefined
  gmtHours.value = 16
  day.value = annual ? 30 : 15
  month.value = 4
  minutes.value = 610
  rotations.value = turns.value = pushes.value = 0
  gear.value = 'W'
}
const reading = (s: number) => clock(s) + '.' + (Math.floor(s * 10) % 10)
const counters = computed(() => {
  const s = elapsed.value
  if (split)
    return [
      [216, 160, 30, s / 1800],
      [104, 160, 12, s / 43200],
    ]
  if (!annual)
    return [
      [195, 108, 60, s / 3600],
      [195, 213, 24, s / 86400],
    ]
  return [
    [104, 160, 60, s / 3600],
    [160, 214, gmt ? 24 : 12, s / (gmt ? 86400 : 43200)],
  ]
})
</script>
<template>
  <section class="pp-lab rm" :aria-label="'RM ' + model + ' 功能演示'">
    <div class="pp-between">
      <strong>RM {{ model }} · 操作练习</strong><button @click="restart">重新开始</button>
    </div>
    <div v-if="chapters.length > 1" class="pp-nav">
      <button v-for="name in chapters" :key="name" :aria-pressed="tab === name" @click="tab = name">
        {{ name }}
      </button>
    </div>
    <div class="pp-split">
      <div>
        <svg viewBox="0 0 320 320" role="img" :aria-label="tab + '示意图'">
          <defs>
            <linearGradient :id="steel" x2="1" y2=".5">
              <stop stop-color="#53616b" />
              <stop offset=".32" stop-color="#ddd9cd" />
              <stop offset=".65" stop-color="#7e898e" />
              <stop offset="1" stop-color="#c4c8c7" />
            </linearGradient>
          </defs>
          <g fill="#39434b">
            <path d="M78 0H242V320H78Z" />
            <path v-if="chrono" d="M258 55l23 -7 12 38 -24 7Z" />
            <path v-if="chrono || model === '07-04'" d="M266 224l27 9 -12 37 -25 -8Z" />
            <g
              class="crown"
              :style="{ transform: 'translateX(' + (neutral || split ? 0 : gears.indexOf(gear) * 6) + 'px)' }"
            >
              <rect
                x="262"
                y="139"
                width="41"
                height="42"
                rx="7"
                :fill="gear === 'W' ? '#4e5a64' : '#ab6a32'"
              />
              <path
                :key="rotations"
                class="knurl"
                d="M280 145h20m-20 8h20m-20 8h20m-20 8h20"
                stroke="#dae1e5"
                stroke-width="2"
              />
            </g>
            <rect v-if="gmt" x="16" y="138" width="26" height="44" rx="4" />
            <path v-if="split" fill="#317ba8" d="M58 55l-22 -8 -12 36 22 10Z" />
            <path v-if="split" fill="#b44138" d="M58 264l-22 8 -12 -36 22 -10Z" />
          </g>
          <path
            d="M67 25Q160 9 253 25Q312 160 253 295Q160 311 67 295Q8 160 67 25Z"
            :fill="'url(#' + steel + ')'"
            stroke="#49565e"
            stroke-width="3"
          />
          <path
            d="M82 45Q160 32 238 45Q285 160 238 275Q160 288 82 275Q35 160 82 45Z"
            fill="#17232d"
            stroke="#34414c"
            stroke-width="6"
          />
          <g v-for="x in [74, 246]" :key="x" fill="#33414c" stroke="#eee">
            <circle v-for="y in [33, 287]" :key="y" :cx="x" :cy="y" r="5" />
            <circle :cx="x === 74 ? 48 : 272" cy="160" r="5" />
          </g>
          <g>
            <g v-for="i in 60" :key="i" :transform="'rotate(' + i * 6 + ' 160 160)'">
              <path
                :d="i % 5 ? 'M160 63v4' : 'M160 63v10'"
                :stroke="i % 5 ? '#74828a' : '#eee'"
                :stroke-width="i % 5 ? 1 : 3"
              />
            </g>
            <g v-if="gmt && !timing">
              <text
                v-for="i in 12"
                :key="i"
                :x="160 + 82 * Math.sin((i * Math.PI) / 6)"
                :y="165 - 82 * Math.cos((i * Math.PI) / 6)"
                fill="#72d2ff"
              >
                {{ i * 2 }}
              </text>
              <path
                d="M160 160V85m-6 10 6 -10 6 10"
                fill="none"
                stroke="#70d4ff"
                stroke-width="4"
                class="hands"
                :style="{ transform: 'rotate(' + gmtHours * 15 + 'deg)' }"
              />
            </g>
            <g v-if="!neutral" :transform="'translate(' + datePoint.join(' ') + ')'">
              <rect x="-16" y="-11" width="32" height="22" rx="3" fill="#eee" />
              <text y="5" fill="#192b36">{{ pad(day) }}</text>
            </g>
            <text v-if="annual" x="213" y="206">{{ month }}月</text>
            <g v-if="timing">
              <g
                v-for="[x, y, max, fraction] in counters"
                :key="x"
                :transform="'translate(' + x + ' ' + y + ')'"
              >
                <circle r="27" fill="#202e3c" stroke="#b4b8b7" />
                <text y="17" font-size="11">
                  {{
                    annual && x === 104 && !gmt
                      ? '倒计时'
                      : annual && y === 214 && !gmt
                        ? '时 / 分'
                        : max + (max >= 30 ? '分' : '时')
                  }}
                </text>
                <path
                  d="M0 0V-23"
                  stroke="#ffb05a"
                  stroke-width="2.5"
                  :transform="'rotate(' + 360 * fraction + ')'"
                />
                <path
                  v-if="annual && !gmt && y === 214"
                  d="M0 0V-16"
                  stroke="#8de1ea"
                  stroke-width="2"
                  :transform="'rotate(' + elapsed / 10 + ')'"
                />
              </g>
            </g>
            <text v-if="!annual" :x="gearPoint[0]" :y="gearPoint[1]" fill="#9fe2d4" font-size="18">
              {{ gear }}
            </text>
            <g
              class="hands"
              v-for="(angle, i) in [minutes / 2, minutes * 6]"
              :key="i"
              :style="{ transform: 'rotate(' + angle + 'deg)' }"
            >
              <path :d="i ? 'M160 170V86' : 'M160 170V109'" stroke="#111" stroke-width="8" />
              <path :d="i ? 'M160 170V86' : 'M160 170V109'" stroke="#f8f5de" stroke-width="5" />
            </g>
            <g v-if="timing">
              <path
                d="M160 179V63"
                stroke="#ff963b"
                stroke-width="3"
                :transform="'rotate(' + elapsed * 6 + ' 160 160)'"
              />
              <path
                v-if="split"
                d="M160 176V69"
                stroke="#65cbff"
                :stroke-width="held === undefined ? 1.5 : 3"
                :transform="'rotate(' + (held ?? elapsed) * 6 + ' 160 160)'"
              />
            </g>
            <circle cx="160" cy="160" r="5" fill="#eec276" />
          </g>
        </svg>
        <small>功能示意 · 仅展示当前练习涉及的部件</small>
      </div>
      <div class="pp-stack">
        <div>{{ prompt }}</div>
        <template v-if="timing">
          <div class="pp-note">
            <strong>{{ reading(elapsed) }}</strong>　{{ running ? '计时中' : elapsed ? '已暂停' : '待启动' }}
            <small v-if="held !== undefined">分段锁定　{{ reading(held) }}</small>
            <small v-if="lastLap !== undefined">上一段　{{ reading(lastLap) }}</small>
            <small v-if="annual"
              >9 点剩余
              {{ elapsed % 3600 < 1 ? '60:00' : clock(Math.ceil(3600 - (elapsed % 3600))).slice(3) }}（60
              分钟一圈）</small
            >
          </div>
          <div class="pp-row">
            <button class="active" @click="play">
              2 点 · {{ running ? '暂停' : elapsed ? '继续' : '启动' }}
            </button>
            <button
              v-if="split"
              :disabled="!running && held === undefined"
              @click="held = held === undefined ? elapsed : undefined"
            >
              10 点 · {{ held === undefined ? '定格' : '追回' }}
            </button>
            <button :disabled="split && running" @click="clearTiming">
              4 点 · {{ running && !split ? '飞返' : '归零' }}
            </button>
          </div>
          <small v-if="split">先暂停才能归零。追针定格时，主针仍可继续计时。</small>
          <small v-else>暂停后按 4 点只归零。运行中按下会立刻开始下一段。</small>
        </template>
        <template v-else-if="tab === '第二时区'">
          <div class="pp-note">当地 10:10　第二时区 {{ pad(gmtHours % 24) }}:10</div>
          <button @click="gmtHours++">9 点 · GMT +1 小时</button>
        </template>
        <template v-else-if="tab === '年历换月'">
          <div class="pp-note">
            {{ month }} 月 {{ day }} 日 ·
            {{ month === 4 ? '小月止于 30 日' : month === 5 ? '大月有 31 日' : '已跨过 5 月底'
            }}<small>年历能区分大小月，2 月底仍需人工校正。</small>
          </div>
          <div class="pp-row">
            <button @click="setMonth(4)">4 月 30 日</button><button @click="setMonth(5)">5 月 30 日</button
            ><button class="active" :disabled="month === 6" @click="advance">走一天</button>
          </div>
        </template>
        <template v-else-if="tab === '快速上链'">
          <div class="pp-note">
            已按 {{ pushes }} / 125 次<progress :value="pushes" max="125"></progress
            ><small>从停走状态估算，仅演示按压次数。</small>
          </div>
          <div class="pp-row">
            <button
              v-for="n in [1, 25]"
              :key="n"
              :disabled="pushes >= 125"
              @click="pushes = Math.min(125, pushes + n)"
            >
              8 点 · 按 {{ n }} 次</button
            ><button @click="pushes = 0">清零</button>
          </div>
        </template>
        <template v-else>
          <div class="pp-note">
            {{ gear }} ·
            {{
              gear === 'W'
                ? '手动上链 ' + turns + ' 次'
                : gear === 'N'
                  ? '空档，旋转不影响走时'
                  : gear === 'D'
                    ? '日期 ' + day + ' 日'
                    : '调时 ' + clock((minutes % 1440) * 60).slice(0, 5)
            }}
            <small v-if="gear === 'D' && unsafe">演示在夜间换历时段禁用快调，请先将时间调到白天。</small>
          </div>
          <div class="pp-row">
            <button @click="gear = gears[(gears.indexOf(gear) + 1) % 3]">
              {{ !neutral && !split && gear === 'H' ? '推回表冠' : action }} →
              {{ gears[(gears.indexOf(gear) + 1) % 3] }}
            </button>
            <button class="active" :disabled="gear === 'D' && unsafe" @click="wind">
              旋转表冠{{ gear === 'H' ? ' +15 分' : gear === 'D' ? ' +1 日' : '' }}
            </button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
<style scoped>
.rm svg {
  display: block;
  width: 100%;
  max-width: 350px;
  margin: auto;
  fill: #f4efe6;
  text-anchor: middle;
  font: bold 14px system-ui;
}
.rm .pp-between {
  align-items: center;
  margin-bottom: 12px;
}
.rm .pp-note {
  font-variant-numeric: tabular-nums;
}
.rm progress {
  display: block;
  width: 100%;
  accent-color: var(--vp-c-brand-1);
}
.hands {
  transform-origin: 160px 160px;
  transition: transform 0.45s ease-in-out;
}
.crown {
  transition: transform 0.25s ease;
}
.knurl {
  animation: wind 0.36s ease-out;
}
@keyframes wind {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .knurl {
    animation: none;
  }
  .crown,
  .hands {
    transition: none;
  }
}
</style>
