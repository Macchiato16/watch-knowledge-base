<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ rotors?: boolean }>()
const sport = ref(false)
const spread = ref(false)
const composite = ref(false)

const decodeRules = [
  ['RM', '早期／共研'],
  ['CR', '100% 自产'],
  ['U', '手动超轻'],
  ['A', '自动上链'],
  ['C', '计时机构'],
] as const

const families = [
  {
    title: '① 手动超轻 · 无摆陀（RMUL）',
    nodes: [
      ['RMUL1', ['035'], '双发条盒 · 实心镁铝密底 · 9 点红框'],
      ['RMUL2', ['055', '61-01'], '双发条盒 · 蓝宝石透底镂空'],
      ['RMUL3', ['35-01'], '双发条盒 · 实心碳纤密底 · 9 点黄框'],
    ],
  },
  {
    title: '② 自动超轻运动 · 35 自动线（RMAL）',
    nodes: [
      ['RMAL1', ['35-02'], '35 组首款自动透底 · 可变几何摆陀'],
      ['RMAL2', ['35-03'], '双发条盒透底 · 专利蝶形摆陀'],
    ],
  },
  {
    title: '③ 自动计时线 · 共研 → 全自产（RMAC / CRMC）',
    nodes: [
      ['RMAC1', ['011'], 'Vaucher＋DD 模块 · 4 Hz 双发条盒'],
      ['RMAC3', ['11-03', '11-05'], '升级版 4 Hz 双发条盒自动计时芯'],
      ['RMAC4', ['65-01'], '5 Hz 高振频 · 单枚快速旋转发条盒'],
      ['CRMC1', ['72-01'], '首款 100% 自产 · 双摆动小齿轮离合'],
    ],
  },
  {
    title: '④ 自产自动主力 · 女装与超薄（CRMA）',
    nodes: [
      ['CRMA2', ['07-01'], '2014 · 无穿芯防冲击表冠女装自动'],
      ['CRMA6', ['67-01'], '2016 · 3.60 mm 超薄镂空自动'],
      ['CRMA7', ['67-02'], '2017 · 去日历极限减重（整表约 32g）'],
      ['CRMA8', ['07-04'], '2023 · 紧凑运动自动 · 5,000g 抗冲击'],
    ],
  },
] as const
</script>

