<script setup lang="ts">
defineProps<{ running: boolean }>()
</script>
<template>
  <div :class="{ running }">
    <svg viewBox="0 0 300 106" role="img" :aria-label="running ? '两路接合' : '两路分离'">
      <g v-for="(x, i) in [74, 226]" :key="x" :transform="'translate(' + x + ' 48)'">
        <g class="output">
          <circle r="30" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="4 3.85" />
          <path d="M-24 0H24 M0 -24V24" stroke="currentColor" stroke-width="4" />
          <circle r="22" fill="none" stroke="currentColor" />
        </g>
        <g class="rocker" :style="{ transform: 'rotate(' + (running ? 0 : 23) + 'deg)' }">
          <path d="M43 0V35" stroke="#83969e" stroke-width="8" stroke-linecap="round" />
          <circle cx="43" cy="35" r="3" fill="#27384b" />
          <g transform="translate(43 0)">
            <circle
              class="pinion"
              r="13"
              stroke="#d39b53"
              stroke-width="6"
              stroke-dasharray="4 4.17"
              fill="none"
            />
          </g>
        </g>
        <text y="52" text-anchor="middle" fill="currentColor" font-size="14">
          {{ i ? '累计轮系' : '计时秒轮' }}
        </text>
      </g>
    </svg>
    <small
      >双路离合示意 ·
      {{
        running ? '摇臂使小齿轮接合，两路同步传动。' : '摇臂带动小齿轮分离，计时轮停止。'
      }}转速与齿数仅供示意。</small
    >
  </div>
</template>
<style scoped>
svg {
  width: 100%;
  color: var(--vp-c-brand-1);
}
.rocker {
  transform-origin: 43px 35px;
  transition: transform 0.23s;
}
.output,
.pinion {
  animation: spin 6s linear infinite paused;
}
.pinion {
  animation-duration: 2.5s;
  animation-direction: reverse;
}
.running .output,
.running .pinion {
  animation-play-state: running;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rocker {
    transition: none;
  }
  .output,
  .pinion {
    animation: none;
  }
}
</style>
