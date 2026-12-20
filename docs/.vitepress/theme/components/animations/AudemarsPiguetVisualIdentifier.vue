<script setup lang="ts">
import WatchFilter, { type Profile, type Step } from '../WatchFilter.vue'
import ApCompare from './audemars-piguet/ApCompare.vue'
import { link, models, profiles, previews } from './audemars-piguet/catalog'
const steps: Step[] = [
  {
    name: '盘面',
    title: '先数指针，留意计时盘的排列。',
    options: [
      ['双针有历', '15202'],
      ['大三针有历', '15510'],
      ['双摆轮镂空', '15407'],
      ['横排三眼', '26331'],
      ['纵排三眼', '26238'],
    ],
  },
  {
    name: '表圈',
    title: '看两颗六角螺丝之间的装饰。',
    options: [
      ['无钻圈', '15550'],
      ['每段五颗', '15551'],
      ['每段四颗', '26231'],
    ],
  },
  {
    name: '表冠',
    title: '表壳两侧有什么操作件？',
    options: [
      ['单表冠', '15500'],
      ['表冠与按把', '26240'],
      ['左上另有表冠', '15720'],
    ],
  },
  {
    name: '标识',
    title: 'AP 两个字母在哪里？仅有英文全名时选最后一项。',
    options: [
      ['12 点', '15500'],
      ['6 点', '16202'],
      ['3 点', '26238'],
      ['无独立 AP', '15510'],
    ],
  },
]
const rows: Profile[] = models.map((id) => {
  const { family } = profiles[id]
  return [
    id,
    family === 'balance'
      ? 2
      : family === 'chrono'
        ? id === '26238'
          ? 4
          : 3
        : family === 'auto' || family === 'diver'
          ? 1
          : 0,
    id === '26231' ? 2 : ['15551', '77451'].includes(id) ? 1 : 0,
    family === 'diver' ? 2 : family === 'chrono' ? 1 : 0,
    family === 'jumbo'
      ? 1
      : id === '26238'
        ? 2
        : ['15500', '77350', '67650', '15720', '26331', '26239', '26231'].includes(id)
          ? 0
          : 3,
  ]
})
function refine(ids: string[]) {
  if (new Set(ids.map((id) => profiles[id].size)).size > 1) return (id: string) => profiles[id].size + ' mm'
  return (id: string) => 'Cal. ' + profiles[id].cal
}
</script>
<template>
  <WatchFilter
    anchor="ap-finder"
    brand="爱彼"
    :steps="steps"
    :profiles="rows"
    :dials="previews"
    :guide="link"
    :refine="refine"
    :hint="(id) => profiles[id].size + ' mm · ' + profiles[id].summary"
  >
    <template #note
      ><small
        >按图示配置筛选。15202 以 2012 年后的 1240 链带款为例。核对表径和完整编号后再确认具体版本。</small
      ></template
    >
    <template #default="{ ids }"><ApCompare :ids="ids" /></template>
  </WatchFilter>
</template>