<template>
  <section v-if="!rotors" class="rm-visual" aria-label="四象限机芯谱系与前缀解码">
    <div class="decode-bar" aria-label="机芯代号字母解码规则">
      <span class="decode-lead">代号解码：</span>
      <span v-for="[code, mean] in decodeRules" :key="code" class="decode-chip">
        <b>{{ code }}</b> {{ mean }}
      </span>
    </div>
    <div class="tiles">
      <article v-for="family in families" :key="family.title">
        <strong>{{ family.title }}</strong>
        <div v-for="[calibre, models, feature] in family.nodes" :key="calibre" class="cal-item">
          <div class="cal-head">
            <b>{{ calibre }}</b>
            <span class="cal-links">
              <a
                v-for="model in models"
                :key="model"
                :href="withBase(`/brands/richard-mille/${model.startsWith('0') && !model.includes('-') ? model.slice(1) : model.slice(0, 2)}/rm-${model}`)"
              >
                {{ model }}
              </a>
            </span>
          </div>
          <small>{{ feature }}</small>
        </div>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="三种自动摆陀力学原理演示">
    <div class="tiles rotors">
      <article v-for="(name, index) in ['可变几何摆陀', '专利蝶形摆陀', '超薄／紧凑摆陀']" :key="name">
        <b>{{ name }}</b>
        <svg viewBox="-84 -84 168 168" aria-hidden="true">
          <circle r="74" stroke="var(--vp-c-divider)" stroke-width="8" fill="none" />
          <path d="M-69 0H69M0 -69V69" stroke="var(--vp-c-text-2)" stroke-dasharray="2 5" />
          <g v-if="index === 1" class="accent">
            <g v-for="side in [-1, 1]" :key="side" :transform="`scale(${side} 1)`">
              <g class="swing" :style="{ transform: `rotate(${sport ? -45 : 0}deg)` }">
                <path d="M2 3L68 2A68 68 0 0 1 2 68Z" fill-opacity=".22" stroke="currentColor" />
                <path d="M4 55A55 55 0 0 0 55 4" fill="none" stroke="currentColor" stroke-width="16" />
                <path d="M0 0L40 40" stroke="currentColor" stroke-width="8" />
              </g>
            </g>
          </g>
          <g v-else-if="index === 0" fill="none" class="accent">
            <path d="M-54 20L0 0L54 20M-28 50L0 0L28 50" stroke="currentColor" stroke-width="9" />
            <path d="M-59 15A61 61 0 0 0 59 15" stroke="currentColor" stroke-width="16" />
            <path
              v-for="side in [-1, 1]"
              :key="side"
              class="swing"
              :style="{ transform: `rotate(${side * (spread ? 52 : 18)}deg)` }"
              d="M0 43V68"
              stroke="var(--vp-c-yellow-1)"
              stroke-width="12"
            />
          </g>
          <g v-else fill="none">
            <template v-if="composite">
              <path d="M-54 20L0 0L54 20M-24 52L0 0L24 52" stroke="var(--vp-c-text-1)" stroke-width="4" stroke-dasharray="5 3" />
              <path d="M-59 15A61 61 0 0 0 59 15" stroke="var(--vp-c-yellow-1)" stroke-width="11" />
            </template>
            <template v-else>
              <path d="M-56 14A58 58 0 0 0 56 14L0 0Z" fill="var(--vp-c-brand-1)" fill-opacity=".24" stroke="var(--vp-c-brand-1)" stroke-width="4" />
              <path d="M-58 14A60 60 0 0 0 58 14" stroke="var(--vp-c-brand-1)" stroke-width="13" />
            </template>
          </g>
          <circle r="11" /><circle r="4" fill="var(--vp-c-bg)" />
        </svg>
        <button v-if="index === 0" type="button" :aria-pressed="spread" @click="spread = !spread">
          {{ spread ? '外扩（慢上链·运动）' : '内收（快上链·久坐）' }}
        </button>
        <button v-else-if="index === 1" type="button" :aria-pressed="sport" @click="sport = !sport">
          {{ sport ? '展开 180°（重心抵消）' : '并拢偏心（正常上链）' }}
        </button>
        <button v-else type="button" :aria-pressed="composite" @click="composite = !composite">
          {{ composite ? '碳纤骨架＋白金边' : '整块高密度铂金' }}
        </button>
        <small aria-live="polite">{{
          [
            spread
              ? '翼片外扩增大转动惯量 → 减缓上链效率，适剧烈运动（须官方开盖调档）。'
              : '翼片靠拢减小惯量 → 加快上链效率，适日常久坐（35-02 / 11 组 / 65-01 等）。',
            sport
              ? '两翼 180° 对称抵消重心，暂停自动上链保护发条；壳外按键操作见下篇。'
              : '35-03 专属 · 两翼并拢形成偏心重力矩，驱动双发条盒自动上链。',
            composite
              ? '67-02 专属 · 镂空碳纤维骨架减重 ＋ 外缘 18K 白金配重，整表压至约 32 克。'
              : '67-01 / 07-04 / 72-01 · 靠高密度铂金在极薄空间里维持充足上链力矩。',
          ][index]
        }}</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.decode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.88em;
}
.decode-lead {
  font-weight: 700;
  color: var(--vp-c-text-1);
}
.decode-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
.decode-chip b {
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
}
.cal-item {
  padding: 8px 0 4px;
  border-top: 1px solid var(--vp-c-divider);
}
.cal-item:first-of-type {
  margin-top: 6px;
}
.cal-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 8px;
}
.cal-head b {
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
}
.cal-links a {
  display: inline-block;
  margin-left: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.88em;
}
.rotors {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr));
}
.rotors svg {
  max-width: 165px;
}
.rotors article {
  text-align: center;
}
.rotors button {
  width: 100%;
  margin-bottom: 8px;
  font-size: 0.86em;
}
.swing {
  transform-origin: 0px 0px;
}
@media (prefers-reduced-motion: no-preference) {
  .swing {
    transition: transform 0.45s ease;
  }
}
</style>
