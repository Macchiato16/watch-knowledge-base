<script setup lang="ts">
import { computed, useId } from 'vue'
import { clock, pad } from '../functions/useChronograph'
import { daytona, gmt, diver, yacht, dd, left, rainbow, old, profiles } from './catalog'
const props = defineProps<{
  id: string
  seconds: number
  elapsed: number
  running: boolean
  locked: boolean
  minutes: number
  date: number
  weekday: number
  zone: number
  ring: number
  offset: number
}>()
defineEmits<{ start: []; zero: []; advance: []; turn: [] }>()
const gold = ['116508', '126508', '116518ln', '126518ln', '128238', '228238']
const rose = ['116505', '126505', '116515ln', '116595rbow', '126655', '126715chnr', '126711chnr']
const dialColors: Record<string, string> = {
  '116500ln': '#faf8f2',
  '126500ln': '#faf8f2',
  '116505': '#dbad93',
  '126505': '#efcaba',
  '116508': '#155740',
  '126508': '#18553b',
  '116515ln': '#d3d2c9',
  '116518ln': '#edd08a',
  '126518ln': '#e8c97d',
  '126506': '#a6d7e4',
  '128238': '#e6c376',
  '126334': '#59857a',
}
const gmtColors: Record<string, [string, string, string]> = {
  '126710blro': ['#183f67', '#a62839', '#ff5958'],
  '126710blnr': ['#171b21', '#124a97', '#5eabff'],
  '126710grnr': ['#14191c', '#666d6e', '#60da88'],
  '126720vtnr': ['#15191f', '#08734c', '#56d785'],
  '126711chnr': ['#19191a', '#764b3c', '#efb38d'],
  '126715chnr': ['#19191a', '#764b3c', '#efb38d'],
}
const metal = gold.includes(props.id) ? '#dbb16c' : rose.includes(props.id) ? '#dba489' : '#afb8be'
const color = dialColors[props.id] || '#19212a'
const light = ['116508', '126508', '126334'].includes(props.id) || !dialColors[props.id]
const ink = light ? '#fff8dc' : '#2b3037'
const accent = light ? '#ff8051' : '#c92d16'
const bezel =
  props.id === '126610lv'
    ? '#106449'
    : props.id === '126506'
      ? '#5d372b'
      : daytona(props.id) && props.id.length === 6
        ? metal
        : yacht(props.id)
          ? '#383638'
          : '#161d23'
