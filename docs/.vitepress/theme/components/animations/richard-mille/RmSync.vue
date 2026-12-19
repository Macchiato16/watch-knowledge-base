<script setup lang="ts">
import { computed, ref } from 'vue'
import { useChronograph } from '../functions/useChronograph'
import { groups } from './groups'
import RmPhoto from './RmPhoto.vue'
import '../patek/reader.css'

const props = defineProps<{ group: 'chrono' | 'auto' | 'thin' }>()
const ids = groups[props.group].ids
const { elapsed, running, play, reset: stopClock } = useChronograph()
const base = ref(0),
  last = ref(0),
  held = ref<number>()
const lap = computed(() => elapsed.value - base.value)
const info = ref('')
function toggle() {
  play()
  info.value = running.value
    ? '三款一起走。现在按 4 点键，观察哪根针继续原来的计时。'
    : '三款已暂停。按 4 点键可一起归零。'
}
function zero() {
  if (!running.value) {
    reset()
    info.value = '三款都已归零。'
    return
  }
  last.value = lap.value
  base.value = elapsed.value
  info.value = '前两款飞返后开始下一段。65-01 仍在计时，需先暂停才能归零。'
}
function split() {
  if (held.value !== undefined) {
    held.value = undefined
    info.value = '蓝针追回主针，两针重新重合。'
  } else if (running.value) {
    held.value = elapsed.value
    info.value = '蓝针停在分段读数，橙针继续。再按一次 10 点键追回。'
  } else info.value = '先按 2 点键启动，再按 10 点键定格追针。'
}

const sport = ref(false),
  swing = ref(0)
function mode() {
  sport.value = !sport.value
  info.value = sport.value
    ? '35-03 两片配重展开至相对位置，暂停自动上链。手表仍在走。'
    : '两片配重重新并拢，恢复自动上链。'
}
function shake() {
  swing.value++
  info.value = sport.value
    ? '左边的摆陀仍可上链，右边两片配重保持平衡。'
    : '两枚摆陀都能随手腕运动为发条补充动力。'
}
const gear = ref(0),
  date = ref(15),
  turns = ref(0),
  minutes = ref([10, 10])
