<script setup lang="ts">
import { computed, ref } from 'vue'
import './reader.css'
const angle = ref(-32)
const centre = computed(() => 50 + angle.value * 0.85)
const brightness = computed(() => Math.max(0, 1 - Math.abs(angle.value - 24) / 12))
</script>
<template>
  <section class="pp-lab pp-stack" aria-label="转动腕表看打磨">
    <div class="light" :style="{ '--centre': centre + '%', '--shine': brightness }">
      <div class="satin"></div>
      <div class="bevel"></div>
      <div class="case"></div>
    </div>
    <label
      >转动腕表　{{ angle }}°<input
        v-model.number="angle"
        type="range"
        min="-45"
        max="45"
        step="1"
        aria-label="腕表倾角"
    /></label>
    <div class="pp-row">
      <button
        v-for="[value, title] in [
          [-32, '侧光'],
          [0, '正光'],
          [24, '倒角迎光'],
        ] as const"
        :key="title"
        :aria-pressed="angle === value"
        @click="angle = value"
      >
        {{ title }}
      </button>
    </div>
    <div class="pp-note">
      {{
        brightness > 0.5
          ? '中间这道窄亮边突然亮了起来。镜面倒角把光线集中反射到眼前。'
          : '看上方的垂直细纹。拉丝面上有一片较宽的亮区，转动时沿着表圈移动。'
      }}
    </div>
  </section>
</template>
<style scoped>
.light {
  border-radius: 10px;
  overflow: hidden;
  background: #151b21;
  padding: 26px 0;
}
.satin {
  height: 70px;
  background:
    repeating-linear-gradient(90deg, #fff2 0 1px, #0002 1px 2px, transparent 2px 5px),
    linear-gradient(96deg, #717477, #f1efe7 var(--centre), #777d80);
}
.bevel {
  height: 18px;
  background: linear-gradient(175deg, #323739, #a3a5a6, #363b40);
  position: relative;
  border-block: 1px solid #d5d4cf;
}
.bevel:after {
  content: '';
  background: #fffbea;
  opacity: var(--shine);
  position: absolute;
  inset: 0;
}
.case {
  height: 34px;
  background:
    repeating-linear-gradient(#fff1 0 1px, transparent 1px 3px),
    linear-gradient(96deg, #55565a, #888b8f var(--centre), #333a42);
}
input[type='range'] {
  width: 100%;
  display: block;
  appearance: auto;
  padding: 0;
  accent-color: var(--vp-c-brand-1);
}
</style>
