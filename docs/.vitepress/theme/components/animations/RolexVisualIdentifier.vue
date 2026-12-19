<script setup lang="ts">
import WatchFilter, { type Profile, type Step } from '../WatchFilter.vue'
import RolexCompare from './rolex/RolexCompare.vue'
import { profiles, link, leather, gmt, diver, yacht, daytona, dd, old } from './rolex/catalog'
import { photos } from './rolex/photos'
const bezel: Record<string, string> = {
  '126710blro': '蓝红圈',
  '126710blnr': '黑蓝圈',
  '126710grnr': '黑灰圈',
  '126720vtnr': '黑绿圈',
  '126711chnr': '黑棕圈',
  '126715chnr': '黑棕圈',
  '126610ln': '黑色凹刻',
  '126610lv': '绿色凹刻',
  '126655': '黑色浮雕',
}
function refine(ids: string[]) {
  if (ids.every((id) => gmt(id) || diver(id) || yacht(id))) return (id: string) => bezel[id]
  if (ids.every(daytona)) return (id: string) => (old(id) ? '6 点无印刷皇冠' : '6 点有印刷皇冠')
  if (ids.every((id) => dd(id) || id === '126334')) return (id: string) => (dd(id) ? '有星期窗' : '无星期窗')
}
const steps: Step[] = [
  {
    name: '外圈',
    title: '外圈上的数字或装饰最像哪一组？',
    options: [
      ['陶瓷测速', '126500ln'],
      ['金属测速', '126508'],
      ['渐变宝石', '116595rbow'],
      ['三角坑纹', '128238'],
      ['60 分钟', '126610ln'],
      ['24 小时', '126710blro'],
    ],
  },
  {
    name: '盘面',
    title: '先数小盘，再看日期和星期。',
    options: [
      ['三小盘', '116500ln'],
      ['只开日期窗', '126334'],
      ['星期和日期', '228238'],
      ['第四根箭头针', '126710blnr'],
    ],
  },
  {
    name: '表带',
    title: '看靠近表耳的第一节，能看到几排？',
    options: [
      ['三排蚝式链', '126610ln'],
      ['五珠链', '126334'],
      ['元首链', '228238'],
      ['黑色弹性带', '126655'],
      ['皮带', '116515ln'],
    ],
  },
  {
    name: '壳侧',
    title: '找表冠的方向，再看上下有没有计时按钮。',
    options: [
      ['右冠双按把', '126500ln'],
      ['右冠无按把', '126610lv'],
      ['左冠左历', '126720vtnr'],
    ],
  },
]
// A reference can be sold with more than one bracelet. Keep those configurations selectable.
const rows: Profile[] = [
  ['126610ln', 4, 1, 0, 1],
  ['126610lv', 4, 1, 0, 1],
  ['126655', 4, 1, 3, 1],
  ['126710blro', 5, 3, 1, 1],
  ['126710blnr', 5, 3, 1, 1],
  ['126710grnr', 5, 3, 1, 1],
  ['126720vtnr', 5, 3, 0, 2],
  ['126720vtnr', 5, 3, 1, 2],
  ['126711chnr', 5, 3, 0, 1],
  ['126715chnr', 5, 3, 0, 1],
  ['126710blro', 5, 3, 0, 1],
  ['126710blnr', 5, 3, 0, 1],
  ['126710grnr', 5, 3, 0, 1],
  ['126334', 3, 1, 1, 1],
  ['126334', 3, 1, 0, 1],
  ['128238', 3, 2, 2, 1],
  ['228238', 3, 2, 2, 1],
  ['116500ln', 0, 0, 0, 0],
  ['126500ln', 0, 0, 0, 0],
  ['126506', 0, 0, 0, 0],
  ['116505', 1, 0, 0, 0],
  ['126505', 1, 0, 0, 0],
  ['116508', 1, 0, 0, 0],
  ['126508', 1, 0, 0, 0],
  ['116515ln', 0, 0, 3, 0],
  ['116515ln', 0, 0, 4, 0],
  ['116518ln', 0, 0, 3, 0],
  ['126518ln', 0, 0, 3, 0],
  ['116595rbow', 2, 0, 0, 0],
  ['126599rbow', 2, 0, 0, 0],
]
</script>
<template>
  <WatchFilter
    anchor="rolex-finder"
    brand="劳力士"
    :steps="steps"
    :profiles="rows"
    :refine="refine"
    :dials="photos"
    :guide="link"
    :sample="(id, step, i) => (step === 2 && i === 4 ? leather : photos[id])"
    :photo="(id, answers) => (answers[2] === 4 ? leather : photos[id])"
    :hint="
      (id, answers) =>
        answers[2] === 4
          ? '早期棕色皮带配置，图鉴另有后期弹性带。'
          : profiles[id].name + ' · ' + profiles[id].find
    "
  >
    <template #step="{ step }"
      ><small v-if="step === 0">60 分钟圈也包括黑色浮雕圈。看不清刻度时可以跳过。</small>
      <small v-if="step === 2"
        >早期 116515LN 也配皮带。图鉴主图为后期弹性带，同型号可能有多种配置。</small
      ></template
    >
    <template #note="{ answers }"
      ><small v-if="answers[2] >= 0"
        >结果按基础型号列出，图中盘色和表带以图鉴代表款为准。核对完整尾码后再确认配置。</small
      ></template
    >
    <template #default="{ ids }"><RolexCompare :ids="ids" /></template>
  </WatchFilter>
</template>
