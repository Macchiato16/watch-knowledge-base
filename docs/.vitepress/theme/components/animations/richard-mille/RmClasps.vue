<script setup lang="ts">
import './diagram.css'
import Photo from '../patek/Photo.vue'
defineProps<{ straps?: [string, string, string, string][] }>()
const clasps = [
  ['单针扣', '扣针穿孔', '试扣针活动，翻看扣身内刻字。'],
  ['双折叠扣', '两臂收合', '逐侧开合试回弹，锁好轻拉查虚位。'],
  ['链带专用扣', '链节锁合', '07-01 等：查接口、锁止和余节。'],
  ['无扣弹力带', '整圈套腕', '67-02：自然回缩后实测适用腕围。'],
]
</script>

<template>
  <section v-if="straps" class="rm-visual" aria-label="四种表带实物与检查位置">
    <div class="tiles">
      <article v-for="[src, name, action, note] in straps" :key="src" class="strap">
        <Photo :src="src" :label="name" />
        <div><strong>{{ name }}</strong><b class="accent">{{ action }}</b><small>{{ note }}</small></div>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="扣具闭合方式对照">
    <div class="tiles">
      <article v-for="([name, action, note], index) in clasps" :key="name">
        <svg viewBox="0 0 200 80" aria-hidden="true">
          <g stroke="currentColor" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round">
            <g v-if="!index">
              <rect x="60" y="10" width="78" height="60" rx="12" />
              <path d="M16 18H58V62H16M140 18H184M140 62H184" stroke-opacity=".4" />
              <path class="accent" d="M60 40L144 34" />
              <circle cx="164" cy="34" r="4" />
            </g>
            <g v-else-if="index === 1">
              <path d="M20 24L73 63H127L180 24" />
              <path class="accent" d="M20 24L80 11M180 24L120 11" />
              <circle v-for="left in [20,180]" :key="left" :cx="left" cy="24" r="6" fill="var(--vp-c-bg)" />
            </g>
            <g v-else-if="index === 2">
              <rect v-for="left in [9,38,134,163]" :key="left" :x="left" y="20" width="28" height="40" rx="8" />
              <path class="accent" d="M67 14H133V66H67ZM92 30H108V50H92Z" />
            </g>
            <g v-else>
              <ellipse cx="100" cy="40" rx="70" ry="26" stroke-width="15" stroke-opacity=".25" />
              <ellipse class="accent" cx="100" cy="40" rx="70" ry="26" stroke-width="12" stroke-dasharray="2 5" />
            </g>
          </g>
        </svg>
        <b>{{ name }}</b> · <span class="accent">{{ action }}</span><small>{{ note }}</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.rm-visual svg { max-width: 210px; }
.strap { display: grid; grid-template-columns: 38% minmax(0,1fr); gap: 10px; align-items: center; }
.strap b { display: block; }
.strap .pp-photo { padding: 0; aspect-ratio: 4/5; }
</style>