const marks = bezel === metal ? '#282826' : '#f7f4e6'
const uid = useId()
const gradient = 'url(#metal-' + uid + ')'
const mod = (n: number, m: number) => ((n % m) + m) % m
const fmt = (n: number) => pad(mod(Math.floor(n / 60), 24)) + ':' + pad(mod(n, 60))
const local = computed(() =>
  gmt(props.id) ? 1400 + 60 * props.offset : daytona(props.id) ? 610 : props.minutes,
)
const day = computed(() => (gmt(props.id) ? 15 + Math.floor(local.value / 1440) : props.date))
const bezelAngle = computed(() =>
  gmt(props.id) ? -props.zone * 15 : diver(props.id) || yacht(props.id) ? props.ring * 6 : 0,
)
const chrono = daytona(props.id)
const rimless = old(props.id) && props.id.endsWith('ln')
const subColors: Record<string, string> = {
  '116500ln': color,
  '126500ln': color,
  '116508': color,
  '126508': metal,
  '126506': color,
  '116595rbow': metal,
  '126599rbow': metal,
}
const subFill = subColors[props.id] || '#17202b'
const subLight = subFill !== '#17202b' && props.id !== '116508'
const subInk = subLight ? '#262323' : '#fff6e1'
const subRim = props.id === '126506' ? bezel : props.id.endsWith('500ln') ? '#191c1e' : metal
const travel = gmt(props.id)
const minute = diver(props.id) || yacht(props.id)
const cal = dd(props.id) || props.id === '126334'
const weekdays = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']
const subdials = [
  { x: 43, y: -3, n: 30 },
  { x: -43, y: -3, n: 12 },
  { x: 0, y: 43, n: 60 },
]
const angles = computed(() => [Math.floor(props.elapsed / 60) * 12, props.elapsed / 120, props.seconds * 6])
</script>
<template>
  <div class="instrument">
    <strong>{{ id.toUpperCase() }}</strong>
    <div class="case">
      <svg viewBox="0 0 294 256" role="img" :aria-label="profiles[id].name + ' 功能示意'">
        <defs>
          <linearGradient :id="'metal-' + uid" x1="0" y1="0" x2="1" y2="0.8">
            <stop stop-color="#63594d" />
            <stop offset=".19" :stop-color="metal" />
            <stop offset=".36" stop-color="#fff9e9" />
            <stop offset=".58" :stop-color="metal" />
            <stop offset=".82" stop-color="#766c63" />
            <stop offset="1" :stop-color="metal" />
          </linearGradient>
        </defs>
        <g transform="translate(147 128)">
          <path
            d="M-70 -126 Q-66 -75 -112 0 Q-66 75 -70 126 H70 Q66 75 112 0 Q66 -75 70 -126Z"
            :fill="gradient"
          />
          <rect
            :x="left(id) ? -130 : 102"
            y="-13"
            width="28"
            height="26"
            rx="6"
            :fill="gradient"
            stroke="#6a625c"
          />
          <circle r="114" :fill="gradient" stroke="#5b5651" />
          <g class="rotate" :style="{ transform: 'rotate(' + bezelAngle + 'deg)' }">
            <circle :r="rimless ? 113 : 109" :fill="cal ? gradient : bezel" />
            <template v-if="cal">
              <path
                v-for="i in 72"
                :key="i"
                :transform="'rotate(' + i * 5 + ')'"
                d="M0 -110L4 -88H0Z"
                fill="#61452a"
                opacity=".45"
              />
            </template>
            <template v-else-if="rainbow(id)">
              <rect
                v-for="i in 36"
                :key="i"
                :transform="'rotate(' + i * 10 + ')'"
                x="-8"
                y="-109"
                width="16"
                height="20"
                rx="2"
                :fill="'hsl(' + i * 9 + ',54%,58%)'"
                stroke="#eee2ce"
              />
            </template>
            <template v-else-if="chrono">
              <rect
                v-if="elapsed === 30 && !running"
                x="-11"
                y="90"
                width="22"
                height="16"
                fill="#ffcd6e"
                rx="3"
              />
              <text
                v-for="n in [
                  400, 300, 240, 200, 180, 160, 150, 140, 130, 120, 110, 100, 95, 90, 85, 80, 75, 70, 65, 60,
                ]"
                :key="n"
                :transform="'rotate(' + 21600 / n + ')'"
                y="-95"
                font-size="10"
                :fill="elapsed === 30 && !running && n === 120 ? '#282826' : marks"
              >
                {{ n }}
              </text>
            </template>
            <template v-else>
              <template v-if="travel">
                <path d="M-109 0A109 109 0 0 1 109 0Z" :fill="gmtColors[id][0]" />
                <path d="M-109 0A109 109 0 0 0 109 0Z" :fill="gmtColors[id][1]" />
              </template>
              <path d="M-9 -106H9L0 -91Z" fill="#fff5d9" />
              <circle v-if="diver(id)" cy="-101" r="4" fill="#e5f1d0" stroke="#4c5e5a" />
              <text
                v-for="i in travel ? 11 : 5"
                :key="i"
                :transform="'rotate(' + i * (travel ? 30 : 60) + ')'"
                y="-94"
                font-size="15"
                fill="#fff5d9"
              >
                {{ i * (travel ? 2 : 10) }}
              </text>
              <path
                v-if="minute"
                d="M0 -106v12"
                v-for="n in 6"
                :key="'five' + n"
                :transform="'rotate(' + (n * 60 - 30) + ')'"
                stroke="#f9f4e5"
                stroke-width="3"
              />
              <template v-if="diver(id)">
                <path
                  v-for="i in 15"
                  :key="'tick' + i"
                  :transform="'rotate(' + i * 6 + ')'"
                  d="M0 -106v5"
                  stroke="#fff"
                />
              </template>
            </template>
          </g>
          <circle r="87" :fill="color" :stroke="gradient" stroke-width="3" />
          <path
            v-for="i in 60"
            :key="i"
            :transform="'rotate(' + i * 6 + ')'"
            d="M0 -83v4"
            :stroke="ink"
            :opacity="i % 5 ? 0.55 : 1"
          />
          <g v-for="i in 12" :key="'hour' + i" :transform="'rotate(' + i * 30 + ')'">
            <template v-if="chrono || i !== (left(id) ? 9 : 3)">
              <circle v-if="!chrono && !cal && i % 3" cy="-69" r="5.5" :fill="ink" :stroke="metal" />
              <path v-else-if="(travel || minute) && i === 12" d="M-8 -77H8L0 -57Z" :fill="ink" />
              <rect
                v-else
                x="-3"
                y="-77"
                width="6"
                :height="chrono ? 11 : 15"
                :fill="ink"
                :stroke="metal"
                rx="1"
              />
            </template>
          </g>
          <g v-if="chrono">
            <text y="-37" font-size="9" :fill="ink">CHRONOGRAPH</text>
            <g
              v-for="(sub, i) in subdials"
              :key="sub.n"
              :transform="'translate(' + sub.x + ' ' + sub.y + ')'"
            >
              <circle r="20" :stroke="subRim" :stroke-width="old(id) ? 3.5 : 1.8" :fill="subFill" />
              <path
                v-for="tick in sub.n"
                :key="tick"
                :transform="'rotate(' + (tick * 360) / sub.n + ')'"
                :d="sub.n === 12 || tick % 5 === 0 ? 'M0 -17v3' : 'M0 -17v1'"
                :stroke="subInk"
              />
              <text y="-5" font-size="8" :fill="subInk">{{ sub.n }}</text>
              <path
                d="M0 4V-16"
                stroke-width="2.5"
                :stroke="i === 2 ? (subLight ? '#00675b' : '#79dcd1') : subLight ? '#a93114' : '#ffb275'"
                :transform="'rotate(' + angles[i] + ')'"
              />
            </g>
          </g>
          <g v-else>
            <text v-if="!dd(id)" y="-34" font-size="11" :fill="ink">
              {{ travel ? 'GMT' : minute ? '60 MIN' : 'DATE' }}
            </text>
            <g v-if="dd(id)">
              <rect x="-34" y="-74" width="68" height="18" rx="8" fill="#fff9e5" />
              <text y="-61" font-size="10" fill="#282522">{{ weekdays[weekday] }}</text>
            </g>
            <g :transform="'translate(' + (left(id) ? -55 : 55) + ' 0)'">
              <rect
                x="-15"
                y="-11"
                width="30"
                height="22"
                rx="6"
                fill="#fff9ef"
                :stroke="metal"
                stroke-width="2"
              />
              <text y="6" font-size="17" fill="#15202d">{{ day }}</text>
            </g>
          </g>
          <g v-if="travel" transform="rotate(230)" :fill="gmtColors[id][2]">
            <path d="M-2 0V-66H-8L0 -85L8 -66H2V0Z" />
          </g>
          <g class="rotate" :style="{ transform: 'rotate(' + local / 2 + 'deg)' }">
            <path d="M-4 6V-39L0 -48L4 -39V6Z" :fill="ink" :stroke="metal" />
            <circle v-if="minute || travel" cy="-33" r="7" :fill="ink" stroke="#756348" stroke-width="2" />
          </g>
          <path
            class="rotate"
            d="M-2.8 8V-59L0 -73L2.8 -59V8Z"
            :style="{ transform: 'rotate(' + (travel ? 120 : local * 6) + 'deg)' }"
            :fill="ink"
            :stroke="metal"
          />
          <path
            class="sweep"
            d="M0 13V-81"
            :stroke="accent"
            stroke-width="2.3"
            :transform="'rotate(' + (chrono ? elapsed : seconds) * 6 + ')'"
          />
          <circle r="5" :fill="gradient" stroke="#433b33" />
        </g>
      </svg>
      <template v-if="chrono">
        <button
          class="pp-pin top"
          :aria-label="id + ' ' + (locked ? '解锁按把' : running ? '暂停' : '启动')"
          @click="$emit('start')"
        >
          {{ locked ? '锁' : running ? 'Ⅱ' : '▶' }}
        </button>
        <button class="pp-pin bottom" :aria-label="id + ' 归零'" @click="$emit('zero')">↺</button>
      </template>
      <template v-else>
        <button
          class="pp-pin crown"
          :class="{ left: left(id) }"
          :aria-label="id + (travel ? ' 当地加一小时' : ' 日期加一天')"
          @click="$emit('advance')"
        >
          ＋
        </button>
        <button
          v-if="minute || travel"
          class="pp-pin bezel"
          :aria-label="id + (travel || yacht(id) ? ' 双向转圈' : ' 逆时针转圈')"
          @click="$emit('turn')"
        >
          {{ travel || yacht(id) ? '⇄' : '↶' }}
        </button>
      </template>
    </div>
    <template v-if="chrono">
      <b>{{ clock(elapsed) }}.{{ Math.floor(elapsed * 10) % 10 }}</b>
      <small
        >3 点 {{ Math.floor(elapsed / 60) % 30 }} 分 · 9 点 {{ Math.floor(elapsed / 3600) % 12 }} 时</small
      >
    </template>
    <template v-else
      ><b>{{ fmt(local) }} · {{ day }} 日</b>
      <small v-if="travel">转圈读数 {{ fmt(920 + zone * 60) }}</small>
      <small v-else-if="minute">外圈 {{ mod(minutes - ring, 60) }} 分</small>
      <small v-else>{{ dd(id) ? '星期' + '一二三四五六日'[weekday] : '单日历' }}</small>
    </template>
  </div>
</template>
<style scoped>
.instrument {
  text-align: center;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
  line-height: 1.5;
}
.case {
  position: relative;
  margin: 4px auto;
  max-width: 320px;
}
svg {
  display: block;
  width: 100%;
  text-anchor: middle;
  font-weight: 600;
}
.pp-pin {
  position: absolute;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-bg);
  border-radius: 10px;
  right: 0;
  width: clamp(30px, 21%, 44px);
  height: clamp(32px, 29%, 44px);
  touch-action: manipulation;
  line-height: 1;
}
.top {
  top: 13%;
}
.bottom {
  bottom: 13%;
}
.crown {
  top: 50%;
  transform: translateY(-50%);
}
.left,
.bezel {
  left: 0;
  right: auto;
}
.bezel {
  top: 0;
}
.rotate {
  transition: transform 0.45s cubic-bezier(0.27, 0.68, 0.25, 1);
}
@media (prefers-reduced-motion: reduce) {
  .rotate {
    transition: none;
  }
}
</style>
