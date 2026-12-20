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
      '哪枚离岸型用内圈测量经过的分钟数？',
      '15720',
      '26238',
      0,
      '看表壳左上角的第二枚表冠，以及表盘边缘的分钟刻度。',
      'offshore',
    ],
    ['哪枚在 6 点放置了立体 AP 标？', '15510', '16202', 1, 'Jumbo 保留下置 AP，中心只装时分两根指针。', ''],
    [
      '哪枚有独立启停计时的按把？',
      '15551',
      '26231',
      1,
      '两款都有钻圈。右图表冠旁的两枚按把与三个小盘配合使用。',
      'diamonds',
    ],
  ],
  materials: [
    [
      '哪一枚是黑陶瓷壳带的双摆轮？',
      '15407',
      '15416',
      1,
      '这组对照中，右图的圈、壳和链带都是黑色。开口处可以看到同样的金色摆轮桥。',
      'open',
    ],
    [
      '哪张图里的黑色延伸到链带？',
      '77350',
      '67650',
      0,
      '左图为黑陶瓷，右图是黑盘配精钢壳带。确认材质还要核对 CE 或 ST。',
      'small',
    ],
    [
      '哪一张是玫瑰金表壳搭配米白色胶带？',
      '26238',
      '26231',
      1,
      '先看表耳之间有无金属链节。右图是玫瑰金配胶带，左图是同色金属带。',
      'offshore',
    ],
  ],
  craftsmanship: [
    [
      '哪款能从盘面看到金色摆轮桥？',
      '15407',
      '15510',
      0,
      '左图机芯镂空，沿中心向左下看摆轮桥。右图表盘有大格纹。',
      '',
    ],
    [
      '哪枚 37 毫米腕表在每段圈边镶了五颗钻？',
      '26231',
      '15551',
      1,
      '同样有八枚六角螺丝，左边每段四颗，右边五颗。',
      'diamonds',
    ],
    [
      '哪一款用特大格纹配宽指针？',
      '15720',
      '16202',
      0,
      '左图潜水表格块粗大，右图 Jumbo 为细密的小格纹。',
      '',
    ],
  ],
  'reference-guide': [
    [
      '15551ST.ZZ 中的 ZZ 在哪张图上能找到线索？',
      '15550',
      '15551',
      1,
      '同为精钢，右图是镶钻圈。核对完整编号与出厂资料才能确认镶嵌配置。',
      'bezel',
    ],
    [
      '15407ST 中的 ST 对应哪张图示配置？',
      '15407',
      '15416',
      0,
      '左图为精钢，右图为 15416CE 黑陶瓷。',
      'open',
    ],
    [
      '哪一款对应 26238OR.OO.2000OR 的金属链带？',
      '26231',
      '26238',
      1,
      '右图表头和链带均为玫瑰金。左图虽然也是玫瑰金表壳，却接胶带。',
      'offshore',
    ],
  ],
  'warranty-evolution': [
    [
      '哪张图展示了传统装订式保修本？',
      'book',
      'box',
      0,
      '先区分册页和卡片形态，具体年代仍需查原始资料。',
      '',
    ],
    [
      '核对表号时，哪一面有数据栏？',
      'box',
      'numbers',
      1,
      '在卡片背面区分表号与保修编号，再逐项核对实表。',
      '',
    ],
    [
      '哪张图适合观察电子保卡的二维码？',
      'numbers',
      'book',
      0,
      '二维码只提供查询入口。还要核对编号、表款配置及实际保修状态。',
      '',
    ],
  ],
}
const papers: Record<string, string> = {
  book: '/images/brands/audemars-piguet/warranty/ap-legacy-warranty-booklet-pre2017.jpg',
  box: '/images/brands/audemars-piguet/warranty/ap-modern-green-nfc-card-front-box.jpg',
  numbers: '/images/brands/audemars-piguet/warranty/ap-modern-green-card-back-qrcode.jpg',
}
const props = defineProps<{ chapter: string }>()
const list = tasks[props.chapter]
const index = ref(0),
  selected = ref(-1),
  score = ref(0)
const item = computed(() => list[index.value])
const pair = computed(() => item.value.slice(1, 3) as string[])
function frame(id: string) {
  if (papers[id]) return { src: papers[id], crop: [50, 50, 1] }
  if (id === '26231' || id === '26238') return { src: dials[id].src, crop: [48, 48, 1.12] }
  return dials[id]
}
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
        <FocusPhoto :frame="frame(id)" :alt="i ? '右图' : '左图'" />
        {{ i ? '右图' : '左图' }}{{ selected >= 0 && item[3] === i ? ' ✓' : '' }}
      </button>
    </div>
    <template v-if="selected >= 0">
      <div class="pp-note" role="status">
        <b>{{ item[3] === selected ? '答对了' : '再看' + (item[3] ? '右图' : '左图') }}</b>　{{ item[4] }}
      </div>
      <div v-if="item[5]" class="pp-between">
        <a v-for="id in pair" :key="id" :href="withBase(link(id))">{{ id.toUpperCase() }}</a><a
          :href="withBase(path(topics[item[5]].slug))"
          >看专题 →</a
        >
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
