<script setup lang="ts">
import { computed, ref } from 'vue'
import './reader.css'
const open = ref(false)
const left = ref(false)
const right = ref(false)
const extension = computed(() => 2 * (Number(left.value) + Number(right.value)))
const sides = ['左', '右']
function extend(i: number) {
  if (!open.value) return
  if (i === 0) left.value = !left.value
  else right.value = !right.value
}
function reset() {
  open.value = left.value = right.value = false
}
</script>
<template>
  <section class="pp-lab pp-stack clasp" aria-label="5811 表扣开合与微调">
    <div class="pp-between">
      <strong>5811/1G · 双侧微调</strong><b>放长 {{ extension }} mm</b>
    </div>
    <div class="drawing">
      <svg
        viewBox="0 0 340 194"
        role="img"
        :aria-label="(open ? '开启' : '闭合') + '，放长 ' + extension + ' mm'"
      >
        <defs>
          <linearGradient id="ppSteel" x2="0.2" y2="1">
            <stop stop-color="#a29e99" />
            <stop offset=".26" stop-color="#fffefb" />
            <stop offset=".6" stop-color="#c3c5c5" />
            <stop offset="1" stop-color="#868583" />
          </linearGradient>
        </defs>
        <g stroke="#545657" stroke-width="1.2" fill="url(#ppSteel)">
          <rect x="91" y="90" width="158" height="40" rx="7" />
          <rect x="104" y="97" width="132" height="26" rx="5" fill="#6c6f73" />
          <g v-for="(side, i) in sides" :key="side" :transform="i ? 'translate(340 0) scale(-1 1)' : ''">
            <g class="slide" :style="{ transform: 'translateX(' + ((i ? right : left) ? -17 : 0) + 'px)' }">
              <rect x="32" y="97" width="92" height="26" rx="4" fill="url(#ppSteel)" />
              <rect
                x="107"
                y="99"
                width="23"
                height="22"
                rx="5"
                :fill="(i ? right : left) ? '#f5bd65' : '#e9e7e1'"
              />
              <g v-for="x in [26, 50, 74]" :key="x">
                <rect :x="x" y="86" width="21" height="49" rx="4" />
                <rect :x="x - 5" y="98" width="21" height="24" rx="3" />
              </g>
            </g>
            <rect v-for="y in [95, 116]" :key="y" x="135" :y="y" width="17" height="9" rx="3" />
            <g class="arm" :style="{ transform: open ? 'rotate(-110deg)' : 'rotate(0deg)' }">
              <path d="M98 99 H150 Q164 99 168 107 V123 H101 Q94 114 98 99Z" />
              <rect x="105" y="103" width="43" height="13" rx="5" fill="#797c80" />
              <rect x="134" y="87" width="35" height="46" rx="5" />
            </g>
            <circle cx="99" cy="110" r="5" />
            <circle cx="99" cy="110" r="2" fill="#686868" />
          </g>
        </g>
        <text x="170" y="27" text-anchor="middle" fill="currentColor" font-size="13">
          {{ open ? '折叠臂展开' : '两侧锁合' }}
        </text>
        <text
          v-for="(s, i) in sides"
          :key="s"
          :x="i ? 266 : 74"
          y="170"
          text-anchor="middle"
          fill="currentColor"
          font-size="14"
        >
          {{ s }}侧 {{ (i ? right : left) ? 2 : 0 }} mm
        </text>
      </svg>
      <button class="pp-pin release" :aria-label="open ? '合上表扣' : '双按开扣'" @click="open = !open">
        {{ open ? '合扣' : '双按' }}
      </button>
      <button
        v-for="(name, i) in sides"
        v-show="open"
        :key="name"
        class="pp-pin lock"
        :class="{ right: i }"
        :aria-label="name + '侧微调'"
        @click="extend(i)"
      >
        {{ (i ? right : left) ? '−' : '＋' }}
      </button>
    </div>
    <div class="pp-row">
      <button @click="open = !open">{{ open ? '合上表扣' : '按压两侧开扣' }}</button>
      <button @click="reset">复位</button>
    </div>
    <div class="pp-row">
      <button
        v-for="(name, i) in sides"
        :key="name"
        :disabled="!open"
        :aria-pressed="i ? right : left"
        @click="extend(i)"
      >
        {{ name }}侧{{ (i ? right : left) ? '收回' : '放出' }} 2 mm
      </button>
    </div>
    <div role="status" class="pp-note">
      {{
        open
          ? '扣臂已展开：按压锁定钮即可将左侧或右侧分别滑出 2 mm（双侧共 4 mm），释放后自动锁止。'
          : '表扣已合上，链带比初始长度放长 ' + extension + ' mm。按「双按」展开折叠臂，再体验双侧可锁微调。'
      }}
    </div>
  </section>
</template>
<style scoped>
.drawing {
  position: relative;
  max-width: 510px;
  margin: auto;
  width: 100%;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
}
svg {
  display: block;
  width: 100%;
}
.arm,
.slide {
  transition: transform 0.65s cubic-bezier(0.28, 0.67, 0.22, 1);
}
.arm {
  transform-origin: 99px 110px;
}
.pp-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  min-height: 44px;
  min-width: 44px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-size: 14px;
}
.release {
  left: 50%;
  top: 56.7%;
}
.lock {
  left: 34.7%;
  top: 56.7%;
  font-size: 20px;
}
.right {
  left: 65.3%;
}
@media (prefers-reduced-motion: reduce) {
  .arm,
  .slide {
    transition: none;
  }
}
</style>
