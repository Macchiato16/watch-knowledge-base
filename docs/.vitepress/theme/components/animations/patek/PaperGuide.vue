<script setup lang="ts">
import { ref } from 'vue'
import './reader.css'
const fields = [
  ['Référence', '型号', '核对完整编号，包括斜杠、材质字母与配置尾码。'],
  ['Mouvement', '机芯号', '对应这一枚机芯的独立编号。机芯型号是另一项信息。'],
  ['Boîte', '表壳号', '对应表壳的编号，与机芯号分别记录。缺少某一项时先核对年代和版式。'],
  ['Cadran', '盘面', '核对盘色、时标和镶嵌描述，注意不同年份的用词。'],
  ['Date', '日期', '区分销售日期与档案摘录签发日期。'],
  ['Détaillant', '经销商', '核对销售方、签章及凭证信息是否一致。']
]
const current = ref(0)
const test = ref(false)
const target = ref(1)
const choice = ref(-1)
</script>
<template>
  <section class="pp-lab" aria-label="证书字段识读">
    <div class="pp-nav">
      <button :aria-pressed="!test" @click="test = false">字段释义</button>
      <button
        :aria-pressed="test"
        @click="test = true; choice = -1"
      >
        找字段练习
      </button>
    </div>
    <div class="pp-split">
      <div class="paper">
        <b>字段示意 · 教学样本</b>
        <button
          v-for="([label], i) in fields"
          :key="label"
          :aria-pressed="(test ? choice : current) === i"
          @click="test ? (choice = i) : (current = i)"
        >
          {{ label }} <span>••••••</span>
        </button>
      </div>
      <div aria-live="polite">
        <template v-if="test">
          <strong>请指出「{{ fields[target][1] }}」所在行</strong>
          <div v-if="choice !== -1">
            {{ choice === target ? '答对了。' : '你选的是' + fields[choice][1] + '，再试一次。' }}
            {{ fields[choice][2] }}
          </div>
          <button
            v-if="choice === target"
            @click="target = (target + 1) % fields.length; choice = -1"
          >
            下一题
          </button>
        </template>
        <template v-else
          ><strong>{{ fields[current][1] }}</strong>
          <div>{{ fields[current][2] }}</div></template
        >
        <small>示意位置不代表固定版式。单项特征无法证明文件真伪。</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.paper {
  border: 4px double var(--vp-c-divider);
  padding: 10px;
  display: grid;
  gap: 4px;
  text-align: center;
}
.paper button {
  text-align: left;
}
.paper span {
  float: right;
  opacity: 0.5;
}
</style>
