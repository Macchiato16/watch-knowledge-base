<script setup lang="ts">
import './diagram.css'
import Photo from '../patek/Photo.vue'

defineProps<{ straps?: [string, string, string, string][] }>()

const clasps = [
  ['单针扣', '扣针穿孔', '用于常规胶带：查扣孔拉长开裂与扣身内侧刻字。'],
  ['双折叠扣', '两臂收合', '单配价值高：查 TITANIUM / Au750、双侧回弹与锁紧虚位。'],
  ['魔术贴反折环', '穿环粘合', 'Velcro® 织物带：无金属折叠臂，查端环、毛边与勾面粘合力。'],
  ['链带扣 ／ 无扣弹力', '隐形锁 / 整圈套', '07-01 互扣链带查锁止与余节；67-02 弹力带无扣按码测回弹。'],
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
  <section v-else class="rm-visual" aria-label="四类闭合与扣具结构对照">
    <div class="tiles">
      <article v-for="([name, action, note], index) in clasps" :key="name">
        <svg viewBox="0 0 200 80" aria-hidden="true">
          <g stroke="currentColor" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round">
            <g v-if="index === 0">
              <rect x="60" y="10" width="78" height="60" rx="12" />
              <path d="M16 18H58V62H16M140 18H184M140 62H184" stroke-opacity=".4" />
              <path class="accent" d="M60 40L144 34" />
              <circle cx="164" cy="34" r="4" />
            </g>
            <g v-else-if="index === 1">
              <path d="M20 24L73 63H127L180 24" />
              <path class="accent" d="M20 24L80 11M180 24L120 11" />
              <circle v-for="left in [20, 180]" :key="left" :cx="left" cy="24" r="6" fill="var(--vp-c-bg)" />
            </g>
            <g v-else-if="index === 2">
              <path d="M20 30H152C168 30 168 52 152 52H76" />
              <rect x="148" y="18" width="22" height="44" rx="8" stroke-opacity=".55" />
              <path class="accent" d="M76 52H144" stroke-dasharray="2 7" stroke-width="7" />
              <path class="accent" d="M76 30H144" stroke-dasharray="2 7" stroke-width="3" stroke-opacity=".6" />
            </g>
            <g v-else>
              <rect v-for="left in [12, 42]" :key="left" :x="left" y="22" width="24" height="36" rx="7" />
              <path class="accent" d="M72 18H106V62H72Z" />
              <ellipse cx="154" cy="40" rx="34" ry="20" stroke-width="10" stroke-opacity=".22" />
              <ellipse class="accent" cx="154" cy="40" rx="34" ry="20" stroke-width="7" stroke-dasharray="2 5" />
            </g>
          </g>
        </svg>
        <b>{{ name }}</b> · <span class="accent">{{ action }}</span><small>{{ note }}</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.rm-visual svg {
  max-width: 210px;
}
.strap {
  display: grid;
  grid-template-columns: 38% minmax(0, 1fr);
  gap: 10px;
  align-items: center;
}
.strap b {
  display: block;
}
.strap .pp-photo {
  padding: 0;
  aspect-ratio: 4/5;
}
</style>
