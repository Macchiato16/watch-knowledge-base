<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ split: boolean; phase: number; ceramic: boolean }>()
const spiral = computed(() =>
  Array.from({ length: 241 }, (_, i) => {
    const a = i * 0.18,
      r = 3 + i * 0.137
    return (i ? 'L' : 'M') + r * Math.cos(a) + ' ' + r * Math.sin(a)
  }).join(' '),
)
</script>
<template>
  <button class="bridge" :aria-label="split ? '合拢两枚摆轮' : '展开两枚摆轮'" @click="$emit('toggle')">
    <svg viewBox="0 0 280 222" aria-hidden="true">
      <path
        d="M74 8h132l64 54v98l-64 54H74l-64-54V62Z"
        :fill="ceramic ? '#29343c' : '#697984'"
        stroke="#bdc3c4"
        stroke-width="4"
      />
      <path d="M140 23V199" stroke="#ffe2a7" stroke-width="4" stroke-dasharray="5 3" />
      <g
        v-for="i in [0, 1]"
        :key="i"
        class="wheel"
        :style="{
          transform: 'translate(140px,' + (111 + (i ? 1 : -1) * (split ? 48 : 5)) + 'px) scale(1.42,.78)',
        }"
      >
        <g :transform="'rotate(' + (i ? -phase : phase) + ')'">
          <circle r="55" fill="#1b2b37" :stroke="i ? '#e4b368' : '#c9d8df'" stroke-width="6" />
          <path
            v-for="j in 4"
            :key="j"
            :transform="'rotate(' + j * 90 + ')'"
            d="M0 0V54"
            stroke="#bca57e"
            stroke-width="4"
          />
          <rect
            v-for="w in 6"
            :key="'w' + w"
            :transform="'rotate(' + w * 60 + ')'"
            x="-4"
            y="-58"
            width="8"
            height="6"
            rx="1.5"
            fill="#f4d599"
          />
          <path :d="spiral" :transform="i ? 'rotate(180)' : undefined" stroke="#a6d2f8" fill="none" stroke-width="1.3" />
          <circle cx="0" cy="-55" r="5" fill="#ee7048" />
          <circle r="6" fill="#ac4c36" stroke="#fdf2d4" stroke-width="3" />
        </g>
      </g>
      <path d="M52 103H228L216 119H64Z" fill="#d9a660" stroke="#7c5625" stroke-width="2" opacity=".92" />
      <circle cx="140" cy="111" r="8" fill="#ac4c36" stroke="#fdf2d4" stroke-width="2.5" />
      <path v-if="split" d="M140 68v85" stroke="#ffdf9a" stroke-width="5" />
    </svg>
  </button>
</template>
<style scoped>
.pp-lab button.bridge {
  display: block;
  margin: 0 auto;
  width: 100%;
  max-width: 310px;
  padding: 0;
  background: transparent;
}
svg {
  display: block;
  width: 100%;
}
.wheel {
  transition: transform 0.55s ease;
}
@media (prefers-reduced-motion: reduce) {
  .wheel {
    transition: none;
  }
}
</style>
