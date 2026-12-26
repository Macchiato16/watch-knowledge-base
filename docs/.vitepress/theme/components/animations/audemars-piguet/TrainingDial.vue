<script setup lang="ts">
import { computed, useId } from 'vue'
import { profiles } from './catalog'
import { pad } from '../functions/useChronograph'
const props = defineProps<{
  id: string
  time: number
  day: number
  seconds: number
  total: number
  ring: number
  running: boolean
  aligned: boolean
  shift: number
}>()
const emit = defineEmits<{ action: [kind: 'upper' | 'lower' | 'align' | 'time' | 'date'] }>()
const uid = useId()
const p = computed(() => profiles[props.id])
const chrono = computed(() => p.value.family === 'chrono')
const diver = computed(() => p.value.family === 'diver')
const vertical = computed(() => props.id === '26238')
const old = computed(() => p.value.cal === '2385')
const gold = computed(() => ['26238', '26239', '26231'].includes(props.id))
const ceramic = computed(() => ['77350', '15416'].includes(props.id))
const diamond = computed(() => ['15551', '77451', '26231'].includes(props.id))
const face = computed(() =>
  diver.value ? '#244c40' : ['77350', '15500', '67650'].includes(props.id) ? '#24292e' : '#204267',
)
const crownAction = computed(() =>
  chrono.value || diver.value ? undefined : props.id === '15202' || props.shift ? 'time' : 'date',
)
const hands = computed(() => [
  { x: 79, y: 122, minute: !old.value },
  { x: vertical.value ? 122 : 165, y: vertical.value ? 79 : 122, minute: old.value },
])
</script>
<template>
  <div class="instrument">
    <svg viewBox="0 0 256 244" aria-hidden="true">
      <defs>
        <linearGradient :id="uid + 'metal'" x1="0" x2="1" y1="0" y2="1">
          <stop :stop-color="ceramic ? '#1b2128' : '#787f87'" />
          <stop offset=".28" :stop-color="ceramic ? '#434d58' : gold ? '#f9c499' : '#fbfcfc'" />
          <stop offset=".5" :stop-color="ceramic ? '#212830' : gold ? '#ca8757' : '#a6b0bb'" />
          <stop offset=".85" :stop-color="ceramic ? '#38424d' : gold ? '#ffe5bf' : '#edf1f5'" />
          <stop offset="1" :stop-color="ceramic ? '#151a20' : '#77838c'" />
        </linearGradient>
        <pattern :id="uid + 'dial'" width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" rx="1" fill="#fff" opacity=".055" />
        </pattern>
      </defs>
      <g :fill="'url(#' + uid + 'metal)'" stroke="#415260" stroke-width="1.3">
        <path d="M58 0H186L200 54V190L186 244H58L44 190V54Z" />
        <path d="M61 9H184M61 235H184" />
        <rect x="219" y="108" :width="26 + shift" height="28" rx="5" />
        <path v-if="chrono" d="M195 59l28-14 10 19-27 14zm0 126 28 14 10-19-27-14z" fill="#d19d5d" />
        <path v-if="diver" d="M46 45 24 30 10 51 35 70Z" fill="#d19d5d" />
        <path d="M78 16H166L228 78V166L166 228H78L16 166V78Z" stroke-width="2" />
      </g>
      <g v-for="i in 8" :key="i" :transform="'rotate(' + (i * 45 + 22.5) + ' 122 122)'">
        <path d="M116 16l3-5h6l3 5-3 5h-6z" fill="#5b6772" stroke="#fefefe" />
        <path d="M118 16h8" stroke="white" />
        <g v-if="diamond">
          <circle
            v-for="d in chrono ? 4 : 5"
            :key="d"
            :transform="'rotate(' + (d * 45) / (chrono ? 5 : 6) + ' 122 122)'"
            cx="122"
            cy="22"
            r="4.4"
            fill="white"
            stroke="#8f9eac"
          />
        </g>
      </g>
      <circle cx="122" cy="122" r="92" :fill="face" stroke="#222" stroke-width="3" />
      <circle cx="122" cy="122" r="92" :fill="'url(#' + uid + 'dial)'" />
      <g v-if="diver" class="smooth" :style="{ transform: 'rotate(' + ring * 6 + 'deg)' }">
        <circle cx="122" cy="122" r="82" fill="none" stroke="#111f21" stroke-width="18" />
        <path d="M122 40A82 82 0 0 1 204 122" fill="none" stroke="#b37b40" stroke-width="18" />
        <path d="M115 34h14l-7 13Z" fill="#ffe69b" />
        <text
          v-for="n in 11"
          :key="n"
          :transform="'rotate(' + n * 30 + ' 122 122)'"
          x="122"
          y="45"
          font-size="13"
        >
          {{ n * 5 }}
        </text>
      </g>
      <g v-for="i in 60" :key="i" :transform="'rotate(' + i * 6 + ' 122 122)'">
        <path :d="diver ? 'M122 52v4' : 'M122 34v4'" stroke="#d4ddda" stroke-width="1" />
        <path v-if="i % 5 === 0" :d="diver ? 'M122 54v8' : 'M122 40v10'" stroke="#ece5cf" stroke-width="5" />
      </g>
      <text v-if="!vertical" x="122" :y="diver ? 87 : 70" font-size="10" letter-spacing="1">
        {{ p.family === 'jumbo' ? 'JUMBO' : id }}
      </text>
      <text v-if="!chrono" x="122" y="159" font-size="11">
        {{ p.family === 'jumbo' ? 'AP' : diver ? '300 m' : 'CAL. ' + p.cal }}
      </text>
      <g v-if="chrono">
        <g v-for="h in hands" :key="h.x" :transform="'translate(' + h.x + ' ' + h.y + ')'">
          <circle r="25" fill="#f9edd5" stroke="#192934" />
          <g v-for="n in h.minute ? 30 : 12" :key="n" :transform="'rotate(' + n * (h.minute ? 12 : 30) + ')'">
            <path d="M0 -21v3" stroke="#6a6c66" />
          </g>
          <text y="-8" class="count">{{ h.minute ? '30' : '12' }}</text>
          <path
            d="M0 3V-21"
            stroke="#903e1e"
            stroke-width="2.7"
            :transform="'rotate(' + (h.minute ? Math.floor(total / 60) * 12 : total / 120) + ')'"
          />
        </g>
        <g transform="translate(122 165)">
          <circle :r="old ? 18 : 23" fill="#1f3347" stroke="#e5d4b2" />
          <text v-if="!old" y="-6" font-size="10">60</text>
          <path d="M0 3V-16" stroke="#fff" stroke-width="2.3" :transform="'rotate(' + seconds * 6 + ')'" />
        </g>
      </g>
      <g
        :transform="
          chrono && !vertical
            ? 'translate(170 169)'
            : diver || vertical
              ? 'translate(173 122)'
              : 'translate(185 122)'
        "
      >
        <rect x="-12" y="-10" width="24" height="20" rx="2" fill="#fff9eb" />
        <text y="5" class="date">{{ pad(day) }}</text>
      </g>
      <g stroke-linecap="round">
        <path
          class="smooth"
          d="M122 127V76"
          stroke="#0b1c2b"
          stroke-width="10"
          :style="{ transform: 'rotate(' + time * 0.5 + 'deg)' }"
        />
        <path
          class="smooth"
          d="M122 127V76"
          stroke="#ece0bb"
          stroke-width="6"
          :style="{ transform: 'rotate(' + time * 0.5 + 'deg)' }"
        />
        <path
          class="smooth"
          d="M122 130V49"
          stroke="#0b1c2b"
          stroke-width="8"
          :style="{ transform: 'rotate(' + time * 6 + 'deg)' }"
        />
        <path
          class="smooth"
          d="M122 130V49"
          stroke="#fefcf1"
          stroke-width="4.5"
          :style="{ transform: 'rotate(' + time * 6 + 'deg)' }"
        />
        <g
          v-if="chrono || diver || p.family === 'auto'"
          :transform="'rotate(' + (chrono ? total : seconds) * 6 + ' 122 122)'"
        >
          <path d="M122 137V39" stroke="#3a1a0a" stroke-width="3.8" />
          <path d="M122 137V39" stroke="#ff985d" stroke-width="2.4" />
        </g>
      </g>
      <circle cx="122" cy="122" r="5" fill="#f8d291" stroke="#443a34" />
    </svg>
    <template v-if="chrono">
      <button
        class="tap upper"
        :aria-label="id + (running ? ' 暂停计时' : ' 启动计时')"
        @click="emit('action', 'upper')"
      >
        {{ running ? 'Ⅱ' : '▶' }}
      </button>
      <button class="tap lower" :aria-label="id + ' 计时下键'" @click="emit('action', 'lower')">↺</button>
    </template>
    <button
      v-if="diver"
      class="tap left"
      :aria-label="aligned ? '内圈逆移五格' : '对齐内圈'"
      @click="emit('action', 'align')"
    >
      ↶
    </button>
    <button
      v-if="crownAction"
      class="tap right"
      :class="{ pulled: shift }"
      :aria-label="id + ' 操作表冠'"
      @click="emit('action', crownAction)"
    >
      ↻
    </button>
  </div>
