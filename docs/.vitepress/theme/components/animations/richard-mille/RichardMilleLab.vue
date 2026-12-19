<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import { clock, pad } from '../functions/useChronograph'
import { models, reading, useLesson, type Model } from './useLesson'
import { richardMille } from './study'
import PinionDemo from './PinionDemo.vue'
import '../patek/reader.css'

const { model } = defineProps<{ model: Model }>()
const {
  split,
  gmt,
  lifestyle,
  annual,
  neutral,
  chrono,
  race,
  topics,
  topic,
  elapsed,
  running,
  lastLap,
  held,
  pushes,
  gear,
  spins,
  minutes,
  time,
  away,
  gears,
  gearLabel,
  day,
  month,
  feedback,
  warning,
  progress,
  steps,
  select,
  mark,
  start,
  zero,
  separate,
  boost,
  travel,
  changeGear,
  rotate,
  sample,
  advance,
  restart,
} = useLesson(model)
const uid = useId()
const design = models[model]
const photo = computed(() =>
  richardMille.extra[model].find(([name]) => name === design.photo[topics.indexOf(topic.value)]),
)
const photoTip = computed(() => {
  const view = photo.value
  if (!view) return ''
  return split && topic.value === race ? view[4]?.[3] : view[3][3]
})
const date = annual ? [170, 105] : split ? [133, 90] : lifestyle ? [130, 223] : [202, 225]
const selector = split ? [217, 219] : lifestyle ? [242, 160] : [216, 98]
const small = split ? [170, 214] : annual ? [gmt ? 219 : 224, 160] : [116, 160]
const seconds = ref(0)
let timer: number
onMounted(() => {
  if (chrono) {
    const start = performance.now()
    timer = window.setInterval(() => (seconds.value = (performance.now() - start) / 1000), 250)
  }
})
onUnmounted(() => clearInterval(timer))
const counters = computed(() => {
  const s = elapsed.value
  if (split)
    return [
      [226, 160, 30, s / 1800],
      [114, 160, 12, s / 43200],
    ]
  if (lifestyle)
    return [
      [202, 107, 60, s / 3600],
      [202, 212, 24, s / 86400],
    ]
  return [
    [gmt ? 123 : 116, 160, 60, s / 3600],
    [170, 214, gmt ? 24 : 12, s / (gmt ? 86400 : 43200)],
  ]
})
const gearAction = computed(() =>
  neutral ? '4 点选择键' : split ? '表冠中央键' : gear.value === 2 ? '推回表冠' : '拉出一档',
)
const gearHint = computed(() => gearAction.value + ' → ' + gears[(gear.value + 1) % 3])
const runningText = computed(() => (running.value ? '暂停' : elapsed.value ? '继续' : '启动'))
const resetText = computed(() => (running.value && !split ? '飞返' : '归零'))
const tip = computed(() => steps[topic.value][progress.value] ?? '练习完成，可继续自由操作。')
const guide = computed(() =>
  topic.value === race
    ? split
      ? '蓝针读分段，橙针读总时间。'
      : '运行时按右下键飞返，暂停后按同一键归零。'
    : topic.value === '表冠档位'
      ? neutral
        ? '按 4 点键换档，点表冠旋转。'
        : '点表冠换档，上下滑动表冠或点下方按钮旋转。'
      : topic.value === '第二时区'
        ? '橙色箭头配外圈 24 小时刻度。'
        : topic.value === '快速上链'
          ? '按压次数仅作教学示意，不代表实测动力。'
          : topic.value === '小齿轮'
            ? '观察计时轮系如何接合。'
            : '比较大小月，2 月底单独模拟人工校正。',
)
let downY = 0,
  dragged = false
