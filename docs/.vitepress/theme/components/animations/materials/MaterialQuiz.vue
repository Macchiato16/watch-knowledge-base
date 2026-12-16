<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { byId, type Id } from './data'
type Question = {
  prompt: string
  stamp?: string
  options: string[]
  answer: number
  why: string
  chapter: Id
}
const questions: Question[] = [
  {
    stamp: 'Au750',
    prompt: '看到这枚印记，能直接确认什么？',
    options: ['一定是黄金色', '标示含金量为 75%', '一定是原装表壳'],
    answer: 1,
    why: '黄金、玫瑰金、白金都可能标 Au750。确认真伪还要核对型号和实物。',
    chapter: 'white-gold'
  },
  {
    stamp: 'Pt950',
    prompt: '银白色表壳标有这个印记，它表示哪种材料？',
    options: ['铂金', '白金', '精钢'],
    answer: 0,
    why: 'Pt 代表铂，950 表示标称含铂量为 95%。',
    chapter: 'platinum'
  },
  {
    prompt: '顾客重视耐刮，又担心磕碰。怎样介绍陶瓷表壳？',
    options: ['日常绝不会刮花', '硬度高，所以更耐摔', '一般摩擦较难留下划痕，边角撞击仍可能崩裂'],
    answer: 2,
    why: '硬度和韧性是两项不同的性质。',
    chapter: 'ceramic'
  },
  {
    stamp: '904L',
    prompt: '这串字符通常指什么？',
    options: ['铂金纯度', '不锈钢牌号', '陶瓷配方'],
    answer: 1,
    why: '904L 和 316L 是常见腕表用钢牌号。',
    chapter: 'steel'
  },
  {
    prompt: '两个体积相同的实心样块，哪个通常更重？',
    options: ['铂金', '精钢', '一样重'],
    answer: 0,
    why: '体积相同时，密度较大的材料更重。比较整表还要考虑表带和机芯。',
    chapter: 'platinum'
  },
  {
    prompt: '白色 K 金表壳局部露出微暖底色，应先核对什么？',
    options: ['直接判定是假表', '表盘颜色', '该型号是否镀铑及镀层状况'],
    answer: 2,
    why: '部分白金采用镀铑工艺，应先核对具体型号与表面处理。',
    chapter: 'white-gold'
  },
  {
    stamp: '18K',
    prompt: '黄金和玫瑰金都标有 18K，为什么色泽不同？',
    options: ['合金的配比不同', '玫瑰金一定含金量更低', '只有抛光方式不同'],
    answer: 0,
    why: '相同含金量下，铜、银等组分的比例仍会改变颜色。',
    chapter: 'rose-gold'
  }
]
const round = ref(questions),
  index = ref(0),
  picked = ref(-1),
  missed = ref<Question[]>([])
const q = computed(() => round.value[index.value])
function choose(i: number) {
  if (picked.value !== -1) return
  picked.value = i
  if (i !== q.value.answer) missed.value.push(q.value)
}
function reset(retry = false) {
  round.value = retry ? [...missed.value] : questions
  index.value = 0
  picked.value = -1
  missed.value = []
}
function nextQuestion() {
  index.value++
  picked.value = -1
}
</script>
<template>
  <div class="quiz" aria-live="polite">
    <template v-if="q">
      <div class="line">
        <small>情景练习　{{ index + 1 }} / {{ round.length }}</small
        ><small>答对 {{ index + Number(picked !== -1) - missed.length }} 题</small>
      </div>
      <progress :value="index + Number(picked !== -1)" :max="round.length" />
      <div v-if="q.stamp" class="stamp">
        <b>{{ q.stamp }}</b><small>印记文字示意</small>
      </div>
      <strong>{{ q.prompt }}</strong>
      <button
        v-for="(option, i) in q.options"
        :key="option"
        :disabled="picked !== -1"
        :class="{ right: picked !== -1 && i === q.answer, wrong: i === picked && i !== q.answer }"
        @click="choose(i)"
      >
        {{ picked !== -1 && i === q.answer ? '✓' : picked === i ? '×' : ['A', 'B', 'C'][i] }}　{{ option }}
      </button>
      <template v-if="picked !== -1">
        <div class="take">{{ picked === q.answer ? '答对了。' : '再看一下。' }}{{ q.why }}</div>
        <div class="line">
          <a :href="withBase(byId[q.chapter].href)">复习{{ byId[q.chapter].name }}专章 ↗</a
          ><button class="primary" @click="nextQuestion">
            {{ index + 1 === round.length ? '查看结果' : '下一题 →' }}
          </button>
        </div>
      </template>
    </template>
    <template v-else>
      <strong>本轮答对 {{ round.length - missed.length }} / {{ round.length }} 题</strong>
      <div v-for="item in missed" :key="item.prompt" class="take">
        {{ item.prompt }}<small>{{ item.why }}</small>
      </div>
      <div class="choices">
        <button v-if="missed.length" class="primary" @click="reset(true)">重练错题</button
        ><button @click="reset()">再练一组</button>
      </div>
    </template>
  </div>
</template>
<style scoped>
.quiz {
  max-width: 620px;
  margin: auto;
}
progress {
  width: 100%;
  height: 5px;
  accent-color: var(--vp-c-brand-1);
}
.stamp {
  display: grid;
  justify-items: center;
  gap: 4px;
  margin: 14px 0;
}
.stamp b {
  font: 600 27px/1.3 monospace;
  letter-spacing: 0.15em;
  background: linear-gradient(125deg, #b6bec7, #f8fafc, #a8b0ba);
  color: #394757;
  padding: 14px 34px;
  border-radius: 10px;
  text-shadow: 1px 1px 1px white;
  box-shadow: inset 0 -3px 3px #47566860;
}
.quiz > button {
  display: block;
  text-align: left;
  width: 100%;
  margin: 9px 0;
  padding: 12px;
}
.quiz button.right {
  background: #2c926321;
  border-color: #389c78;
}
.quiz button.wrong {
  background: #cc613c18;
  border-color: #c26e54;
}
</style>