</template>
<style scoped>
.instrument {
  position: relative;
  width: 100%;
  max-width: 308px;
  margin: auto;
}
svg {
  display: block;
  width: 100%;
}
text {
  text-anchor: middle;
  fill: white;
  font-weight: 600;
}
.count,
.date {
  fill: #162b3d;
  font-size: 12px;
}
.date {
  font-size: 15px;
}
.smooth {
  transform-origin: 122px 122px;
  transition: transform 0.72s cubic-bezier(0.22, 0.65, 0.31, 1);
}
.pp-lab button.tap {
  position: absolute;
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  background: transparent;
  transform: translate(-50%, -50%);
  font: 700 15px/1 sans-serif;
  color: white;
  border: 0;
}
.tap:before {
  content: '';
  position: absolute;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  z-index: -1;
  background: #285573;
  box-shadow:
    0 0 0 2px #fff9e3,
    0 1px 7px #0005;
}
.tap:active:before {
  background: #aa5426;
}
.upper,
.lower {
  left: min(87%, 100% - 22px);
}
.upper,
.left {
  top: 22%;
}
.lower {
  top: 78%;
}
.left {
  left: max(10%, 22px);
}
.right {
  top: 50%;
  left: min(93%, 100% - 22px);
  transition: left 0.22s ease;
}
.right.pulled {
  left: min(96%, 100% - 22px);
}
@media (prefers-reduced-motion: reduce) {
  .smooth,
  .right {
    transition: none;
  }
}
</style>
