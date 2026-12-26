<script setup lang="ts">
import { shallowRef } from 'vue'
import { withBase } from 'vitepress'
import { dials } from './dials'
import './reader.css'

const examples = [
  {
    code: '5711/1P',
    src: '/images/brands/patek-philippe/materials/patek-platinum-6-oclock-diamond.jpg',
    alt: '5711/1P 壳缘的小圆钻微距',
    caption: '6 点方向 · 圆钻',
    note: '沿着链带中节往上看，表壳下缘嵌着一颗小圆钻。盘面上的长方钻时标是另一处镶嵌。',
  },
  {
    code: '5822P',
    src: dials['5822'].src,
    alt: '5822P 正面，向下看 6 点方向的表壳与表带交界',
    caption: '6 点方向 · 长方钻',
    note: '从月相盘往下找到表带与表壳的交界。把下缘朝向自己，略微倾斜表身，找一颗横放的长方钻。',
  },
  {
    code: '6301P',
    src: '/images/brands/patek-philippe/materials/patek-6301p-001-front.png',
    alt: '6301P 正面，向上看 12 点方向两只表耳之间',
    caption: '12 点方向 · 表耳之间',
    note: '这次沿着数字 12 往上找。把表壳上缘朝向自己，从两只表耳之间观察暗钻。',
  },
]
const selected = shallowRef(examples[0])
</script>

<template>
  <section class="pp-lab pp-stack" aria-label="铂金暗钻位置对照">
    <div class="pp-nav">
      <button v-for="item in examples" :key="item.code" :aria-pressed="selected === item" @click="selected = item">
        {{ item.code }}
      </button>
    </div>
    <div class="pp-split">
      <div class="position-photo">
        <img :src="withBase(selected.src)" :alt="selected.alt" loading="lazy" />
        <span v-if="selected.code !== '5711/1P'" aria-hidden="true" :class="{ top: selected.code === '6301P' }" />
      </div>
      <div class="pp-stack" aria-live="polite">
        <strong>{{ selected.caption }}</strong>
        <svg v-if="selected.code !== '6301P'" viewBox="0 0 280 106" role="img" aria-label="从六点方向观察钻石形状的示意图">
          <path d="M14 26Q140 7 266 26V69Q140 81 14 69Z" fill="var(--vp-c-bg-alt)" stroke="currentColor" />
          <path d="M36 101V74H244V101M50 88H230" stroke="var(--vp-c-divider)" fill="none" />
          <g fill="var(--vp-c-brand-soft)" stroke="var(--vp-c-brand-1)" stroke-width="2">
            <g v-if="selected.code === '5822P'">
              <rect x="111" y="34" width="58" height="23" />
              <path d="M111 34L120 40H160L169 34M111 57L120 51H160L169 57M120 40V51M160 40V51" />
            </g>
            <g v-else>
              <circle cx="140" cy="46" r="16" />
              <path d="M124 46L140 30L156 46L140 62Z" />
            </g>
          </g>
        </svg>
        <small v-if="selected.code !== '6301P'">暗钻切工示意，比例已放大</small>
        <div>{{ selected.note }}</div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.position-photo {
  position: relative;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 10px;
  overflow: hidden;
}
.position-photo img {
  width: 100%;
  height: clamp(220px, 70cqw, 320px);
  margin: 0;
  object-fit: contain;
  background: transparent;
}
.position-photo span {
  position: absolute;
  top: 72%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: clamp(46px, 16cqw, 74px);
  height: 26px;
  border: 2px solid #ffcf54;
  box-shadow: 0 0 0 1px #281e10, inset 0 0 0 1px #281e10;
  border-radius: 50%;
  pointer-events: none;
}
.position-photo span.top {
  top: 27%;
}
</style>
