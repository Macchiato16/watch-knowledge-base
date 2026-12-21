<script setup lang="ts">
import { computed, ref } from 'vue'
import { shuffled } from './shuffle'
import Photo from './Photo.vue'
import { dials } from './dials'
type Sample = {
  ref: string
  photo: string
  segments: readonly { code: string; meaning: string; isEmptySlash?: boolean }[]
}
const props = defineProps<{ examples: Sample[] }>()
const index = ref(0)
const selected = ref<string[]>([])
const error = ref('')
const hint = ref(false)
const item = computed(() => props.examples[index.value])
const step = computed(() => selected.value.length)
const clues: Record<string, string> = {
  '5711/1A-010': '蓝黑盘钢王，精钢链带、素圈',
  '5726A-001': '灰盘年历鹦鹉螺，精钢表壳配鳄鱼皮带',
  '5726/1A-014': '蓝黑渐变盘年历鹦鹉螺，精钢链带',
  '5711/1300A-001': '橄榄绿盘钢王，精钢链带、原厂长方钻圈',
  '5268/200R-010': '灰褐盘自动机械手雷，玫瑰金圆钻圈、复合胶带',
  '5821/1AR-001': '方壳大三针，精钢与玫瑰金双色链带',
  '6119G-001': '卡拉卓华手动小三针，白金壳、皮带',
  '5270/1R-001': '万年历计时，玫瑰金表壳和水滴型金属链带',
}
const clue = computed(
  () => clues[item.value.ref] ?? item.value.segments[0].meaning + '，' + item.value.segments[1].meaning,
)
const options = computed(() => {
  const codes = [...new Set(props.examples.map((e) => e.segments[step.value].code))].sort()
  const right = item.value.segments[step.value].code
  return shuffled([right, ...shuffled(codes.filter((c) => c !== right)).slice(0, 3)])
})
const labels = ['基础型号', '结构码', '材质', '尾码']
const answer = computed(() => item.value.segments[step.value])
function pick(code: string) {
  if (code !== answer.value.code) {
    error.value = '再看一下' + labels[step.value] + ' · ' + answer.value.meaning.replaceAll('`', '')
    return
  }
  selected.value.push(code)
  error.value = ''
}
function next() {
  index.value = (index.value + 1) % props.examples.length
  hint.value = false
  selected.value = []
  error.value = ''
}
</script>
<template>
  <div class="pp-split">
    <Photo
      :src="item.photo"
      label="待拼写的腕表"
      :focus="dials[item.segments[0].code]?.code === item.ref ? dials[item.segments[0].code].crop : undefined"
    />
    <div class="pp-stack">
      <strong>看配置拼型号 · {{ index + 1 }} / {{ examples.length }}</strong>
      <div>
        {{ clue }}
        <button v-if="answer && !hint" @click="hint = true">查尾码提示</button>
        <span v-if="hint"
          >配置尾码 <b>{{ item.segments[3].code }}</b></span
        >
      </div>
      <div class="pp-note" role="status">
        <strong>{{ selected.filter((code) => !code.includes('无斜杠')).join('') || '从基础型号开始' }}</strong>
        <div v-if="error">{{ error }}</div>
        <div v-else-if="answer">请选择{{ labels[step] }}</div>
        <div v-else>拼对了！再把完整编号连起来读一遍。</div>
      </div>
      <div v-if="answer" class="pp-row">
        <button v-for="code in options" :key="code" @click="pick(code)">{{ code }}</button>
      </div>
      <button @click="next">{{ answer ? '换一款' : '下一题 →' }}</button>
    </div>
  </div>
</template>
<style scoped>
b {
  white-space: nowrap;
}
</style>
