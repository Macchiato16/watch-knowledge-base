<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from '../../FocusPhoto.vue'
import { dials, link, path } from './catalog'
import { topics } from './topics'
import '../patek/reader.css'

type Prompt = [
  question: string,
  first: string,
  second: string,
  correct: number,
  reason: string,
  topic: string,
]
const tasks: Record<string, Prompt[]> = {
  index: [
    [
      '哪枚表能用箭头针读基准时间？',
      '126610lv',
      '126720vtnr',
      1,
      '绿色外圈很相似。观察下半圈有没有 12，以及中央有没有绿色箭头针。',
      'rotating',
    ],
    [
      '哪枚同时显示星期和日期？',
      '228238',
      '126334',
      0,
      '上方长弧窗显示完整星期，右边凸透镜下是日期。',
      'dress',
    ],
    [
      '哪枚可以用右侧按把独立计时？',
      '126655',
      '126518ln',
      1,
      '数小盘与按把。迪通拿的右上键负责启停，右下键负责归零。',
      'flex',
    ],
  ],
  materials: [
    [
      '哪枚是钢与永恒玫瑰金组合？',
      '126715chnr',
      '126711chnr',
      1,
      '两枚都有棕黑圈和暖色中节。右图外排链节和表耳是钢色。',
      'rootbeer',
    ],
    [
      '哪枚采用铂金表壳？',
      '126506',
      '126500ln',
      0,
      '冰蓝盘和栗棕圈是这组的线索。再核对铂金印记与背透。',
      'precious',
    ],
    [
      '哪枚的表圈和表壳用料不同，属于白色黄金配钢的组合？',
      '128238',
      '126334',
      1,
      '右图日志型用白色黄金三角坑纹圈配钢壳。不要凭整体银白色断定全钢。',
      'dress',
    ],
  ],
  craftsmanship: [
    [
      '哪一枚有凸起的抛光分钟数字？',
      '126655',
      '126610ln',
      0,
      '左图哑光圈面与数字有高低差，右图用凹刻数字。',
      'nautical',
    ],
    [
      '哪一枚黑陶圈最外侧有窄金属边？',
      '116500ln',
      '126500ln',
      1,
      '沿右图 1 至 2 点方向追踪亮边，再结合副盘环和时标判断。',
      'steel',
    ],
    [
      '哪枚的表耳上也有密集镶嵌？',
      '116595rbow',
      '116505',
      0,
      '观察宝石圈与表带之间的四只表耳。仅凭这张图无法判断镶嵌是否原厂。',
      'rainbow',
    ],
  ],
  bracelets: [
    ['哪张能数出五排链节？', '126710blro', '126610ln', 0, '左图中间三排细窄，两侧各有一排宽链节。', 'gmt'],
    ['哪张是三排半圆形元首链？', '126334', '228238', 1, '右图链节呈半圆形，上方还有完整星期窗。', 'dress'],
    [
      '哪张使用 Oysterflex？',
      '116508',
      '126518ln',
      1,
      '右图黑色带身和黄金端件相接。柔性带内部有金属片。',
      'flex',
    ],
  ],
  'reference-guide': [
    ['哪一张对应 126610LV？', '126610ln', '126610lv', 1, '同为黑盘。LV 指绿色外圈，LN 指黑色外圈。', 'sub'],
    [
      '哪一张对应 126720VTNR？',
      '126720vtnr',
      '126710grnr',
      0,
      '先找绿黑双色外圈，再核对左侧表冠和日期。',
      'gmt',
    ],
    [
      '哪一张对应 126711CHNR？',
      '126715chnr',
      '126711chnr',
      1,
      'CHNR 描述双色外圈。前面数字的区别还对应间金和全金。',
      'rootbeer',
    ],
  ],
  'warranty-evolution': [
    [
      '哪一组是白底绿边卡与白色吊牌？',
      'white',
      'dark',
      0,
      '先看卡面和绿边，再分清吊牌。卡面版式只能提供年代线索。',
      '',
    ],
    [
      '哪一张属于较新的深绿卡样式？',
      'first',
      'dark',
      1,
      '右图为深绿色卡片。不能仅凭卡片颜色或手机感应结果判断真伪。',
      '',
    ],
    [
      '哪一张展示了第一代绿金色塑料卡的正反面？',
      'first',
      'white',
      0,
      '先核对版式，再核对表款编号、序列号及随附文件。',
      '',
    ],
  ],
}
const papers: Record<string, string> = {
  first: '/images/brands/rolex/warranty/rolex-2007-first-gen-plastic-card.jpg',
  white: '/images/brands/rolex/warranty/rolex-2015-white-green-card-white-tag.jpg',
  dark: '/images/brands/rolex/warranty/rolex-2020-dark-green-nfc-card.jpg',
}
const props = defineProps<{ chapter: string }>()
const list = tasks[props.chapter]
const index = ref(0),
  selected = ref(-1),
  score = ref(0)
const item = computed(() => list[index.value])
const pair = computed(() => item.value.slice(1, 3) as string[])
function answer(i: number) {
  if (selected.value !== -1) return
  selected.value = i
  if (i === item.value[3]) score.value++
}
function next() {
  selected.value = -1
  index.value = (index.value + 1) % list.length
  if (!index.value) score.value = 0
}
</script>
<template>
  <section class="pp-lab pp-stack basics" aria-label="基础篇看图练习">
    <small>第 {{ index + 1 }} / {{ list.length }} 题 · 已答对 {{ score }} 题</small>
    <strong>{{ item[0] }}</strong>
    <div class="pp-pair">
      <button v-for="(id, i) in pair" :key="id" :aria-pressed="selected === i" @click="answer(i)">
        <FocusPhoto :frame="dials[id] ?? { src: papers[id], crop: [50, 50, 1] }" :alt="i ? '右图' : '左图'" />
        {{ i ? '右图' : '左图' }}{{ selected >= 0 && item[3] === i ? ' ✓' : '' }}
      </button>
    </div>
    <template v-if="selected >= 0">
      <div class="pp-note" role="status">
        <b>{{ item[3] === selected ? '答对了' : '再看' + (item[3] ? '右图' : '左图') }}</b
        >　{{ item[4] }}
      </div>
      <div v-if="item[5]" class="pp-between">
        <a v-for="id in pair" :key="id" :href="withBase(link(id))">{{ id.toUpperCase() }}</a
        ><a :href="withBase(path(topics[item[5]].slug))">看专题 →</a>
      </div>
      <button @click="next">{{ index === list.length - 1 ? '重新练习' : '下一题 →' }}</button>
    </template>
  </section>
</template>
<style scoped>
.basics .pp-pair button {
  padding: 5px;
}
.basics .focus-frame {
  margin-bottom: 6px;
}
</style>
