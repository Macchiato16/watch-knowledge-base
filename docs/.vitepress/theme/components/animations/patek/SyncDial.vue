<script setup lang="ts">
import { computed } from 'vue'
import { clock, pad } from '../functions/useChronograph'
const props = defineProps<{ id: string; mode: string; time: number; running: boolean; offset: number }>()
defineEmits<{ play: []; flyback: []; jump: [delta: number] }>()
const timer = computed(() => ['5968', '5980', '5990'].includes(props.id) && props.mode !== 'travel')
const travel = computed(() => ['5164', '5269', '5990'].includes(props.id))
const quartz = computed(() => ['5067', '5267', '5269', '7010'].includes(props.id))
const simple = computed(() => props.mode === 'seconds')
const seconds = computed(() => (quartz.value ? Math.floor(props.time) : props.time))
const hour = computed(() => (simple.value ? 10 : travel.value ? 23 + props.offset : 23))
const date = computed(() => 15 + Math.floor(hour.value / 24))
const day = computed(() => hour.value % 24 >= 6 && hour.value % 24 < 18)
const display = computed(() => pad(hour.value % 24) + ':40')
const hasDate = computed(() => !['5810', '5269', '5164', '5990'].includes(props.id))
const bottomDate = computed(() => ['7118', '5261'].includes(props.id))
const hasEars = computed(() => !['5164', '5167', '5168', '5261', '5267', '5268', '5269', '5968', '5067', '5068', '5069'].includes(props.id))
const dark = computed(() => /\b5\d{3}/.test(props.id) && !['5068', '5261', '5268'].includes(props.id))
</script>
<template>
  <div class="instrument">
    <b>{{ id }}</b>
    <div class="dial">
      <svg viewBox="0 0 210 175" aria-hidden="true">
        <g transform="translate(105 87)">
          <rect v-if="hasEars" x="-88" y="-12" width="176" height="24" rx="5" fill="#938879" />
          <rect v-else x="66" y="-13" width="20" height="26" rx="5" fill="#938879" />
          <rect
            x="-77"
            y="-77"
            width="154"
            height="154"
            rx="54"
            fill="#c2baab"
            stroke="#81786b"
            stroke-width="2"
          />
          <circle r="69" :fill="dark ? '#233d52' : '#375a64'" stroke="#fff7de" stroke-width="2" />
          <path
            v-for="n in 60"
            :key="n"
            :transform="'rotate(' + n * 6 + ')'"
            :d="n % 5 ? 'M0 -63v3' : 'M0 -64v9'"
            stroke="#efe9d9"
            :stroke-width="n % 5 ? 1 : 3"
          />
          <g v-if="hasDate" :transform="bottomDate ? 'translate(0 45)' : 'translate(46 0)'">
            <rect x="-10" y="-8" width="20" height="16" rx="1" fill="#fffbee" />
            <text y="5" fill="#1c3444" font-size="14">{{ date }}</text>
          </g>
          <g v-if="id === '5261'" fill="#f4e2ad">
            <path d="M-19 -30Q0 -59 19 -30Z" />
            <circle cy="-38" r="8" />
            <text x="-38" y="4">月</text>
            <text x="38" y="4">周</text>
          </g>
          <g v-if="travel">
            <g :transform="id === '5269' ? 'translate(0 38)' : 'translate(42 0)'">
              <text y="-9" fill="white" font-size="9">HOME</text>
              <circle r="6" stroke="white" fill="#ffe3a2" />
            </g>
            <g v-if="id !== '5269'" transform="translate(-42 0)">
              <text y="-9" fill="white" font-size="9">LOCAL</text>
              <circle r="6" stroke="white" :fill="day ? '#ffe3a2' : '#122035'" />
            </g>
            <g v-if="id !== '5269'" :transform="id === '5164' ? 'translate(0 34)' : 'translate(0 -34)'">
              <circle r="20" fill="#172d40" stroke="#e1cfac" />
              <path
                v-for="n in 31"
                :key="n"
                :transform="'rotate(' + (n * 360) / 31 + ')'"
                d="M0 -18v2"
                stroke="#ddd"
              />
              <text y="-3" font-size="11" fill="white">{{ date }}</text>
              <path
                d="M0 3V-16"
                :transform="'rotate(' + (date * 360) / 31 + ')'"
                stroke="#ffc76e"
                stroke-width="2"
              />
            </g>
          </g>
          <g v-if="timer" transform="translate(0 34)">
            <circle r="21" stroke="#ffdfac" fill="#11293b" />
            <path
              v-for="n in id === '5980' ? 30 : 60"
              :key="n"
              d="M0 -20v3"
              :transform="'rotate(' + n * (id === '5980' ? 12 : 6) + ')'"
              stroke="#fcf1d6"
              :stroke-width="n % 5 ? 0.55 : 1.75"
            />
            <path
              v-if="id === '5980'"
              d="M0 2V-12"
              stroke="#ffb064"
              stroke-width="3.6"
              :transform="'rotate(' + time / 120 + ')'"
            />
            <path
              d="M0 3V-18"
              stroke="white"
              stroke-width="1.8"
              :transform="'rotate(' + Math.floor(time / 60) * (id === '5980' ? 12 : 6) + ')'"
            />
          </g>
          <path
            v-if="travel"
            d="M-3 3V-32L0 -40L3 -32V3Z"
            fill="none"
            stroke="#ffca70"
            stroke-width="2"
            transform="rotate(110)"
          />
          <g class="hand" :style="{ transform: 'rotate(' + (hour * 30 + 20) + 'deg)' }">
            <path d="M-3 3V-32L0 -40L3 -32V3Z" fill="#fff9dc" stroke="#776e64" />
          </g>
          <path
            d="M-2 5V-44L0 -54L2 -44V5Z"
            fill="#fff9dc"
            stroke="#776e64"
            :transform="'rotate(' + (simple ? 240 + time / 10 : 240) + ')'"
          />
          <path
            v-if="timer || (simple && id !== '5810')"
            class="seconds"
            d="M0 12V-63"
            :transform="'rotate(' + seconds * 6 + ')'"
            stroke="#ff9353"
            stroke-width="2"
          />
          <circle r="4" fill="#dbc8a6" stroke="#574939" />
        </g>
      </svg>
      <template v-if="timer">
        <button
          class="pp-pin right top"
          :aria-label="id + (running ? ' 暂停' : ' 启动')"
          @click="$emit('play')"
        >
          {{ running ? 'Ⅱ' : '▶' }}
        </button>
        <button
          class="pp-pin right bottom"
          :aria-label="id + (running ? ' 飞返' : ' 归零')"
          @click="$emit('flyback')"
        >
          ↺
        </button>
      </template>
      <template v-if="travel && !simple">
        <button
          v-for="n in [-1, 1]"
          :key="n"
          class="pp-pin"
          :class="{ right: id === '5269', top: n < 0, bottom: n > 0 }"
          :disabled="offset * n >= 12"
          :aria-label="id + (n > 0 ? ' 当地加一小时' : ' 当地减一小时')"
          @click="$emit('jump', n)"
        >
          {{ n > 0 ? '＋' : '−' }}
        </button>
      </template>
    </div>
    <b v-if="timer">{{ clock(time) }}.{{ Math.floor(time * 10) % 10 }}</b>
    <small v-if="timer"
      >{{ id === '5980' ? '累计 ' + (Math.floor(time / 3600) % 12) + ' 时 ' : '累计 '
      }}{{ Math.floor(time / 60) % 60 }} 分</small
    >
    <div v-if="travel && !simple">
      当地 {{ display }}<br />{{ id === '5269' ? '无日期' : date + ' 日 · ' + (day ? '昼' : '夜') }}
    </div>
    <div v-else-if="simple"><slot>{{ id === '5810' ? '无秒针' : quartz ? '石英 · 跳秒' : '机械 · 扫秒' }}</slot></div>
    <div v-else-if="id === '5261'">15 日 · 年历</div>
  </div>
</template>
<style scoped>
.instrument {
  text-align: center;
  min-width: 0;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
}
.dial {
  position: relative;
  margin: 6px auto;
  max-width: 270px;
}
svg {
  width: 100%;
  display: block;
  text-anchor: middle;
  font-weight: 600;
}
.pp-pin {
  position: absolute;
  left: 0;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  border-radius: 10px;
  border: 1px solid var(--vp-c-bg);
  width: clamp(29px, 22%, 42px);
  height: 35%;
  max-height: 44px;
  touch-action: manipulation;
  line-height: 1;
}
.pp-pin.right {
  left: auto;
  right: 0;
}
.top {
  bottom: 51%;
}
.bottom {
  top: 51%;
}
.hand {
  transition: transform 0.38s ease;
}
@media (prefers-reduced-motion: reduce) {
  .hand {
    transition: none;
  }
}
</style>
