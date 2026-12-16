<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { materials, mid, type Material } from './data'
import type { caseScene } from './caseScene'
import { withBase } from 'vitepress'
const props = defineProps<{ pair: Material[] }>()
const tab = ref(0),
  volume = ref(10),
  finish = ref(0),
  light = ref(0),
  damage = ref(0),
  slow = ref(false),
  demo = ref(0)
const formatGrams = (n: number) => Number(n.toFixed(2)).toLocaleString('zh-CN')
const mass = (m: Material) => mid(m, 'density') * volume.value
const heavier = computed(() => [...props.pair].sort((a, b) => mass(b) - mass(a)))
const zoom = ref(1)
const host = ref<HTMLDivElement>()
const state = ref<'loading' | 'ready' | 'failed'>('loading')
let scene: ReturnType<typeof caseScene> | undefined
function update() {
  scene?.update(props.pair, finish.value, light.value)
}
watch([() => props.pair, finish, light], update)
watch(host, async (node, _, cleanup) => {
  if (!node) return
  let alive = true
  state.value = 'loading'
  function fail() {
    state.value = 'failed'
  }
  cleanup(() => {
    alive = false
    scene?.dispose()
    scene = undefined
    node.removeEventListener('webglcontextlost', fail, true)
  })
  try {
    const { caseScene } = await import('./caseScene')
    if (!alive) return
    node.addEventListener('webglcontextlost', fail, true)
    scene = caseScene(node)
    scene.magnify(zoom.value)
    update()
    state.value = 'ready'
  } catch {
    if (alive) fail()
  }
})
watch(zoom, (v) => scene?.magnify(v))
function resetView() {
  zoom.value = 1
  scene?.reset()
}
function simulate(i: number) {
  damage.value = i
  demo.value++
}
</script>
<template>
  <div class="choices">
    <button
      v-for="(t, i) in ['称重量', '看光泽', '看损伤']"
      :key="t"
      :aria-pressed="tab === i"
      @click="tab = i"
    >
      {{ t }}
    </button>
  </div>
  <template v-if="tab === 0">
    <div class="balance two">
      <div v-for="m in pair" :key="m.id">
        <div class="pedestal">
          <div
            class="block"
            :style="{ '--metal': m.color, '--edge': Math.cbrt(volume / 30) * 60 + 'px' }"
          ></div>
        </div>
        <small>{{ m.name }}</small>
        <b>{{ formatGrams(mass(m)) }} g</b>
        <small>{{ formatGrams(volume * m.density[0]) }}–{{ formatGrams(volume * m.density[1]) }} g</small>
      </div>
    </div>
    <label class="slider"
      >相同体积<input
        v-model.number="volume"
        type="range"
        min="1"
        max="30"
        step="1"
        aria-label="样块体积"
      /><b>{{ volume }} cm³</b></label
    >
    <div class="take">
      按密度中点估算，{{ heavier[0].name }}约为{{ heavier[1].name }}的
      {{ (mass(heavier[0]) / mass(heavier[1])).toFixed(2) }} 倍重。<span
        v-if="heavier[0].density[0] <= heavier[1].density[1]"
        >两者的重量范围有重叠。</span
      >
    </div>
    <small>样块重量 = 密度 × 体积。下方列出同体积的六种实心样块，整表重量还受其他零件影响。</small>
    <div class="all-mass">
      <div v-for="m in materials" :key="m.id">
        {{ m.name }} <b>{{ formatGrams(mass(m)) }} g</b>
      </div>
    </div>
  </template>
  <template v-else-if="tab === 1">
    <div class="studio">
      <div class="two names">
        <b v-for="m in pair" :key="m.id">{{ m.name }}</b>
      </div>
      <div
        ref="host"
        class="canvas"
        aria-label="拖动可同步旋转两个同款表壳"
        v-show="state !== 'failed'"
      ></div>
      <span v-if="state === 'loading'">载入表壳模型…</span>
      <div v-if="state === 'failed'" class="two">
        <img v-for="m in pair" :key="m.id" :src="withBase(m.src)" :alt="m.name" />
      </div>
    </div>
    <template v-if="state !== 'failed'">
      <label class="slider"
        >同步放大<input
          type="range"
          aria-label="放大表壳"
          min="1"
          max="2.5"
          step=".1"
          v-model.number="zoom"
        /><b>{{ zoom.toFixed(1) }}×</b></label
      >
      <div class="line"><small>拖动同时旋转两个表壳</small><button @click="resetView">复位</button></div>
      <div
        class="choices"
        v-for="(set, k) in [
          ['抛光', '拉丝', '哑光'],
          ['中性光', '暖光', '冷光']
        ]"
        :key="k"
      >
        <button
          v-for="(option, i) in set"
          :key="option"
          :aria-pressed="(k ? light : finish) === i"
          @click="k ? (light = i) : (finish = i)"
        >
          {{ option }}
        </button>
      </div>
      <small>同款模型、相同照明。陶瓷以白色为例。屏幕颜色和反射为模拟，识别材质仍需查型号与印记。</small>
    </template>
    <small v-else>当前设备无法显示 3D，已切换到实物图片。</small>
  </template>
  <template v-else>
    <div class="choices">
      <button
        v-for="(label, i) in ['表面摩擦', '边缘磕碰']"
        :key="label"
        :aria-pressed="damage === i"
        @click="simulate(i)"
      >
        {{ label }}
      </button>
    </div>
    <div class="two" :key="demo" :class="{ slow }">
      <div v-for="m in pair" :key="m.id" class="damage">
        <svg viewBox="0 0 160 128" :aria-label="m.name + '损伤示意'" role="img">
          <rect x="15" y="26" width="130" height="85" rx="8" :fill="m.color" />
          <path
            d="M17 32 Q17 27 23 27 H137"
            fill="none"
            stroke="white"
            stroke-opacity=".6"
            stroke-width="2"
          />
          <template v-if="!damage">
            <path
              class="scratch"
              d="M32 89L119 51M42 94L106 67"
              stroke="#263042"
              stroke-width="1.4"
              :opacity="m.id === 'ceramic' ? 0.14 : 0.8"
            />
            <circle class="slide" cx="32" cy="89" r="7" fill="#607688" stroke="#fff" />
          </template>
          <template v-else>
            <g class="after">
              <path v-if="m.id === 'ceramic'" d="M113 25L125 43L139 47L146 58V25Z" fill="var(--vp-c-bg)" />
              <path
                v-if="m.id === 'ceramic'"
                d="M126 41L112 55L113 63L101 72"
                fill="none"
                stroke="#e5edf6"
                stroke-width="1.5"
              />
              <g v-else>
                <ellipse cx="128" cy="39" rx="15" ry="9" fill="#161f32" opacity=".32" />
                <path d="M114 43Q128 55 141 42" stroke="#fff" fill="none" />
              </g>
            </g>
            <circle class="strike" cx="135" cy="22" r="12" fill="#607688" stroke="#fff" />
          </template>
        </svg>
        <b>{{ m.name }}</b>
        <div>
          {{ damage ? m.impact : m.id === 'ceramic' ? '一般摩擦较难留下划痕' : '抛光面可能出现细纹' }}
        </div>
      </div>
    </div>
    <div class="line">
      <label><input type="checkbox" v-model="slow" @change="demo++" /> 慢放</label
      ><button @click="demo++">重新演示 ↻</button>
    </div>
    <small
      >损伤形态示意。未模拟冲击能量或划痕深度，请勿用实表试验。选择精钢与陶瓷，观察凹痕和崩口的区别。</small
    >
  </template>
