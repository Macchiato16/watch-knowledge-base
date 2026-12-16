<script setup lang="ts">
import { ref } from 'vue'
const points = [
  { name: '表壳背面', x: 101, y: 114, tip: '观察底盖边缘与壳背刻字。先区分材质印记、型号和编号。' },
  {
    name: '表耳内侧',
    x: 58,
    y: 37,
    tip: '查看表耳内侧或背面的小印记。有些位置会被表带遮住，照片未拍到时不能直接下结论。'
  },
  { name: '表扣内侧', x: 249, y: 97, tip: '表扣的印记只说明该零件的标示材质，表头、链带和扣件要分别核对。' }
]
const selected = ref(0)
</script>
<template>
  <details>
    <summary>印记可能出现在哪里？</summary>
    <svg viewBox="0 0 320 178" aria-label="表背和表扣的印记位置示意" role="img">
      <g fill="var(--vp-c-bg)" stroke="var(--vp-c-text-2)" stroke-width="1.6">
        <path d="M49 54L53 13H69L74 44H126L131 13H147L151 54V116L147 158H131L126 126H74L69 158H53L49 116Z" />
        <rect x="25" y="74" width="20" height="23" rx="4" />
        <circle cx="100" cy="85" r="62" />
        <circle cx="100" cy="85" r="50" />
        <circle cx="100" cy="85" r="37" fill="var(--vp-c-default-soft)" />
        <rect x="211" y="13" width="76" height="145" rx="8" />
        <rect x="220" y="33" width="58" height="105" rx="5" />
        <path d="M211 23H287M211 148H287M220 57H278" />
      </g>
      <g v-for="(item, i) in points" :key="item.name" :transform="'translate(' + item.x + ' ' + item.y + ')'">
        <circle
          r="14"
          :fill="selected === i ? 'var(--vp-c-brand-1)' : 'var(--vp-c-bg)'"
          stroke="var(--vp-c-brand-1)"
        />
        <text
          text-anchor="middle"
          y="5"
          font-size="14"
          :fill="selected === i ? 'var(--vp-c-bg)' : 'currentColor'"
        >
          {{ i + 1 }}
        </text>
      </g>
    </svg>
    <div class="choices">
      <button
        v-for="(item, i) in points"
        :key="item.name"
        :aria-pressed="selected === i"
        @click="selected = i"
      >
        {{ i + 1 }} {{ item.name }}
      </button>
    </div>
    <div class="take">{{ points[selected].tip }}</div>
    <small>位置示意，具体以型号和年代为准。单一印记无法证明真伪。</small>
  </details>
</template>
<style scoped>
svg {
  display: block;
  max-width: 390px;
  width: 100%;
  margin: 8px auto;
}
.choices {
  flex-wrap: wrap;
}
.choices button {
  font-size: max(0.83em, 13px);
  padding-inline: 2px;
}
</style>
