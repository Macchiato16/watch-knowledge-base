<script setup lang="ts">
import { ref } from 'vue'
import { axes, metrics, mid, maximum, value, type Metric, type Material } from './data'
const props = defineProps<{ pair: Material[] }>()
const hidden = ref(-1)
const active = ref<Metric>('density')
function xy(i: number, r: number) {
  const angle = (i * 2 * Math.PI) / 5
  return { x: 160 + r * Math.sin(angle), y: 126 - r * Math.cos(angle) }
}
function path(m: Material | null, scale = 1) {
  return (
    metrics
      .map((key, i) => {
        const { x, y } = xy(i, 90 * (m ? mid(m, key) / maximum(key) : scale))
        return (i ? 'L' : 'M') + x + ' ' + y
      })
      .join(' ') + ' Z'
  )
}
function toggle(i: number) {
  hidden.value = hidden.value === i ? -1 : i
}
</script>
<template>
  <div class="radar">
    <svg viewBox="0 0 320 238" aria-label="两种材质的相对特征，可点选各轴查看说明">
      <path
        v-for="level in [1 / 3, 2 / 3, 1]"
        :key="level"
        :d="path(null, level)"
        fill="none"
        stroke="var(--vp-c-divider)"
      />
      <line
        v-for="(_, i) in metrics"
        :key="i"
        x1="160"
        y1="126"
        :x2="xy(i, 90).x"
        :y2="xy(i, 90).y"
        stroke="var(--vp-c-divider)"
      />
      <path
        v-for="(m, i) in props.pair"
        v-show="hidden !== i"
        :key="i"
        :d="path(m)"
        :fill="i ? 'var(--second)' : 'var(--first)'"
        :stroke="i ? 'var(--second)' : 'var(--first)'"
        :stroke-dasharray="i ? '5 3' : 'none'"
        fill-opacity=".11"
        stroke-width="2.3"
        class="poly"
      />
      <g
        v-for="(key, i) in metrics"
        :key="key"
        role="button"
        tabindex="0"
        :aria-pressed="key === active"
        @click="active = key"
        @keydown.enter="active = key"
        @keydown.space.prevent="active = key"
      >
        <rect
          :x="xy(i, 116).x - 32"
          :y="xy(i, 112).y - 14"
          width="64"
          height="32"
          rx="8"
          :fill="key === active ? 'var(--vp-c-brand-soft)' : 'transparent'"
        />
        <text :x="xy(i, 116).x" :y="xy(i, 112).y + 6" text-anchor="middle" font-size="14" fill="currentColor">
          {{ axes[key].label }}
        </text>
      </g>
    </svg>
    <div>
      <div class="choices">
        <button v-for="(m, i) in pair" :key="m.id" :aria-pressed="hidden !== i" @click="toggle(i)">
          <i
            :style="{
              borderColor: i ? 'var(--second)' : 'var(--first)',
              borderStyle: i ? 'dashed' : 'solid'
            }"
          />{{ m.name }}
        </button>
      </div>
      <div v-for="(m, i) in pair" v-show="hidden !== i" :key="m.id">
        {{ m.name }}　{{ value(m, active) }} {{ axes[active].unit }}
      </div>
      <small>{{ axes[active].description }}</small>
      <small
        >点轴名看数据，点图例隐藏一项。定量轴按区间中点除以六种材质中最大的参考上限。抗冲击与耐蚀按本页描述分为三档，位置仅供教学，不计总分。</small
      >
    </div>
  </div>
</template>
<style scoped>
.radar {
  display: grid;
  gap: 10px;
  align-items: center;
  --first: var(--vp-c-brand-1);
  --second: #ba793c;
}
svg {
  width: 100%;
  max-width: 390px;
  margin: auto;
}
g {
  cursor: pointer;
}
i {
  width: 22px;
  display: inline-block;
  border-width: 1px;
  margin-right: 6px;
  vertical-align: middle;
}
button[aria-pressed='false'] {
  opacity: 0.6;
}
@media (prefers-reduced-motion: no-preference) {
  .poly {
    transition: d 0.4s ease;
  }
}
@container (min-width:650px) {
  .radar {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
