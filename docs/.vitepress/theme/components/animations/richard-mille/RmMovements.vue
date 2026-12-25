<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ rotors?: boolean }>()
const sport = ref(false)
const spread = ref(false)
const composite = ref(false)
const families = [
  { title: '手动超轻 · 无摆陀', nodes: [
    ['RMUL1', ['035'], '镁铝密底 · 红框'],
    ['RMUL2', ['055', '61-01'], '蓝宝石透底'],
    ['RMUL3', ['35-01'], '碳纤密底 · 黄框'],
  ] },
  { title: '自动超轻 · 看摆陀', nodes: [
    ['RMAL1', ['35-02'], '35 组首款自动透底'],
    ['RMAL2', ['35-03'], '蝶形 · 7 点运动键'],
  ] },
  { title: '自动计时 · 分清追针与飞返', nodes: [
    ['RMAC1', ['011'], '4 Hz 年历飞返'],
    ['RMAC3', ['11-03', '11-05'], '年历飞返 · 05 加 GMT'],
    ['RMAC4', ['65-01'], '5 Hz 追针 · 非飞返'],
    ['CRMC1', ['72-01'], '自产飞返 · 三副盘'],
  ] },
  { title: '自产自动 · 女装与超薄', nodes: [
    ['CRMA2', ['07-01'], '无穿芯防冲击表冠'],
    ['CRMA8', ['07-04'], '紧凑运动 · W/N/H'],
    ['CRMA6', ['67-01'], '超薄 · 5 点日期'],
    ['CRMA7', ['67-02'], '双针 · 无日历'],
  ] },
] as const
</script>

<template>
  <section v-if="!rotors" class="rm-visual" aria-label="四条机芯路线，点型号看实表">
    <div class="tiles">
      <article v-for="family in families" :key="family.title">
        <strong>{{ family.title }}</strong>
        <div v-for="[calibre, models, feature] in family.nodes" :key="calibre" class="node">
          <b>{{ calibre }}</b>
          <a v-for="model in models" :key="model" :href="withBase(`/brands/richard-mille/${model.startsWith('0') && !model.includes('-') ? model.slice(1) : model.slice(0,2)}/rm-${model}`)">{{ model }}</a>
          <small>{{ feature }}</small>
        </div>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="三种摆陀结构演示">
    <div class="tiles rotors">
      <article v-for="(name,index) in ['可变几何', '蝶形', '超薄／紧凑']" :key="name">
        <b>{{ name }}</b>
        <svg viewBox="-84 -84 168 168" aria-hidden="true">
          <circle r="74" stroke="var(--vp-c-divider)" stroke-width="8" fill="none" />
          <path d="M-69 0H69M0 -69V69" stroke="var(--vp-c-text-2)" stroke-dasharray="2 5" />
          <g v-if="index === 1" class="accent">
            <g v-for="side in [-1,1]" :key="side" :transform="`scale(${side} 1)`">
              <g class="swing" :style="{transform: `rotate(${sport ? -45 : 0}deg)`}">
                <path d="M2 3L68 2A68 68 0 0 1 2 68Z" fill-opacity=".22" stroke="currentColor" />
                <path d="M4 55A55 55 0 0 0 55 4" fill="none" stroke="currentColor" stroke-width="16" />
                <path d="M0 0L40 40" stroke="currentColor" stroke-width="8" />
              </g>
            </g>
          </g>
          <g v-else fill="none" :class="{accent: index === 0}">
            <path d="M-54 20L0 0L54 20M-28 50L0 0L28 50" :stroke="index === 2 && composite ? 'var(--vp-c-text-1)' : 'currentColor'" :stroke-width="index ? 5 : 9" />
            <path d="M-59 15A61 61 0 0 0 59 15" :stroke="index === 2 && composite ? 'var(--vp-c-brand-1)' : 'currentColor'" :stroke-width="index ? 10 : 16" />
            <g v-if="!index">
              <path v-for="side in [-1,1]" :key="side" class="swing" :style="{transform: `rotate(${side*(spread ? 52 : 19)}deg)`}" d="M0 43V68" stroke="var(--vp-c-yellow-1)" stroke-width="12" />
            </g>
          </g>
          <circle r="11" /><circle r="4" fill="var(--vp-c-bg)" />
        </svg>
        <button v-if="!index" type="button" :aria-pressed="spread" @click="spread = !spread">模拟移配重</button>
        <button v-else-if="index === 1" type="button" :aria-pressed="sport" @click="sport = !sport">7 点运动键</button>
        <button v-else type="button" :aria-pressed="composite" @click="composite = !composite">铂金 / 碳金</button>
        <small aria-live="polite">{{ [spread ? '翼片分开，改变惯性。实表须由官方制表师开盖调整。' : '35-02 等 · 看扇形外缘的活动配重。', sport ? 'OFF · 两翼相对 180°，暂停自动上链，余能维持走时。' : '35-03 · ON，两翼并拢，正常自动上链。', composite ? '67-02 · Carbon TPT® 骨架与 18K 白金配重。' : '67-01、07-04、72-01 · 高密度铂金摆陀。'][index] }}</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.node { position: relative; margin-left: 6px; padding: 8px 0 4px 16px; border-left: 2px solid var(--vp-c-divider); }
.node::before { content: ''; position: absolute; top: 16px; left: -6px; width: 10px; height: 10px; border-radius: 50%; background: var(--vp-c-brand-1); }
.node a { display: inline-block; margin-left: 4px; padding: 4px 6px; }
.rotors { grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); }
.rotors svg { max-width: 165px; }
.rotors article { text-align: center; }
.rotors button { width: 100%; margin-bottom: 8px; }
.swing { transform-origin: 0px 0px; }
@media (prefers-reduced-motion: no-preference) { .swing { transition: transform .45s ease; } }
</style>