</template>
<style scoped>
.balance,
.damage {
  text-align: center;
}
.balance > div,
.damage,
.studio {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  padding: 10px 4px;
}
.balance b {
  display: block;
  font-size: 1.25em;
  font-variant-numeric: tabular-nums;
}
.pedestal {
  height: 108px;
  display: grid;
  place-items: center;
  position: relative;
}
.pedestal:before {
  content: '';
  position: absolute;
  bottom: 8px;
  width: 78%;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(#8d98a548, #8d98a510);
  border-bottom: 3px solid #838d9d64;
}
.block {
  width: var(--edge);
  height: var(--edge);
  background: linear-gradient(130deg, #fff3, transparent), var(--metal);
  transform: skewY(9deg) translate(-14%, 10%);
  align-self: end;
  margin-bottom: 21px;
  position: relative;
  box-shadow: inset 0 0 1px #0008;
}
.block:before,
.block:after {
  position: absolute;
  content: '';
  background: var(--metal);
}
.block:before {
  inset: 0 -35% 0 100%;
  transform: skewY(-40deg);
  transform-origin: left;
  filter: brightness(0.68);
}
.block:after {
  inset: -29% 0 100% 0;
  transform: skewX(-50deg);
  transform-origin: bottom;
  filter: brightness(1.18);
}
.all-mass {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
  gap: 8px;
  margin-top: 10px;
}
.all-mass > div {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 5px;
  font-size: 0.93em;
}
.canvas {
  height: clamp(185px, 34cqw, 390px);
  touch-action: none;
  cursor: grab;
}
.canvas :deep(canvas) {
  width: 100%;
  height: 100%;
  display: block;
}
.names {
  text-align: center;
}
.studio {
  text-align: center;
  background: radial-gradient(ellipse, #dce3e8, #9ca9b8);
  color: #23364a;
}
.studio img {
  width: 100%;
  height: 180px;
  object-fit: contain;
}
.damage svg {
  max-width: 230px;
  margin: auto;
  display: block;
  width: 100%;
}
.slow {
  --speed: 3s;
}
@media (prefers-reduced-motion: no-preference) {
  .slide {
    animation: slide var(--speed, 1s) ease-in-out both;
  }
  .scratch {
    stroke-dasharray: 100;
    animation: scratch var(--speed, 1s) ease-in-out both;
  }
  .strike {
    animation: strike var(--speed, 1s) both;
  }
  .after {
    animation: after var(--speed, 1s) both;
  }
}
@keyframes slide {
  to {
    transform: translate(87px, -38px);
  }
}
@keyframes scratch {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes strike {
  0% {
    transform: translateY(-40px);
  }
  45% {
    transform: translateY(6px);
  }
  100% {
    transform: translate(16px, -35px);
  }
}
@keyframes after {
  0%,
  44% {
    opacity: 0;
  }
  45%,
  100% {
    opacity: 1;
  }
}
</style>
