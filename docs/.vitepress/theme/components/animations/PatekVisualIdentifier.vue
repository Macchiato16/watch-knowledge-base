<script setup lang="ts">
import { dials } from './patek/dials'
import { clues, guide } from './patek/compareData'
import PatekCompare from './patek/PatekCompare.vue'
import WatchFilter, { type Step } from '../WatchFilter.vue'
const steps: Step[] = [
  {
    name: '壳形',
    title: '看表壳两侧和盘面纹路，哪张最接近？',
    options: [
      ['双耳横纹', '5711'],
      ['双耳波浪纹', '7118'],
      ['圆角方壳', '5821'],
      ['格纹手雷', '5167'],
    ],
  },
  {
    name: '盘面',
    title: '看得到哪些指针或显示？',
    options: [
      ['双针无日历', '5810'],
      ['三针右侧日期', '5711'],
      ['三针下方日期', '7118'],
      ['两地时', '5164'],
      ['累计计时盘', '5980'],
      ['月相', '5726'],
      ['三针无日历', '5268'],
    ],
  },
  {
    name: '侧键',
    title: '忽略表冠和小校正孔，凸出的按键在哪一侧？',
    options: [
      ['无按键', '5167'],
      ['仅左侧', '5164'],
      ['仅右侧', '5968'],
      ['左右都有', '5990'],
    ],
  },
  {
    name: '表圈',
    title: '表圈是否镶石？看不清时可以跳过。',
    options: [
      ['素圈', '7118'],
      ['镶石', '7010'],
    ],
  },
]
// Each row describes one compatible set of features, including jewellery versions.
type Profile = [id: string, shape: number, face: number, buttons: number, bezel: number]
const profiles: Profile[] = [
  ['5711', 0, 1, 0, 0],
  ['5711', 0, 1, 0, 1],
  ['5811', 0, 1, 0, 0],
  ['5811', 0, 1, 0, 1],
  ['5810', 0, 0, 0, 0],
  ['5712', 0, 5, 0, 0],
  ['5726', 0, 5, 0, 0],
  ['5740', 0, 5, 0, 0],
  ['5980', 0, 4, 2, 0],
  ['5980', 0, 4, 2, 1],
  ['5990', 0, 3, 3, 0],
  ['5990', 0, 4, 3, 0],
  ['5990', 0, 3, 3, 1],
  ['5990', 0, 4, 3, 1],
  ['7010', 1, 1, 0, 1],
  ['7118', 1, 2, 0, 0],
  ['7118', 1, 2, 0, 1],
  ['7118', 1, 6, 0, 1],
  ['5821', 2, 1, 0, 0],
  ['7128', 2, 1, 0, 0],
  ['5822', 2, 5, 0, 0],
  ['5167', 3, 1, 0, 0],
  ['5168', 3, 1, 0, 0],
  ['5164', 3, 3, 1, 0],
  ['5261', 3, 5, 0, 0],
  ['5968', 3, 4, 2, 0],
  ['5067', 3, 1, 0, 1],
  ['5068', 3, 1, 0, 1],
  ['5069', 3, 1, 0, 1],
  ['5267', 3, 1, 0, 1],
  ['5268', 3, 1, 0, 1],
  ['5268', 3, 6, 0, 1],
  ['5269', 3, 3, 0, 0],
  ['5269', 3, 3, 0, 1],
]
const noDate: Record<string, { src: string; crop: number[] }> = {
  '5268': {
    src: '/images/brands/patek-philippe/aquanaut-luce-modern/patek-5268-461g-001-high-jewelry.jpg',
    crop: [50, 50, 1.2],
  },
  '7118': {
    src: '/images/brands/patek-philippe/nautilus-ladies/patek-7118-1450r-001-snow-pave.jpg',
    crop: [50, 50, 1.25],
  },
}
</script>
<template>
  <WatchFilter
    anchor="pp-finder"
    brand="百达翡丽"
    :steps="steps"
    :profiles="profiles"
    :dials="dials"
    :guide="guide"
    :sample="(id, step, i) => (step === 1 && i === 6 ? noDate[id] : dials[id])"
    :photo="(id, answers) => (answers[1] === 6 ? noDate[id] : dials[id])"
    :hint="(id, answers) => (answers[1] === 6 ? '特殊镶嵌款，省略了常规版的日期窗。' : clues[id])"
  >
    <template #step="{ step }">
      <small v-if="step === 1">5990 同时有两地时和计时功能，两项都能找到它。三针无日历含特殊镶嵌款。</small>
    </template>
    <template #note="{ answers }">
      <small v-if="answers[1] === 6 || answers[3] === 1"
        >按基础型号列出不同配置，正面对照以图鉴代表款为准。镶嵌范围、日期窗可能随版本不同。</small
      >
    </template>
    <template #default="{ ids }"><PatekCompare :ids="ids" /></template>
  </WatchFilter>
</template>
