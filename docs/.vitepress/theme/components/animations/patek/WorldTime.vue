<script setup lang="ts">
import { computed, ref } from 'vue'
import './reader.css'
const cities = [
  '伦敦',
  '巴黎',
  '开罗',
  '莫斯科',
  '迪拜',
  '卡拉奇',
  '达卡',
  '曼谷',
  '北京',
  '东京',
  '悉尼',
  '努美阿',
  '奥克兰',
  '中途岛',
  '夏威夷',
  '安克雷奇',
  '洛杉矶',
  '丹佛',
  '墨西哥城',
  '纽约',
  '拉巴斯',
  '布宜诺斯艾利斯',
  '南乔治亚',
  '亚速尔',
]
const turns = ref(0)
const offset = computed(() => turns.value % 24)
const clock = (v: number) => String((10 + v) % 24).padStart(2, '0') + ':00'
const numberAngle = (h: number) => 15 * (h - 10)
const dialLabels = cities.map((city) => {
  if (city === '布宜诺斯艾利斯') return ['布宜诺', '斯']
  return city.length > 3 ? [city.slice(0, 2), city.slice(2)] : [city]
})
function travel(i: number) {
  turns.value += (i - offset.value + 24) % 24
}
</script>
<template>
  <section class="pp-lab" aria-label="世界时快调">
    <div class="pp-split">
      <div class="dial">
        <svg viewBox="-166 -166 332 332" role="img" :aria-label="cities[offset] + clock(offset)">
          <defs>
            <radialGradient id="ppSea">
              <stop stop-color="#3d8785" />
              <stop offset="1" stop-color="#15324e" />
            </radialGradient>
            <linearGradient id="ppRim">
              <stop stop-color="#bb8d58" />
              <stop offset=".4" stop-color="#ffe8bd" />
              <stop offset=".72" stop-color="#ac7d45" />
              <stop offset="1" stop-color="#f4d6ab" />
            </linearGradient>
          </defs>
          <g transform="rotate(-60)">
            <rect x="-8" y="-164" width="16" height="14" rx="3" fill="url(#ppRim)" stroke="#795039" stroke-width="1.5" />
          </g>
          <circle r="155" fill="url(#ppRim)" />
          <circle r="147" fill="#f3eddb" />
          <g class="turn" :style="{ transform: 'rotate(' + -15 * turns + 'deg)' }">
            <g v-for="(city, i) in cities" :key="city" :transform="'rotate(' + i * 15 + ')'">
              <path d="M0 -146v25" stroke="#c9bda9" transform="rotate(-7.5)" />
              <text
                v-for="(line, j) in dialLabels[i]"
                :key="j"
                :y="dialLabels[i].length === 1 ? -133 : -139 + 11 * j"
                :font-size="dialLabels[i].length > 1 || line.length > 2 ? 10 : 12"
                fill="#302820"
              >
                {{ line }}
              </text>
            </g>
            <circle r="119" fill="#192e4a" />
            <path d="M0 -119A119 119 0 0 1 0 119Z" transform="rotate(-52.5)" fill="#e8d3a4" />
            <text
              v-for="(_, h) in cities"
              :key="h"
              :transform="'rotate(' + numberAngle(h) + ')'"
              y="-107"
              font-size="13"
              :fill="h >= 7 && h <= 18 ? '#2c3746' : '#fff8e6'"
            >
              {{ h === 0 ? '🌙' : h === 12 ? '☀' : h }}
            </text>
          </g>
          <circle r="94" fill="url(#ppSea)" stroke="#d0a86a" stroke-width="3" />
          <g fill="none" stroke="#dda959" stroke-width=".7" opacity=".58">
            <circle r="77" />
            <ellipse rx="35" ry="91" />
            <ellipse rx="66" ry="91" />
            <path d="M-92 0H92M-82 40H82M-82 -40H82" />
          </g>
          <text y="54" font-size="10" fill="#ffeccb" letter-spacing="2">世界时</text>
          <path
            class="turn"
            :style="{ transform: 'rotate(' + (10 + turns) * 30 + 'deg)' }"
            d="M-4 8L-5 -40L0 -68L5 -40L4 8Z"
            fill="#ffe0ab"
            stroke="#795039"
          />
          <path d="M-2 12L-3 -65L0 -90L3 -65L2 12Z" fill="#ffe0ab" stroke="#795039" />
          <circle r="5" fill="#f8d392" stroke="#654327" />
          <path d="M-6 -163H6L0 -147Z" fill="#bb4734" />
        </svg>
        <button class="pp-pin" aria-label="10 点位时区快调" @click="turns++">＋</button>
      </div>
      <div class="pp-stack">
        <strong aria-live="polite">12 点位 · {{ cities[offset] }} {{ clock(offset) }}</strong>
        <div class="pp-row">
          <button @click="turns++">快调一小时</button>
          <button @click="travel(0)">回到伦敦</button>
        </div>
        <select
          aria-label="切换当地城市"
          :value="offset"
          @change="travel(Number(($event.target as HTMLSelectElement).value))"
        >
          <option v-for="(city, i) in cities" :key="city" :value="i">{{ city }}</option>
        </select>
        <div class="pp-note">
          伦敦 {{ clock(0) }}　北京 {{ clock(8) }}　纽约 {{ clock(19)
          }}<br />换到另一座城市，读一遍这三地的时间。城市环和 24 小时环一起转，两圈的对应关系保持不变。
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.dial {
  position: relative;
  max-width: 430px;
  width: 100%;
  margin: auto;
}
svg {
  display: block;
  width: 100%;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: central;
}
.turn {
  transition: transform 0.6s ease-in-out;
  transform-origin: 0 0;
}
.pp-pin {
  position: absolute;
  left: 9.6%;
  top: 26.7%;
  transform: translate(-50%, -50%);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  font-size: 21px;
  box-shadow: 0 0 0 2px var(--vp-c-bg);
}
@media (prefers-reduced-motion: reduce) {
  .turn {
    transition: none;
  }
}
</style>