function pull() {
  gear.value = (gear.value + 1) % 3
  info.value = [
    '两枚表冠都推回原位，可以手动上链。',
    '同样拉出一档，左边调日期，右边已经可以调时。',
    '左边拉到调时档，右边已在最外档，保持原位。',
  ][gear.value]
}
function rotate() {
  if (!gear.value) {
    turns.value++
    info.value = '两款均在上链。观察表冠的刻纹。'
    return
  }
  minutes.value[1] += 15
  if (gear.value === 1) date.value = (date.value % 31) + 1
  else minutes.value[0] += 15
  info.value = gear.value === 1 ? '左边日期前进一天，右边分针前进 15 分钟。' : '两款的分针都前进了 15 分钟。'
}
function reset() {
  stopClock()
  last.value = base.value = gear.value = swing.value = turns.value = 0
  held.value = undefined
  sport.value = false
  date.value = 15
  minutes.value = [10, 10]
  info.value = ''
}
const seconds = (n: number) => n.toFixed(1) + ' s'
</script>
<template>
  <section class="pp-lab rm-sync pp-stack" aria-label="同步操作练习">
    <div class="pp-between"><strong>同步练习 · 结构示意</strong><button @click="reset">重来</button></div>
    <div class="dials" :style="{ '--n': ids.length }">
      <div v-for="(id, i) in ids" :key="id">
        <b>{{ id }}</b>
        <div class="instrument">
          <svg v-if="group === 'chrono'" viewBox="0 0 120 134" :aria-label="id + ' 计时指针'" role="img">
            <rect
              x="10"
              y="9"
              width="100"
              height="116"
              rx="32"
              fill="var(--vp-c-bg-soft)"
              stroke="currentColor"
            />
            <g stroke="currentColor" stroke-width="1.5">
              <path
                v-for="j in 60"
                :key="j"
                :d="'M60 22v' + (j % 5 ? 2 : 6)"
                :transform="'rotate(' + j * 6 + ' 60 67)'"
              />
            </g>
            <text x="60" y="45">60</text>
            <text x="60" y="102">{{ i === 2 ? '追针' : '飞返' }}</text>
            <path
              v-if="i === 2"
              d="M60 78V24"
              stroke="#4d94e0"
              stroke-width="5"
              :transform="'rotate(' + (held ?? elapsed) * 6 + ' 60 67)'"
            />
            <path
              d="M60 79V24"
              stroke="#eb7026"
              stroke-width="2.6"
              :transform="'rotate(' + (i === 2 ? elapsed : lap) * 6 + ' 60 67)'"
            />
            <circle cx="60" cy="67" r="4" fill="currentColor" />
            <path d="M108 24l3 10M111 98l-3 10" stroke="#df8f48" stroke-width="7" />
            <path v-if="i === 2" d="M12 24L9 34" stroke="#4d94e0" stroke-width="7" />
          </svg>
          <svg v-else-if="group === 'auto'" viewBox="0 0 140 128" role="img" :aria-label="id + ' 摆陀'">
            <circle cx="70" cy="64" r="56" stroke="currentColor" fill="var(--vp-c-bg-soft)" />
            <g
              class="moving"
              :style="{ transform: 'rotate(' + (i && sport ? 0 : swing % 2 ? 75 : 0) + 'deg)' }"
            >
              <g
                v-for="direction in [-1, 1]"
                :key="direction"
                class="moving"
                :style="{ transform: 'rotate(' + (i && sport ? -45 * direction : 0) + 'deg)' }"
              >
                <g :transform="'translate(70 64) scale(' + direction + ' 1)'">
                  <path d="M2 52A52 52 0 0 0 52 0H33A33 33 0 0 1 2 33Z" :fill="i ? '#559cac' : '#bc8953'" />
                  <path d="M0 0L28 29M0 0L0 46" :stroke="i ? '#559cac' : '#bc8953'" stroke-width="5" />
                  <circle v-if="!i" cx="33" cy="26" r="6" fill="#594639" stroke="#edcf90" />
                </g>
              </g>
            </g>
            <circle cx="70" cy="64" r="7" fill="currentColor" />
          </svg>
          <svg v-else viewBox="0 0 140 126" role="img" :aria-label="id + ' 表冠和指针'">
            <rect
              x="9"
              y="6"
              width="96"
              height="114"
              rx="30"
              stroke="currentColor"
              fill="var(--vp-c-bg-soft)"
            />
            <g stroke="currentColor" stroke-width="3">
              <path v-for="j in 12" :key="j" d="M57 20v6" :transform="'rotate(' + j * 30 + ' 57 63)'" />
            </g>
            <path
              d="M57 63V39"
              stroke="currentColor"
              stroke-width="4"
              class="hands"
              :style="{ transform: 'rotate(' + (300 + minutes[i] / 2) + 'deg)' }"
            />
            <path
              d="M57 68V25"
              stroke="#d87d35"
              stroke-width="2.8"
              class="hands"
              :style="{ transform: 'rotate(' + minutes[i] * 6 + 'deg)' }"
            />
            <g v-if="!i">
              <rect x="65" y="78" width="21" height="17" fill="var(--vp-c-bg)" stroke="currentColor" />
              <text x="75" y="91">{{ date }}</text>
            </g>
            <path d="M105 63h19" stroke="currentColor" stroke-width="4" />
            <g
              class="moving"
              :style="{ transform: 'translateX(' + (i ? Math.min(gear, 1) : gear) * 8 + 'px)' }"
            >
              <rect x="104" y="51" width="15" height="24" rx="4" fill="#b2844c" />
              <path
                :key="turns"
                class="turn"
                d="M106 56h11m-11 5h11m-11 5h11m-11 5h11"
                stroke="#fff"
                stroke-width="1.6"
              />
            </g>
          </svg>
          <template v-if="group === 'chrono'">
            <button class="pp-pin control top" :aria-label="id + ' 右上启停，同步三款'" @click="toggle">
              2
            </button>
            <button class="pp-pin control low" :aria-label="id + ' 右下飞返或归零，同步三款'" @click="zero">
              4
            </button>
            <button v-if="i === 2" class="pp-pin control left top" aria-label="65-01 左上追针" @click="split">
              10
            </button>
          </template>
          <button
            v-else-if="group === 'auto' && i === 1"
            class="pp-pin control left low"
            aria-label="运动模式开关"
            :aria-pressed="sport"
            @click="mode"
          >
            7
          </button>
          <button
            v-else-if="group === 'thin'"
            class="pp-pin control crown"
            :aria-label="id + ' 切换表冠档位'"
            @click="pull"
          ></button>
        </div>
        <template v-if="group === 'chrono'">
          <strong>{{ seconds(i === 2 ? elapsed : lap) }}</strong>
          <small v-if="i === 2">{{ held === undefined ? '双针重合' : '蓝针 ' + seconds(held) }}</small>
          <small v-else>{{ last ? '上段 ' + seconds(last) : '可飞返' }}</small>
        </template>
        <template v-else-if="group === 'auto'"
          ><small>{{ i ? (sport ? 'OFF · 暂停上链' : 'ON · 自动上链') : '制表师调配重' }}</small></template
        >
        <template v-else
          ><strong>{{ gear === 0 ? '上链' : i || gear === 2 ? '调时' : '调日期' }}</strong>
          <small
            >{{ i ? '无日期档' : ['W 档', 'D 档', 'H 档'][gear]
            }}{{ !gear ? ' · ' + turns + ' 次' : '' }}</small
          ></template
        >
      </div>
    </div>
    <div class="pp-row">
      <template v-if="group === 'chrono'"
        ><button @click="toggle">2 点 · {{ running ? '暂停' : '启动' }}</button
        ><button @click="zero">4 点 · {{ running ? '试飞返' : '归零' }}</button
        ><button @click="split">10 点 · {{ held === undefined ? '定格' : '追回' }}</button></template
      >
      <template v-else-if="group === 'auto'"
        ><button @click="shake">模拟摆腕</button
        ><button :aria-pressed="sport" @click="mode">35-03 · 7 点运动键</button></template
      >
      <template v-else
        ><button @click="pull">{{ ['拉出一档', '再拉一档', '推回原位'][gear] }}</button
        ><button @click="rotate">转动表冠</button></template
      >
    </div>
    <div class="pp-note" role="status">
      {{
        info ||
        {
          chrono: '点表上的 2 启动，等几秒再点 4。两键都同步控制三款。',
          auto: '先模拟摆腕，再按运动键，观察两片配重。',
          thin: '点任意一枚表冠拉出一档，再转动表冠，留意左侧日期。',
        }[group]
      }}
    </div>
    <div v-if="group === 'auto'" class="pp-pair">
      <div v-for="id in ids" :key="id">
        <RmPhoto :model="id" focus="rotor" /><small>{{
          id === '35-02' ? '35-02 · 单扇形实拍' : '35-03 · 上图并拢，下图展开'
        }}</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.dials {
  display: grid;
  grid-template-columns: repeat(var(--n), minmax(0, 1fr));
  gap: 4px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.instrument {
  position: relative;
  max-width: 220px;
  margin: auto;
}
.rm-sync .control {
  position: absolute;
  display: grid;
  place-content: center;
  right: 0;
  min-height: 38px;
  width: 38px;
  transform: translateY(-50%);
  border-radius: 50%;
  font: bold 13px system-ui;
  color: white;
  padding-left: 10px;
  background: radial-gradient(circle at 64% 50%, #964d1e 11px, #fff 12px 13px, transparent 14px);
}
.rm-sync .top {
  top: 23%;
}
.rm-sync .low {
  top: 77%;
}
.rm-sync .left {
  left: 0;
  right: auto;
  padding: 0 10px 0 0;
  background: radial-gradient(circle at 36% 50%, #285880 11px, white 12px 13px, transparent 14px);
}
.rm-sync .crown {
  top: 50%;
  right: 0;
  width: 30%;
  height: 44px;
  background: transparent;
  border: 1px dashed var(--vp-c-brand-1);
  border-radius: 12px;
}
.rm-sync .control:active {
  transform: translateY(-50%) scale(0.88);
}
.dials svg {
  width: 100%;
  max-width: 210px;
  display: block;
  margin: auto;
}
.dials text {
  font: bold 12px system-ui;
  text-anchor: middle;
  fill: currentColor;
}
.moving,
.hands {
  transform-origin: 70px 64px;
  transition: transform 0.6s cubic-bezier(0.26, 0.84, 0.38, 1);
}
.hands {
  transform-origin: 57px 63px;
}
.turn {
  animation: twist 0.35s ease;
}
@keyframes twist {
  50% {
    transform: translateY(3px);
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .moving,
  .hands {
    transition: none;
  }
  .turn {
    animation: none;
  }
}
</style>
