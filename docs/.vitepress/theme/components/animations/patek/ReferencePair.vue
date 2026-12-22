<script setup lang="ts">
import { computed, ref } from 'vue'
import { dials } from './dials'
import Photo from './Photo.vue'
import './reader.css'

const props = defineProps<{ part: 'strap' | 'metal' | 'dial' | 'bezel' | 'bands' | 'round' | 'stones' }>()
const detail = ref(true)
const sameSuffix = ref(true)
const grey = '/images/brands/patek-philippe/reference-guide/5726-1a-001-front.png'
const green = '/images/brands/patek-philippe/reference-guide/patek-5711-1a-014-front.jpg'
const diamond = '/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg'
const leather = '/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png'
const blue = {
  src: dials['5726'].src,
  code: ['5726/1A', '-014', ''],
  focus: [50, 56, 2.46],
  caption: '蓝黑渐变盘',
}
const examples = {
  strap: {
    title: '灰盘 5726 对照表带',
    zoom: '放大看带头',
    rows: [
      {
        src: leather,
        code: ['5726', '', 'A-001'],
        focus: [50, 71, 2.4],
        caption: '黑色鳄鱼皮带',
      },
      { src: grey, code: ['5726', '/1', 'A-001'], focus: [50, 72, 2.4], caption: '精钢链带' },
    ],
  },
  metal: {
    title: '5821 对照材质字母',
    zoom: '放大看表圈与链节',
    rows: [
      { src: dials['5821'].src, code: ['5821/1', 'A', '-001'], focus: [50, 35, 2.05], caption: '精钢' },
      {
        src: '/images/brands/patek-philippe/training/5821-1ar-001.png',
        code: ['5821/1', 'AR', '-001'],
        focus: [50, 35, 2.05],
        caption: '精钢与玫瑰金',
      },
    ],
  },
  dial: {
    title: '钢链 5726 对照盘色',
    zoom: '放大看盘色',
    rows: [{ src: grey, code: ['5726/1A', '-001', ''], focus: [50, 48.5, 3.32], caption: '灰盘' }, blue],
  },
  suffix: {
    title: '同为 -014 的两款盘面',
    zoom: '放大看盘色',
    rows: [{ src: green, code: ['5711/1A', '-014', ''], focus: [50, 45, 3.18], caption: '橄榄绿盘' }, blue],
  },
  bezel: {
    title: '绿盘 5711 对照表圈',
    zoom: '放大看表圈',
    rows: [
      { src: green, code: ['5711', '/1', 'A-014'], focus: [50, 37, 3.7], caption: '素圈' },
      {
        src: diamond,
        code: ['5711', '/1300', 'A-001'],
        focus: [50, 37, 3.7],
        caption: '长方钻圈',
      },
    ],
  },
  bands: {
    title: '没有斜杠的两种表带',
    zoom: '放大看表带',
    rows: [
      { src: leather, code: ['5726', 'A-001', ''], focus: [50, 74, 2.65], caption: '鳄鱼皮带' },
      { src: dials['5167'].src, code: ['5167', 'A-001', ''], focus: [50, 74, 2.65], caption: '复合胶带' },
    ],
  },
  round: {
    title: '没有 /200 的两款圆钻圈',
    zoom: '放大看圆钻',
    rows: [
      { src: dials['5067'].src, code: ['5067', '', 'A-001'], focus: [50, 30, 2.8], caption: '无斜杠 · 圆钻圈' },
      { src: dials['7010'].src, code: ['7010', '/1', 'R-013'], focus: [50, 41, 4.3], caption: '金属链带 · 圆钻圈' },
    ],
  },
  stones: {
    title: '同为 /1300 的两种宝石',
    zoom: '放大看宝石',
    rows: [
      { src: diamond, code: ['5711', '/1300', 'A-001'], focus: [50, 37, 3.7], caption: '长方钻' },
      {
        src: '/images/brands/patek-philippe/training/7118-1300r-001.png',
        code: ['7118', '/1300', 'R-001'],
        focus: [50, 44, 3.7],
        caption: '锰铝榴石',
      },
    ],
  },
}
const example = computed(() => examples[props.part === 'dial' && sameSuffix.value ? 'suffix' : props.part])
</script>
<template>
  <section class="pp-lab pp-stack pair" :aria-label="example.title">
    <div v-if="part === 'dial'" class="pp-row" role="group" aria-label="盘色对照方式">
      <button type="button" :aria-pressed="!sameSuffix" @click="sameSuffix = false">同款换尾码</button>
      <button type="button" :aria-pressed="sameSuffix" @click="sameSuffix = true">同尾码换表款</button>
    </div>
    <div class="pp-pair">
      <div v-for="row in example.rows" :key="row.src">
        <div class="code">
          {{ row.code[0] }}<b>{{ row.code[1] }}</b
          >{{ row.code[2] }}
        </div>
        <Photo :src="row.src" :focus="detail ? row.focus : undefined" :label="row.code.join('') + row.caption" />
        <div>{{ row.caption }}</div>
      </div>
    </div>
    <button type="button" @click="detail = !detail">{{ detail ? '对照原图' : example.zoom }}</button>
  </section>
</template>
<style scoped>
.pair {
  max-width: 37em;
}
.pp-pair {
  text-align: center;
}
.code {
  font: 500 min(0.94em, 5cqw)/2.1 var(--vp-font-family-mono);
}
.code b {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 3px;
}
</style>
