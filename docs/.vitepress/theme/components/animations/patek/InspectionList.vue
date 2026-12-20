<script setup lang="ts">
import { computed, ref } from 'vue'
import './reader.css'
const watches = [
  {
    id: '5711',
    dial: '盘色、日期窗、表圈镶嵌与完整尾码',
    movement: '机芯代际、印记、走时与拉冠停秒表现',
    band: '扣型、在表链节与盒内余节',
  },
  {
    id: '5167A',
    dial: '黑色格纹盘、3 点位日期窗与胶带接口',
    movement: '机芯刻字、走时与日历切换',
    band: '压扣或双按扣、两段胶带余量与合扣腕围',
  },
  {
    id: '5726',
    dial: '星期、月份双窗，6 点位日期、月相与 24 小时显示',
    movement: '机芯型号、年历显示与调校记录',
    band: '有无 /1、头粒接法、配带与调校笔',
  },
]
const model = ref(0)
const checked = ref<string[]>([])
const rows = computed(() => {
  const watch = watches[model.value]
  return [
    '完整型号、出生纸与售出日期',
    watch.dial,
    '表圈、护耳、壳侧与底盖品相',
    watch.movement,
    watch.band,
    '机芯号、表壳号与服务记录',
    '附件合照、缺件与待补拍部位',
  ]
})
function select(i: number) {
  if (model.value !== i) {
    model.value = i
    checked.value = []
  }
}
</script>
<template>
  <section class="pp-lab" aria-label="收表核对练习">
    <div class="pp-nav">
      <button v-for="(watch, i) in watches" :key="watch.id" :aria-pressed="i === model" @click="select(i)">
        {{ watch.id }}
      </button>
    </div>
    <div class="pp-between">
      <strong role="status">已核对 {{ checked.length }} / {{ rows.length }} 项</strong>
      <button @click="checked = []">重新检查</button>
    </div>
    <label v-for="row in rows" :key="row">
      <input v-model="checked" type="checkbox" :value="row" />{{ row }}
    </label>
    <div v-if="checked.length === rows.length" class="pp-note">
      核对完毕。试着把这只 {{ watches[model].id }} 的配置、品相和随表附件连起来报一遍。
    </div>
  </section>
</template>
<style scoped>
label {
  display: flex;
  align-items: center;
  padding: 9px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  gap: 12px;
  cursor: pointer;
  min-height: 48px;
}
.pp-lab label input {
  appearance: auto;
  flex: none;
  width: 20px;
  height: 20px;
  min-height: 0;
  padding: 0;
  accent-color: var(--vp-c-brand-1);
}
</style>
