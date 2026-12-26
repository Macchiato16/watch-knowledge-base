<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import './reader.css'
const src = withBase('/images/brands/patek-philippe/warranty/pp-modern-pp-seal-certificate-5524r.jpg')
const fields = [
  ['Référence', '完整型号', 52, 39.4, '从 5524 读到 R，再读到最后的 -001。'],
  [
    'Mouvement / Boîte',
    '机芯号与表壳号',
    50,
    42,
    '这张出生纸把两组编号印在同一行，左边是机芯号，右边是表壳号。',
  ],
  ['Calibre', '机芯型号', 53, 44.3, '324 S C FUS 是机芯型号，上一行才是这枚机芯的独立编号。'],
  ['Cadran / Dial', '盘面', 54, 52.9, 'BRUN DEGRADE 是渐变棕色，后面的 ARABES 指阿拉伯数字时标。'],
  ['Boîtier / Case', '表壳材质', 49, 54.5, 'OR ROSE 18 C. 指 18K 玫瑰金，对应型号里的 R。'],
  ['Bracelet / Strap', '表带', 48, 56, 'VEAU 是小牛皮。把这行和上面的表壳材质分开读。'],
  ['Détaillant', '经销商', 42, 75.8, '找经销商签章区的 TIFFANY & CO. 字样。'],
  ['Date de la vente', '售出日期', 40, 81.2, '看左下角手写的售出日期，再核对下方店章。'],
] as const
const current = ref(0)
const test = ref(false)
const choice = ref(-1)
const field = computed(() => fields[current.value])
const zoom = computed(() => (field.value[0] === 'Cadran / Dial' ? 2.9 : 3.4))
function set(i: number) {
  current.value = i
  choice.value = -1
}
function toggle(value: boolean) {
  test.value = value
  set(value ? 1 : 0)
}
</script>
<template>
  <section class="pp-lab" aria-label="证书字段识读">
    <div class="pp-nav">
      <button :aria-pressed="!test" @click="toggle(false)">字段释义</button>
      <button :aria-pressed="test" @click="toggle(true)">找字段练习</button>
    </div>
    <div class="pp-split">
      <button
        class="pp-photo sheet"
        aria-label="放大查看出生纸"
        @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
      >
        <img :src="src" alt="5524R-001 原产地证书" loading="lazy" />
        <span
          v-if="!test || choice === current"
          :style="{ left: field[2] + '%', top: field[3] + '%' }"
        ></span>
      </button>
      <div class="pp-stack">
        <strong v-if="test">哪一栏记录{{ field[1] }}？</strong>
        <div class="fields">
          <button
            v-for="([name, label], i) in fields"
            :key="name"
            :aria-pressed="(test ? choice : current) === i"
            @click="test ? (choice = i) : set(i)"
          >
            {{ test ? name : label }}
          </button>
        </div>
      </div>
    </div>
    <div v-if="!test || choice === current" class="pp-split result" role="status">
      <div class="lens">
        <img
          loading="lazy"
          :src="src"
          data-no-zoom
          :alt="field[0]"
          :style="{ width: zoom * 100 + '%', transform: 'translate(-' + field[2] + '%,-' + field[3] + '%)' }"
        />
      </div>
      <div class="pp-note">
        <strong>{{ test ? '答对了 · ' : '' }}{{ field[0] }}</strong>
        <div>{{ field[4] }}</div>
        <button v-if="test" @click="set((current + 1) % fields.length)">下一题</button>
      </div>
    </div>
    <div v-else-if="choice >= 0" role="status" class="pp-note">
      选中的是{{ fields[choice][1] }}，再找一找{{ field[1] }}。
    </div>
  </section>
</template>
<style scoped>
.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
}
.sheet,
.lens {
  position: relative;
  display: block;
  width: 100%;
  max-width: 360px;
  overflow: hidden;
  border-radius: 8px;
  margin: auto;
}
.sheet {
  cursor: zoom-in;
  aspect-ratio: 1;
}
.sheet img,
.lens img {
  width: 100%;
  margin: 0;
  max-width: none;
}
.sheet span {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 34%;
  height: 3.3%;
  border: 2px solid #a84811;
  box-shadow: 0 0 0 1px white;
  pointer-events: none;
  transition: all 0.3s;
}
.result {
  margin-top: 12px;
}
.lens {
  aspect-ratio: 4;
}
.lens img {
  position: absolute;
  left: 50%;
  top: 50%;
  transition:
    transform 0.35s,
    width 0.35s;
}
@media (prefers-reduced-motion: reduce) {
  .sheet span,
  .lens img {
    transition: none;
  }
}
</style>
