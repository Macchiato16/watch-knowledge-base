<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { dials } from './dials'
import { detail } from './compareData'
import FocusPhoto from '../../FocusPhoto.vue'
import type { Position } from '../../modelCompare'
import './reader.css'

const history = [
  [1839, '日内瓦创立', '安东尼·百达与恰佩克合伙创办 Patek, Czapek & Co.。'],
  [1851, '百达与翡丽', '让·阿德里安·翡丽加入后，表厂正式定名 Patek, Philippe & Cie。'],
  [1887, '卡拉卓华十字', '十字徽标注册为商标。拿起一只百达翡丽，从表冠、表扣和自动陀上找找这枚十字。'],
  [1932, '斯登家族接掌', '斯登家族接掌表厂。同一年，卡拉卓华正装圆表问世。'],
  [1976, '第一代鹦鹉螺', '初代 3700 取形于轮船舷窗。看两侧的护耳，这个特征在后来的 5711 上依旧醒目。'],
  [1997, '手雷登场', 'Aquanaut 保留了圆润八角形轮廓，盘面换成格纹，搭配复合材料表带。'],
  [2009, '启用 PP 印记', '翻到机芯一侧，找盾形印记中的双 P。再读旁边的机芯刻字，分开记印记和机芯型号。'],
  [2024, 'Cubitus 亮相', '两只护耳加横纹盘，外轮廓改成了圆角方形。再看 5822，12 点下方多了瞬跳大日历。'],
] as const
const paths = [
  {
    name: '鹦鹉螺',
    start: 4,
    steps: [
      ['5711', '大三针', '看右侧日期窗和左右护耳。', 0],
      ['5811', '白金继任款', '放大日期窗，看立体的金属亮边。', 0],
      ['5810', '周年双针', '沿着 3 点方向看过去，原来开日历窗的位置换成了时标。', 1],
    ],
  },
  {
    name: '手雷',
    start: 5,
    steps: [
      ['5167', '经典大三针', '从格纹盘往下看，胶带上的纹路与盘面相呼应。', 2],
      ['5164', '两地时', '左侧多出上下两枚时区快调键。', 0],
      ['5968', '飞返计时', '看 6 点的计时盘，外形也沿用了手雷的八角轮廓。', 2],
    ],
  },
  {
    name: 'Cubitus',
    start: 7,
    steps: [
      ['5821', '方壳大三针', '观察四条长直边和短短的圆角。', 0],
      ['5822', '瞬跳大日历', '12 点下方的两片数字盘组成大日历。', 0],
      ['7128', '中号方壳', '表壳缩至 40 mm，保留两侧护耳与横纹盘。', 0],
    ],
  },
] as const
const year = ref(4)
const group = computed(() => paths.find((p) => p.start === year.value))
const index = ref(0)
const zoom = ref(false)
const step = computed(() => group.value?.steps[index.value])
const dial = computed(() => step.value && dials[step.value[0]])
const target = computed<Position | undefined>(() => {
  if (!zoom.value || !step.value || !dial.value) return
  const [x, y] = dial.value.points[step.value[3]]
  return [x, y]
})
function select(y: number, i = 0) {
  year.value = y
  index.value = i
  zoom.value = false
}
</script>
<template>
  <section class="pp-lab pp-stack history" aria-label="品牌大事记与系列演变">
    <div class="years">
      <button v-for="([date], i) in history" :key="date" :aria-pressed="year === i" @click="select(i)">
        {{ date }}
      </button>
    </div>
    <div class="pp-note" aria-live="polite">
      <strong>{{ history[year][0] }} 年 · {{ history[year][1] }}</strong>
      <div>{{ history[year][2] }}</div>
    </div>
    <div class="pp-row">
      <button
        v-for="path in paths"
        :key="path.name"
        :aria-pressed="year === path.start"
        @click="select(path.start)"
      >
        {{ path.name }}
      </button>
    </div>
    <div v-if="group && step && dial" class="pp-split">
      <button class="pp-photo" :aria-label="zoom ? '看全表' : '看识别部位'" @click="zoom = !zoom">
        <FocusPhoto :frame="dial" :target="target" :alt="dial.code" />
      </button>
      <div class="pp-stack">
        <div class="pp-row">
          <button
            v-for="([id], i) in group.steps"
            :key="id"
            :aria-pressed="index === i"
            @click="select(year, i)"
          >
            {{ id }}
          </button>
        </div>
        <strong>{{ dial.code }} · {{ step[1] }}</strong>
        <div>{{ step[2] }}</div>
        <div class="pp-between">
          <button @click="zoom = !zoom">{{ zoom ? '看全表' : '放大部位' }}</button>
          <a :href="withBase(detail(step[0]))">看型号专章 →</a>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.years {
  display: grid;
  gap: 5px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.years button {
  font-variant-numeric: tabular-nums;
}
@container (min-width: 42em) {
  .years {
    grid-template-columns: repeat(8, minmax(0, 1fr));
  }
}
.history .pp-photo {
  width: 100%;
  border-radius: 10px;
}
</style>
