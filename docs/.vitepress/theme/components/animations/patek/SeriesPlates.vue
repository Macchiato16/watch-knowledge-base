<script setup lang="ts">
import { computed, ref } from 'vue'
import Photo from './Photo.vue'
import { dials } from './dials'

const props = defineProps<{ group: 'classic' | 'styles' | 'sport' | 'complications' }>()
const round = ref(false)
// Align the full watches in square frames while keeping the original for the image viewer.
const calatrava = {
  name: '卡拉卓华',
  code: '6119G-001',
  focus: [50, 55, 1.08],
  src: '/images/brands/patek-philippe/training/6119g-001.png',
  cue: '圆壳配两排巴黎钉纹，6 点有小秒盘。',
}
const twenty4 = computed(() =>
  round.value
    ? {
        name: 'Twenty~4',
        code: '7300/1200A-001',
        focus: [50, 56, 1.11],
        src: '/images/brands/patek-philippe/overview/7300-1200a-001.png',
        cue: '圆形自动上链款，6 点开日期窗。',
      }
    : {
        name: 'Twenty~4',
        code: '4910/1200A-001',
        focus: [50, 58, 1.15],
        src: '/images/brands/patek-philippe/overview/4910-1200a-001.png',
        cue: '长方形石英款，链带呈手镯式。',
      },
)
const plates = computed(() => {
  switch (props.group) {
    case 'classic':
      return [
        calatrava,
        {
          name: '黄金椭圆',
          code: '5738P-001',
          focus: [50, 56, 1.11],
          src: '/images/brands/patek-philippe/overview/5738p-001.png',
          cue: '椭圆轮廓，上下略平，两侧带弧度。',
        },
        {
          name: 'Gondolo',
          code: '7041R-001',
          focus: [50, 61, 1.26],
          src: '/images/brands/patek-philippe/overview/7041r-001.png',
          cue: '枕形表壳，四边微鼓，四角收圆。',
        },
        twenty4.value,
      ]
    case 'styles':
      return [
        { ...calatrava, cue: '正装风格 · 圆壳与皮带' },
        { ...dials['5711'], focus: [50, 51, 1], name: '鹦鹉螺', cue: '运动风格 · 八角圈与钢链' },
      ]
    case 'sport':
      return [
        { ...dials['5167'], focus: [50, 55, 1.08], name: '手雷', cue: '格纹从盘面延伸到胶带。' },
        { ...dials['5821'], focus: [50, 52, 1], name: 'Cubitus', cue: '方形表壳，四角收圆，盘面有横纹。' },
      ]
    case 'complications':
      return [
        {
          name: '复杂功能时计',
          code: '5231G-001',
          focus: [50, 56, 1.1],
          src: '/images/brands/patek-philippe/overview/5231g-001.png',
          cue: '世界时 · 地图外有 24 小时环和城市环。',
        },
        {
          name: '超级复杂功能时计',
          code: '5236P-001',
          focus: [50, 55, 1.08],
          src: '/images/brands/patek-philippe/training/5236p-001.png',
          cue: '万年历 · 星期、日期、月份排在同一扇长窗里。',
        },
      ]
  }
})
</script>

<template>
  <div class="series-plates" :class="'pp-' + group">
    <figure v-for="item in plates" :key="item.name">
      <Photo :src="item.src" :focus="item.focus" :label="item.name + ' ' + item.code + ' 正面，' + item.cue" />
      <figcaption>
        <strong>{{ item.name }}</strong>
        <span class="reference">{{ item.code }}</span>
        <span class="cue">{{ item.cue }}</span>
        <button v-if="item === twenty4" type="button" @click="round = !round">
          {{ round ? '看长方形款' : '看圆形款' }}
        </button>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.series-plates {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2em 12px;
  margin: 1.25em auto;
  max-width: 32em;
}
figure {
  margin: 0;
  min-width: 0;
}
.series-plates .pp-photo {
  aspect-ratio: 1;
  background: white;
  border: 1px solid var(--vp-c-divider);
}
figcaption {
  margin: 0.5em 0 0;
  font-size: 0.93em;
  line-height: 1.55;
  text-align: center;
  color: var(--vp-c-text-2);
}
strong,
.reference,
.cue {
  display: block;
}
strong {
  color: var(--vp-c-text-1);
  font-size: 1.05em;
}
.reference {
  font-family: var(--vp-font-family-mono);
  font-size: 0.93em;
  margin: 0.18em 0 0.35em;
  overflow-wrap: anywhere;
}
figcaption button {
  min-height: 44px;
  padding: 0 0.8em;
  margin-top: 0.4em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 8px;
}
@media (min-width: 768px) {
  .pp-classic {
    max-width: none;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
