<script setup lang="ts">
import { computed, ref } from 'vue'
import Photo from './Photo.vue'
import { dials } from './dials'

const round = ref(false)
// Align whole watches in square frames. The image viewer uses the original photos.
const twenty4 = computed(() =>
  round.value
    ? {
        code: '7300/1200A-001',
        focus: [50, 56, 1.11],
        src: '/images/brands/patek-philippe/overview/7300-1200a-001.png',
      }
    : {
        code: '4910/1200A-001',
        focus: [50, 58, 1.15],
        src: '/images/brands/patek-philippe/overview/4910-1200a-001.png',
      },
)
const plates = computed(() => [
  {
    name: '卡拉卓华',
    purpose: '经典正装表',
    code: '6119G-001',
    focus: [50, 55, 1.08],
    src: '/images/brands/patek-philippe/training/6119g-001.png',
  },
  {
    name: '黄金椭圆',
    purpose: '黄金比例设计',
    code: '5738P-001',
    focus: [50, 56, 1.11],
    src: '/images/brands/patek-philippe/overview/5738p-001.png',
  },
  {
    name: 'Gondolo',
    purpose: '装饰艺术风格',
    code: '7041R-001',
    focus: [50, 61, 1.26],
    src: '/images/brands/patek-philippe/overview/7041r-001.png',
  },
  { name: 'Twenty~4', purpose: '日常女装表', ...twenty4.value },
  {
    name: '复杂功能',
    purpose: '世界时与年历等',
    code: '5231G-001',
    focus: [50, 56, 1.1],
    src: '/images/brands/patek-philippe/overview/5231g-001.png',
  },
  {
    name: '超级复杂功能',
    purpose: '万年历与报时等',
    code: '5236P-001',
    focus: [50, 55, 1.08],
    src: '/images/brands/patek-philippe/training/5236p-001.png',
  },
  { ...dials['5711'], focus: [50, 51, 1], name: '鹦鹉螺', purpose: '优雅运动表' },
  { ...dials['5167'], focus: [50, 55, 1.08], name: '手雷', purpose: '户外休闲表' },
  { ...dials['5821'], focus: [50, 52, 1], name: 'Cubitus', purpose: '方形运动表' },
])
</script>

<template>
  <section class="collection" aria-label="九个系列总览">
    <div class="series-plates">
      <figure v-for="item in plates" :key="item.name">
        <Photo :src="item.src" :focus="item.focus" :label="item.name + ' ' + item.code + ' 正面'" />
        <figcaption>
          <strong>{{ item.name }}</strong>
          <span>{{ item.purpose }}</span>
          <span class="reference">{{ item.code.slice(0, 4) }}</span>
        </figcaption>
      </figure>
    </div>
    <div class="variant">
      <span>Twenty~4 还有{{ round ? '长方形石英款' : '圆形自动上链款' }}</span>
      <button type="button" @click="round = !round">{{ round ? '看长方形款' : '看圆形款' }}</button>
    </div>
  </section>
</template>

<style scoped>
.collection {
  margin: 1.25em auto;
  container-type: inline-size;
}
.series-plates {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1em clamp(6px, 2cqw, 16px);
  margin: 1em auto 0;
  max-width: 33em;
}
figure {
  margin: 0;
  min-width: 0;
}
.series-plates .pp-photo {
  aspect-ratio: 1;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border: 1px solid var(--vp-c-divider);
}
figcaption {
  margin: 0.4em 0 0;
  font-size: max(14px, 0.93em);
  line-height: 1.5;
  text-align: center;
  color: var(--vp-c-text-2);
}
strong,
.reference {
  display: block;
}
strong {
  color: var(--vp-c-text-1);
  text-wrap: balance;
}
.reference {
  font-family: var(--vp-font-family-mono);
  font-size: max(13px, 0.93em);
  overflow-wrap: anywhere;
}
.variant {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6em;
  margin-top: 0.8em;
  font-size: max(14px, 0.9em);
  color: var(--vp-c-text-2);
}
.variant button {
  min-height: 44px;
  padding: 0 0.45em;
  margin-top: 0.3em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 8px;
}
</style>
