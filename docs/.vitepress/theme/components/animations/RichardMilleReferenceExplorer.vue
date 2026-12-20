<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { find } from '../course/recognition'
const cases = [
  ['RM 055', '', '连写三位数', '保留前导零。对照白陶瓷圈与镂空的手动机芯。'],
  ['RM 07-01', 'ATZ-RG', '白陶瓷与红金', '先看表圈与底盖，再看中壳。'],
  ['RM 11-03', 'RG-TI', '红金和钛', '左右各拍一张，比较两种材料。'],
  ['RM 35-02', 'FQ', '石英纤维', '看红色层纹，再对自动陀。'],
  ['RM 35-03', 'CA-FQ', '碳纤维与石英纤维', '分开记中壳和前后圈，补拍蝶形摆陀。'],
  ['RM 61-01', 'CA-TZP', '碳纤维与陶瓷', '沿着不对称壳体找两种材质的交界。'],
  ['RM 65-01', 'CA', '碳纤维', '补拍计时按钮和快速上链按钮。'],
  ['RM 67-01', 'TI', '钛金属', '核对日期窗和侧面的表冠功能指示。'],
  ['RM 67-02', 'CA-FQ', '碳纤维与石英纤维', '同一组合还要比较配色、桥板和弹力带。'],
  ['RM 72-01', 'RG', '红金', '再看三个计时盘的位置和侧面的按钮。'],
]
const index = ref(0),
  row = computed(() => cases[index.value])
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="理查米尔销售简写对照">
    <strong>按报价单读型号与材质简写</strong>
    <div class="pp-row">
      <button v-for="([ref], i) in cases" :key="ref" :aria-pressed="index === i" @click="index = i">
        {{ ref }}
      </button>
    </div>
    <div class="pp-note">{{ row[0] }}　{{ row[1] }} · {{ row[2] }}</div>
    <div>{{ row[3] }}</div>
    <a :href="withBase(find(row[0]).url)">看 {{ row[0] }} 各版本 →</a>
  </section>
</template>
