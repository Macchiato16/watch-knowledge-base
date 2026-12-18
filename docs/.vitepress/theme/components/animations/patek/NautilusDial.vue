<script setup lang="ts">
import { useId } from 'vue'
import { withBase } from 'vitepress'
const uid = 'dial-' + useId()
defineProps<{
  local: number
  home: number
  day: number
  elapsed: number
  localDay: boolean
  homeDay: boolean
}>()
const circle = (i: number, count: number) => (i * 2 * Math.PI) / count
const dial =
  'M0 -79 Q30 -79 46 -70 Q68 -58 75 -33 Q83 0 75 33 Q68 60 45 70 Q25 79 0 79 Q-25 79 -45 70 Q-68 60 -75 33 Q-83 0 -75 -33 Q-68 -58 -46 -70 Q-30 -79 0 -79Z'
</script>
<template>
  <svg viewBox="0 0 300 240" role="img" aria-label="5990 动态盘面，上方指示当地日期，下方累计计时分钟">
    <defs v-once>
      <radialGradient :id="uid + 'blue'" cx=".47" cy=".38" r=".62">
        <stop stop-color="#516b80" />
        <stop offset=".62" stop-color="#273c50" />
        <stop offset="1" stop-color="#0b1927" />
      </radialGradient>
      <linearGradient :id="uid + 'metal'" x2="0" y2="1">
        <stop stop-color="#fbf9ef" />
        <stop offset=".45" stop-color="#a3acb4" />
        <stop offset="1" stop-color="#f4eedc" />
      </linearGradient>
      <pattern :id="uid + 'ribs'" width="5" height="4.5" patternUnits="userSpaceOnUse">
        <path d="M0 0H5" stroke="#030d16" stroke-opacity=".48" stroke-width="1.2" />
        <path d="M0 .7H5" stroke="white" stroke-opacity=".13" stroke-width=".55" />
      </pattern>
    </defs>
    <image
      v-once
      :href="withBase('/images/brands/patek-philippe/study/5990_5.png')"
      x="-145.5"
      y="-116.4"
      width="591"
      height="472.8"
    />
    <g transform="translate(150 114)" text-anchor="middle" fill="#f7f4e6" font-family="Arial,sans-serif">
      <g v-once>
        <path :d="dial" :fill="'url(#' + uid + 'blue)'" stroke="#4c5156" stroke-width="1.8" />
        <path :d="dial" :fill="'url(#' + uid + 'ribs)'" />
        <g v-for="n in 60" :key="n" :transform="'rotate(' + n * 6 + ')'">
          <path :d="n % 5 ? 'M0 -76v3' : 'M0 -76v5'" stroke="#eee9d8" :stroke-width="n % 5 ? 0.55 : 1.2" />
          <rect
            v-if="n % 5 === 0 && n % 30 !== 0"
            x="-2.35"
            y="-68"
            width="4.7"
            :height="n % 15 ? 13 : 4.7"
            rx=".65"
            fill="#eee9d0"
            stroke="#aeb5b8"
            stroke-width="1.25"
          />
        </g>
        <g v-for="(count, k) in [31, 60]" :key="k" :transform="'translate(0 ' + (k ? 38 : -39) + ')'">
          <circle :r="k ? 34 : 35" fill="#132332" stroke="#8d9ba4" stroke-width=".65" />
          <circle r="23" fill="#30475a" stroke="#a5aebb" stroke-width=".5" />
          <circle r="23" :fill="'url(#' + uid + 'ribs)'" />
          <path
            v-for="n in count"
            :key="n"
            :transform="'rotate(' + (360 * n) / count + ')'"
            :d="k ? 'M0 -33v3' : 'M0 -34v2'"
            stroke="#eee"
            stroke-width=".6"
          />
          <template v-if="!k">
            <text
              v-for="n in 16"
              :key="n"
              :x="28 * Math.sin(circle(n * 2 - 1, 31))"
              :y="2.1 - 28 * Math.cos(circle(n * 2 - 1, 31))"
              font-size="6.5"
            >
              {{ n * 2 - 1 }}
            </text>
          </template>
          <text
            v-else
            v-for="n in 6"
            :key="'m' + n"
            :x="26.6 * Math.sin(circle(n, 6))"
            :y="2 - 26.6 * Math.cos(circle(n, 6))"
            font-size="6.2"
          >
            {{ n * 10 }}
          </text>
        </g>
        <text y="32" font-size="4.8" letter-spacing=".15">PATEK PHILIPPE</text>
        <text y="48" font-size="4" letter-spacing=".6">GENEVE</text>
        <text x="-44" y="2.4" font-size="6">LOCAL</text>
        <text x="44" y="2.4" font-size="6">HOME</text>
      </g>
      <g stroke="#ced0ca" stroke-width="1.1">
        <rect
          v-for="(light, i) in [localDay, homeDay]"
          :key="i"
          class="window"
          :x="i ? 40 : -48"
          y="7"
          width="8"
          height="8"
          rx="1.6"
          :fill="light ? '#fffdf4' : '#04132d'"
        />
      </g>
      <g transform="translate(0 -39)">
        <path
          class="turn date"
          :style="{ transform: 'rotate(' + (day * 360) / 31 + 'deg)' }"
          d="M0 -26L1.25 4H-1.25Z"
        />
        <circle r="2" fill="#ddd" />
      </g>
      <g transform="translate(0 38)">
        <path class="minutes" d="M0 -31L1.2 5H-1.2Z" :transform="'rotate(' + elapsed / 10 + ')'" />
        <circle r="2" fill="#ddd" />
      </g>
      <g :stroke="'url(#' + uid + 'metal)'" stroke-linejoin="round">
        <path
          class="turn home"
          d="M-2.6 0V-43L0 -48L2.6 -43V0Z"
          fill="none"
          stroke-width="1.35"
          :style="{ transform: 'rotate(' + home / 2 + 'deg)' }"
        />
        <path
          class="turn local"
          d="M-3 0V-43L0 -49L3 -43V0Z"
          stroke-width="1.5"
          :style="{ transform: 'rotate(' + local / 2 + 'deg)' }"
        />
        <path
          class="turn"
          d="M-2 0V-65L0 -69L2 -65V0Z"
          stroke-width="1.4"
          :style="{ transform: 'rotate(' + home * 6 + 'deg)' }"
        />
      </g>
      <g class="seconds" :transform="'rotate(' + elapsed * 6 + ')'">
        <path d="M0 -75V25" stroke="#ffbc69" stroke-width="1.05" />
        <path d="M0 -76L1.6 -65H-1.6Z" fill="#ffbc69" />
      </g>
      <circle r="4.2" :fill="'url(#' + uid + 'metal)'" />
      <circle r="1.8" fill="#313e47" />
    </g>
  </svg>
</template>
<style scoped>
svg {
  display: block;
  width: 100%;
  pointer-events: none;
}
.turn {
  transition: transform 0.32s cubic-bezier(0.18, 0.78, 0.25, 1);
}
.window {
  transition: fill 0.32s;
}
@media (prefers-reduced-motion: reduce) {
  .turn,
  .window {
    transition: none;
  }
}
</style>