function begin(e: PointerEvent) {
  downY = e.clientY
  dragged = false
  const button = e.currentTarget as HTMLElement
  button.setPointerCapture(e.pointerId)
}
function drag(e: PointerEvent) {
  if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId) || Math.abs(e.clientY - downY) < 18)
    return
  dragged = true
  downY = e.clientY
  rotate()
}
function crown(e: MouseEvent) {
  if (!dragged || !e.detail) neutral ? rotate() : changeGear()
  dragged = false
}
</script>
<template>
  <section id="rm-lab" class="pp-lab rm" :aria-label="'RM ' + model + ' 功能演示'">
    <div class="pp-between">
      <strong>RM {{ model }} · 操作练习</strong><button @click="restart">重新开始</button>
    </div>
    <div class="pp-nav" :class="{ four: topics.length === 4 }" v-if="topics.length > 1">
      <button v-for="t in topics" :key="t" :aria-pressed="topic === t" @click="select(t)">{{ t }}</button>
    </div>
    <div class="lesson">
      <b>{{ progress }} / {{ steps[topic].length }}</b
      >　{{ tip }}<small>{{ guide }}</small>
    </div>
    <div class="pp-split">
      <div>
        <div class="case" :style="{ '--metal': design.case, '--trim': design.trim }">
          <svg viewBox="0 0 340 320" aria-hidden="true">
            <defs>
              <linearGradient :id="uid" x2="1" y2=".5">
                <stop stop-color="#131f28" stop-opacity=".4" />
                <stop offset=".33" stop-color="#fff" stop-opacity=".36" />
                <stop offset=".72" stop-color="#091119" stop-opacity=".16" />
                <stop offset="1" stop-color="white" stop-opacity=".28" />
              </linearGradient>
              <path
                :id="uid + 'body'"
                :d="
                  model === '011'
                    ? 'M91 27Q170 14 249 27Q310 160 249 293Q170 306 91 293Q30 160 91 27Z'
                    : 'M86 28L254 28L274 54Q305 160 274 266L254 292H86L66 266Q35 160 66 54Z'
                "
              />
            </defs>
            <path
              d="M98 0H242L250 50V270L242 320H98L90 270V50Z"
              :fill="model === '011' ? '#a93236' : gmt ? '#5482a0' : neutral ? '#e0ded6' : '#27313b'"
            />
            <path d="M106 12H234M106 308H234" stroke="#0005" stroke-width="7" />
            <g stroke="#162432" stroke-width="2" fill="#354654">
              <path v-if="chrono" d="M263 57l24 -9 15 42 -26 8Z" :fill="running ? '#40856d' : '#3d4853'" />
              <path
                v-if="chrono || neutral"
                d="M276 222l26 8 -15 42 -24 -9Z"
                :fill="neutral ? '#178d8d' : '#3d4853'"
              />
              <path v-if="split" d="M77 57l-24 -9 -15 42 26 8Z" fill="#4b9fd2" />
              <path v-if="split" :key="pushes" class="press" d="M64 222l-26 8 15 42 24 -9Z" fill="#c33839" />
              <rect v-if="gmt" x="33" y="140" width="28" height="40" rx="7" />
              <g
                class="wheel"
                :style="{ transform: 'translateX(' + (neutral || split ? 0 : gear * 6) + 'px)' }"
              >
                <rect
                  x="273"
                  y="140"
                  width="42"
                  height="40"
                  rx="7"
                  :fill="split ? '#3d916d' : model === '11-03' ? '#d8ac34' : gmt ? '#ce6022' : '#455466'"
                />
                <path
                  :key="spins"
                  class="grooves"
                  d="M287 144h24m-24 8h24m-24 8h24m-24 8h24"
                  stroke="#fff9"
                />
                <rect v-if="split" x="313" y="148" width="7" height="24" rx="2" fill="#c5d1cd" />
              </g>
            </g>
            <use :href="'#' + uid + 'body'" fill="var(--metal)" stroke="#343d46" stroke-width="2" />
            <use :href="'#' + uid + 'body'" :fill="'url(#' + uid + ')'" />
            <path
              d="M102 52H238Q253 52 257 72Q280 160 257 248Q253 268 238 268H102Q87 268 83 248Q60 160 83 72Q87 52 102 52Z"
              fill="#19232d"
              stroke="#35424c"
              stroke-width="5"
            />
            <g v-for="side in [-1, 1]" :key="side" :transform="'translate(170 160) scale(' + side + ' 1)'">
              <path
                d="M3 -15L48 -88L66 -78L20 0L66 78L48 88L0 15M28 -8L70 -35M28 8L70 35"
                stroke="#354450"
                stroke-width="5"
                fill="none"
              />
              <g
                v-for="[x, y] in [
                  [45, -120],
                  [89, -94],
                  [107, -35],
                  [107, 35],
                  [89, 94],
                  [45, 120],
                ]"
                :key="y"
                :transform="'translate(' + x + ' ' + y + ')'"
              >
                <circle r="5" fill="#27343c" stroke="#dde1df" />
                <path d="M-3 0H3M0 -3V3" stroke="#9ea7af" stroke-width="2" />
              </g>
            </g>
            <g
              v-for="n in 60"
              :opacity="gmt && n % 5 === 0 ? 0 : 1"
              :key="n"
              :transform="'rotate(' + n * 6 + ' 170 160)'"
            >
              <path
                :d="n % 5 ? 'M170 70v3' : 'M170 69v7'"
                :stroke="n % 5 ? '#85929a' : 'var(--trim)'"
                :stroke-width="n % 5 ? 1 : 3"
              />
            </g>
            <g v-if="gmt">
              <text
                v-for="n in 12"
                :key="n"
                :x="170 + 83 * Math.sin((n * Math.PI) / 6)"
                :y="164 - 94 * Math.cos((n * Math.PI) / 6)"
                fill="#ffae61"
                stroke="#17232d"
                stroke-width="2.5"
                paint-order="stroke"
                font-size="11"
              >
                {{ n * 2 }}
              </text>
            </g>
            <g v-else-if="!neutral">
              <text x="170" y="85">12</text>
              <text v-if="!chrono" x="91" y="165">9</text>
              <text v-if="!chrono" x="246" y="165">3</text>
            </g>
            <g v-if="!neutral" :transform="'translate(' + date.join(' ') + ')'">
              <rect
                :x="annual ? -15 : -10"
                :y="annual ? -11 : -16"
                :width="annual ? 30 : 20"
                :height="annual ? 22 : 32"
                rx="3"
                fill="#f0efe9"
                :stroke="split ? '#73dbac' : '#ddd'"
                stroke-width="2"
              />
              <text v-if="annual" y="5" fill="#131b24">{{ pad(day) }}</text>
              <text v-else fill="#131b24" font-size="13">
                <tspan x="0" y="-1">{{ pad(day)[0] }}</tspan>
                <tspan x="0" y="12">{{ pad(day)[1] }}</tspan>
              </text>
              <path v-if="annual" d="M0 -11V11" stroke="#aaa" />
            </g>
            <text v-if="annual" x="217" y="205" font-size="12">{{ month }}月</text>
            <g v-if="chrono">
              <g v-for="[x, y, max, v] in counters" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
                <circle r="26" fill="#202e38" stroke="#a5aeb2" />
                <circle
                  v-if="gmt && max === 60"
                  r="19"
                  fill="none"
                  stroke="#f59746"
                  stroke-width="2"
                  stroke-dasharray="1 3.97"
                />
                <circle
                  r="23"
                  fill="none"
                  :stroke="gmt && max === 60 ? '#76caf1' : '#82939d'"
                  stroke-width="3"
                  stroke-dasharray="1 5.02"
                />
                <text y="15" font-size="10">
                  {{ annual && !gmt ? (x === 116 ? '倒计时' : '时 / 分') : max + (max >= 30 ? '分' : '时') }}
                </text>
                <path
                  d="M0 3V-22"
                  :stroke="lifestyle && max === 24 ? '#6ddd98' : '#ffad59'"
                  stroke-width="2.5"
                  :transform="'rotate(' + 360 * v + ')'"
                />
                <path
                  v-if="annual && !gmt && y === 214"
                  d="M0 0V-16"
                  stroke="#8de1ea"
                  stroke-width="2"
                  :transform="'rotate(' + elapsed / 10 + ')'"
                />
              </g>
              <g :transform="'translate(' + small.join(' ') + ')'">
                <circle r="23" fill="#1b2934" stroke="#86bfde" />
                <text y="13" font-size="10">小秒</text>
                <path
                  d="M0 3V-19"
                  stroke="#88d3ff"
                  stroke-width="2"
                  :transform="'rotate(' + seconds * 6 + ')'"
                />
              </g>
            </g>
            <g v-if="neutral" transform="translate(165 221)" class="vertical">
              <rect x="-14" y="-30" width="25" height="60" rx="4" fill="#10161c" stroke="#859697" />
              <text
                v-for="(g, i) in gears"
                :key="g"
                x="-2"
                :y="23 - i * 18"
                :fill="gear === i ? '#89eddf' : '#ddd'"
              >
                {{ g }}
              </text>
              <path
                class="needle"
                :style="{ transform: 'rotate(' + [-31, 0, 31][gear] + 'deg)' }"
                d="M44 -4L10 0L44 4Z"
                fill="#86eff0"
              />
            </g>
            <g v-else-if="!annual" :transform="'translate(' + selector.join(' ') + ')'">
              <circle r="22" fill="#15202a" />
              <text
                v-for="(g, i) in gears"
                :key="g"
                :x="(i - 1) * 16"
                :y="i === 1 ? -10 : -2"
                font-size="12"
                :fill="gear === i ? '#ffe08d' : '#dcdfe0'"
              >
                {{ g }}
              </text>
              <path
                d="M-3 10L0 -3L3 10Z"
                fill="#ffc450"
                class="needle"
                :style="{ transform: 'rotate(' + (gear - 1) * 47 + 'deg)' }"
              />
            </g>
            <path
              v-if="gmt"
              d="M170 160V78m-6 11 6 -11 6 11"
              class="moving"
              fill="none"
              stroke="#ff943d"
              stroke-width="3"
              :style="{ transform: 'rotate(' + away / 4 + 'deg)' }"
            />
            <g
              v-for="(angle, i) in [minutes / 2, minutes * 6]"
              :key="i"
              class="moving"
              :style="{ transform: 'rotate(' + angle + 'deg)' }"
            >
              <path :d="i ? 'M170 170V88' : 'M170 170V110'" stroke="#111" stroke-width="7" />
              <path :d="i ? 'M170 170V88' : 'M170 170V110'" stroke="#f6f2e6" :stroke-width="i ? 4 : 5" />
            </g>
            <path
              v-if="chrono"
              d="M170 176V68"
              stroke="#ff963b"
              stroke-width="3"
              :transform="'rotate(' + elapsed * 6 + ' 170 160)'"
            />
            <path
              v-if="split"
              d="M170 175V70"
              stroke="#65cbff"
              :stroke-width="held === undefined ? 1.5 : 3"
              :transform="'rotate(' + (held ?? elapsed) * 6 + ' 170 160)'"
            />
            <circle cx="170" cy="160" r="5" fill="#e7cb8c" />
          </svg>
          <button v-if="chrono" class="hit top" :aria-label="'2 点' + runningText" @click="start">
            <span>{{ runningText }}</span>
          </button>
          <button v-if="chrono" class="hit bottom" :aria-label="'4 点' + resetText" @click="zero">
            <span>{{ resetText }}</span>
          </button>
          <button v-if="split" class="hit left top" aria-label="10 点追针" @click="separate">
            <span>{{ held === undefined ? '定格' : '追回' }}</span>
          </button>
          <button v-if="split" class="hit left bottom" aria-label="8 点快速上链" @click="boost()">
            <span>补链</span>
          </button>
          <button v-if="gmt" class="hit left middle" aria-label="9 点 GMT" @click="travel">
            <span>GMT</span>
          </button>
          <button v-if="neutral" class="hit bottom" aria-label="4 点选择键" @click="changeGear">
            <span>换档</span>
          </button>
          <button
            class="hit middle"
            :aria-label="neutral ? '旋转表冠' : gearAction"
            @pointerdown="begin"
            @pointermove="drag"
            @click="crown"
          >
            <span>{{ neutral ? '旋转' : '换档' }}</span>
          </button>
        </div>
        <div class="pp-between read">
          <b>{{ time }} · {{ annual ? gear + ' 档' : gears[gear] }} {{ gearLabel }}</b
          ><span v-if="chrono">{{ reading(elapsed) }}</span>
        </div>
      </div>
      <div class="pp-stack">
        <div class="pp-note" role="status" :class="{ warn: warning }">
          {{ feedback || '点表身按键或使用下方按钮。' }}
        </div>
        <template v-if="topic === race || topic === '小齿轮'">
          <small v-if="held !== undefined">蓝针定格 {{ reading(held) }}</small>
          <small v-if="lastLap !== undefined">上一段 {{ reading(lastLap) }}</small>
          <small v-if="annual"
            >9 点剩余
            {{ elapsed % 3600 < 1 ? '60:00' : clock(Math.ceil(3600 - (elapsed % 3600))).slice(3) }}
            <template v-if="gmt"> · 累计 {{ clock(elapsed % 3600).slice(3) }}</template></small
          >
          <div class="pp-row">
            <button class="active" @click="start">2 点 · {{ runningText }}</button>
            <button v-if="split" @click="separate">10 点 · {{ held === undefined ? '定格' : '追回' }}</button>
            <button @click="zero">4 点 · {{ resetText }}</button>
          </div>
          <PinionDemo v-if="topic === '小齿轮'" :running="running" />
        </template>
        <template v-else-if="topic === '第二时区'">
          <b>当地 {{ time }}　第二时区 {{ clock((away % 1440) * 60).slice(0, 5) }}</b>
          <button @click="travel">9 点 · GMT +1 小时</button>
          <button v-if="progress === 1" @click="mark(topic, 1)">已核对第二时区</button>
        </template>
        <template v-else-if="topic === '年历换月'">
          <b>{{ month }} 月 {{ day }} 日</b>
          <div class="pp-row">
            <button v-for="m in [4, 5, 2]" :key="m" @click="sample(m)">
              {{ m }} 月 {{ m === 2 ? 28 : 30 }} 日
            </button>
          </div>
          <button class="active" @click="advance">
            {{ month === 2 && day >= 28 ? '模拟人工校正' : '走一天' }}
          </button>
        </template>
        <template v-else-if="topic === '快速上链'">
          <b>按压 {{ pushes }} / 125 次</b><progress :value="pushes" max="125"></progress>
          <div class="pp-row">
            <button @click="boost()">按 1 次</button><button @click="boost(25)">模拟按 25 次</button>
          </div>
        </template>
        <template v-else>
          <div class="pp-row">
            <button @click="changeGear">{{ gearHint }}</button><button class="active" @click="rotate">
              旋转表冠{{ gear === 2 ? ' +15 分' : '' }}
            </button>
          </div>
        </template>
        <div v-if="photo" class="detail">
          <img loading="lazy" :src="withBase(photo[1])" :alt="'RM ' + model + ' ' + photo[0]" />
          <small
            ><b>{{ photo[0] }} · 点图放大</b><br />{{ photoTip }}</small
          >
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.rm .pp-between {
  align-items: center;
}
.rm .four {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
@container (min-width:560px) {
  .rm .four {
    grid-template-columns: repeat(4, 1fr);
  }
}
.rm .pp-nav,
.lesson {
  margin-top: 10px;
}
.lesson {
  margin-bottom: 12px;
}
.lesson b,
.read {
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}
.read {
  font-size: 0.93em;
  margin-top: 8px;
}
.case {
  position: relative;
  max-width: 360px;
  margin: auto;
}
.case svg {
  display: block;
  width: 100%;
  fill: #f4efe7;
  text-anchor: middle;
  font: bold 14px system-ui;
}
.rm .case .hit {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 17%;
  min-width: 44px;
  height: 18%;
  min-height: 44px;
  left: 84%;
  background: transparent;
  box-shadow: none;
  padding: 0;
  color: var(--vp-c-brand-1);
}
.case .hit span {
  background: var(--vp-c-bg, #fff);
  border-radius: 4px;
  padding: 0 2px;
  position: absolute;
  white-space: nowrap;
  left: 40%;
  font-weight: bold;
}
.case .top {
  top: 23%;
}
.top span {
  bottom: 100%;
}
.case .bottom {
  top: 77%;
}
.bottom span {
  top: 100%;
}
.rm .case .middle {
  top: 50%;
  left: 90%;
  touch-action: none;
}
.case .hit.middle:not(.left) span {
  left: auto;
  right: 3%;
}
.middle span {
  top: 96%;
}
.rm .case .left {
  left: 16%;
}
.rm .case .middle.left {
  left: 10%;
}
.case .left.middle span {
  font-size: 12px;
  right: 42%;
}
.left span {
  left: auto;
  right: 46%;
}
.rm .case .hit:hover,
.rm .case .hit:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
}
.rm .case .hit:active {
  background: var(--vp-c-brand-soft);
}
.needle {
  transform-origin: 0 9px;
  transition: transform 0.3s ease;
}
.vertical .needle {
  transform-origin: 44px 0;
}
.moving {
  transform-origin: 170px 160px;
  transition: transform 0.38s ease;
}
.wheel {
  transition: transform 0.28s;
}
.grooves {
  animation: turn 0.35s ease;
}
.press {
  animation: push 0.24s ease;
}
@keyframes turn {
  to {
    transform: translateY(8px);
  }
}
@keyframes push {
  50% {
    transform: translateX(6px);
  }
}
.detail {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 10px;
  align-items: center;
}
.rm .detail img {
  width: 100%;
  margin: 0;
  cursor: zoom-in;
  border-radius: 8px;
  max-height: 145px;
  object-fit: contain;
}
.warn {
  border-left: 3px solid #c78240;
}
progress {
  width: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .grooves,
  .press {
    animation: none;
  }
  .moving,
  .wheel,
  .needle {
    transition: none;
  }
}
</style>
