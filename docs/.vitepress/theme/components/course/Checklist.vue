<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'
import { samples, find } from './recognition'
import './course.css'
const rows = samples(useData().page.value.relativePath.split('/')[1])
const index = ref(0),
  checks = ref<number[]>([]),
  copied = ref('')
const watch = computed(() => rows[index.value])
const tasks = computed(() => [
  '核对基础型号和个体编号',
  watch.value.cue,
  watch.value.ask,
  '表圈、壳侧、底盖以及表带的现状照片',
  '核对 ' + find(watch.value.id).calibre + ' 与功能测试记录',
  '保修状态、维修单与换件记录',
  '附件合照、备用带与链节清点',
])
const report = computed(
  () =>
    watch.value.id +
    '\n' +
    tasks.value.map((t, i) => (checks.value.includes(i) ? '已查 · ' : '待补 · ') + t).join('\n'),
)
async function copy() {
  try {
    await navigator.clipboard.writeText(report.value)
    copied.value = '已复制'
  } catch {
    copied.value = '长按选取下方记录'
  }
}
function reset() {
  checks.value = []
  copied.value = ''
}
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="收表清单">
    <select v-model="index" aria-label="选择表款" @change="reset()">
      <option v-for="(r, i) in rows" :key="r.id" :value="i">{{ r.id }} · {{ r.series }}</option>
    </select>
    <label v-for="(t, i) in tasks" :key="i"
      ><input type="checkbox" :value="i" v-model="checks" @change="copied = ''" />{{ t }}</label
    >
    <button @click="copy">复制交接记录 · {{ checks.length }} / {{ tasks.length }}</button
    ><small role="status">{{ copied }}</small>
    <textarea
      v-if="copied && copied !== '已复制'"
      readonly
      :value="report"
      rows="9"
      aria-label="交接记录"
    ></textarea>
  </section>
</template>
<style scoped>
.academy input {
  appearance: auto;
  width: 19px;
  min-height: 19px;
  height: 19px;
  margin-right: 12px;
  vertical-align: middle;
}
.academy label {
  padding: 6px 0;
  cursor: pointer;
}
</style>
