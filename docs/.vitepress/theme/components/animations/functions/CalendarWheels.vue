<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ day: number; month: number; annual: boolean }>()
// Continue moving forward through 31 → 1 instead of spinning back around the dial.
const phase = computed(() => props.day + (props.day < 9 ? 31 : 0))
</script>
<template>
  <svg viewBox="0 0 300 156" role="img" :aria-label="(annual ? month + '月' : '') + '日期轮 ' + day + ' 日'">
    <g
      v-for="(count, k) in annual ? [31, 12] : [31]"
      :key="count"
      :transform="'translate(' + (annual ? (k ? 225 : 75) : 150) + ' 74)'"
    >
      <circle r="67" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
      <circle r="46" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" />
      <g class="wheel" :style="{ transform: 'rotate(' + (-360 * (k ? month : phase)) / count + 'deg)' }">
        <g v-for="n in count" :key="n" :transform="'rotate(' + (360 * n) / count + ')'">
          <text y="-53" text-anchor="middle" fill="currentColor" :font-size="k ? 11 : 8.2">{{ n }}</text>
          <path d="M0 -66v3" stroke="currentColor" opacity=".6" />
        </g>
      </g>
      <rect
        :x="k ? -15 : -8"
        :width="k ? 30 : 16"
        y="-65"
        height="18"
        rx="3"
        fill="none"
        stroke="var(--vp-c-brand-1)"
        stroke-width="1.8"
      />
      <text text-anchor="middle" y="-11" font-size="12" fill="var(--vp-c-text-2)">
        {{ k ? '月份轮' : '日期轮' }}
      </text>
      <text text-anchor="middle" y="17" font-size="24" font-weight="600" fill="var(--vp-c-brand-1)">
        {{ k ? month : day }}
      </text>
    </g>
  </svg>
</template>
<style scoped>
.wheel {
  transition: transform 0.46s cubic-bezier(0.2, 0.65, 0.2, 1);
}
@media (prefers-reduced-motion: reduce) {
  .wheel {
    transition: none;
  }
}
</style>
