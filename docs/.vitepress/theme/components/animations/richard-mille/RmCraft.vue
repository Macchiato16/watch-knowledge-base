<script setup lang="ts">
import './diagram.css'
defineProps<{ setting?: boolean }>()
const steps = [
  ['加工镶位', '金刚石刀具精铣座孔，不能直接在碳壳或陶瓷上起钉。'],
  ['独立金爪', '另制 18K 5N 红金或白金爪座，逐枚手工抛光。'],
  ['嵌入固钻', '爪座入孔锚定，再压爪锁钻。靠金属固定，不靠胶。'],
]
</script>

<template>
  <section v-if="setting" class="rm-visual" aria-label="镶钻截面三步示意">
    <div class="tiles">
      <article v-for="([title, note], index) in steps" :key="title">
        <svg viewBox="0 0 170 110" aria-hidden="true">
          <path d="M8 60H55V90H115V60H162V103H8Z" fill="var(--vp-c-divider)" stroke="currentColor" />
          <g v-if="!index">
            <path d="M73 4H97V39L85 48L73 39Z" fill="var(--vp-c-text-2)" />
            <path d="M73 18L97 8M73 30L97 20M73 42L97 32" stroke="var(--vp-c-bg)" stroke-width="3" />
            <path d="M85 52V78M77 70L85 78L93 70" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="3" />
          </g>
          <g v-else :transform="index === 1 ? 'translate(0 -34)' : ''">
            <path d="M60 42V85H110V42" fill="none" stroke="var(--vp-c-yellow-1)" stroke-width="9" />
            <g v-if="index === 2" stroke="var(--vp-c-brand-1)">
              <path d="M60 43L72 27H98L110 43L85 76Z" fill="var(--vp-c-brand-soft)" />
              <path d="M60 43H110M72 27L78 43L85 76L92 43L98 27" fill="none" />
              <path d="M60 46L67 36M110 46L103 36" stroke="var(--vp-c-yellow-1)" stroke-width="8" />
            </g>
          </g>
        </svg>
        <b class="accent">0{{ index + 1 }} · {{ title }}</b><small>{{ note }}</small>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="正面螺丝数量对比">
    <svg viewBox="0 0 320 210" role="img" aria-label="上下各两颗；左右各两颗为八颗，左右各四颗为十二颗">
      <g v-for="(count,index) in [8,12]" :key="count" :transform="`translate(${80+index*160} 91)`">
        <path d="M-51 -76Q0 -88 51 -76Q74 0 51 76Q0 88 -51 76Q-74 0 -51 -76Z" fill="var(--vp-c-divider)" stroke="currentColor" />
        <path d="M-37 -58Q0 -66 37 -58Q54 0 37 58Q0 66 -37 58Q-54 0 -37 -58Z" fill="var(--vp-c-bg)" />
        <g v-for="side in [-1,1]" :key="side" :transform="`scale(${side} 1)`">
          <g v-for="[left,top] in [[26,-70],[26,70],[50,-42],[50,42],...(index ? [[54,-15],[54,15]] : [])]" :key="top" :transform="`translate(${left} ${top})`" :class="{accent: left === 54}">
            <circle r="7" /><path d="M0 -5L1 -2L5 -1L2 1L3 4L0 2L-3 4L-2 1L-5 -1L-1 -2Z" fill="var(--vp-c-bg)" />
          </g>
        </g>
        <text y="8" font-size="26" font-weight="700">{{ count }} 颗</text>
        <text y="108">左右各 {{ index ? 4 : 2 }} 颗</text>
      </g>
    </svg>
    <small>只数正面。上下各两颗不变，差别在左右弧边。</small>
  </section>
</template>

<style scoped>
.tiles { grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr)); }
.tiles svg { max-width: 195px; }
</style>
