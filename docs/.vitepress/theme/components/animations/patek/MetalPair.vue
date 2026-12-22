<script setup lang="ts">
import { computed, ref } from 'vue'
import FocusPhoto from '../../FocusPhoto.vue'
import type { Position } from '../../modelCompare'
import './reader.css'

const models = [
  {
    code: '5711/1A-010',
    metal: '精钢',
    src: '/images/general/materials/patek-nautilus-5711-steel.jpg',
    crop: [50, 45, 1.8],
    cue: 'A 对应精钢，蓝黑横纹盘。',
  },
  {
    code: '5711/1P-001',
    metal: '铂金',
    src: '/images/brands/patek-philippe/nautilus-core/patek-5711-1p-001-40th-platinum.jpg',
    crop: [50, 45, 1.8],
    cue: 'P 对应铂金。这只周年款用钻石时标，再找 6 点位暗钻。',
  },
  {
    code: '5711/1R-001',
    metal: '玫瑰金',
    src: '/images/general/materials/rose-gold/patek-nautilus-5711-1r-rose-gold.jpg',
    crop: [50, 49, 3.1],
    cue: 'R 对应玫瑰金。观察棕色表盘和链带的色调。',
  },
  {
    code: '5711G-001',
    metal: '白金',
    src: '/images/brands/patek-philippe/nautilus-core/patek-5711g-001-strap.jpg',
    crop: [50, 50, 1.05],
    cue: 'G 对应白金。这款采用黑色皮带，留意中间连接的端粒。',
  },
  {
    code: '5711J-001',
    metal: '黄金',
    src: '/images/brands/patek-philippe/nautilus-core/patek-5711j-001-strap.jpg',
    crop: [50, 50, 1.45],
    cue: 'J 对应黄金。看表圈和时标，再与玫瑰金款比较。',
  },
]
const views: [string, Position?][] = [['整体'], ['时标', [99, 44]], ['表圈', [68, 22]], ['表带', [100, 155]]]
const pair = ref([0, 1])
const selected = ref(0)
const target = computed(() => views[selected.value][1])
const hidden = ref(false)
function toggleQuiz() {
  hidden.value = !hidden.value
  if (!hidden.value) return
  const first = Math.floor(Math.random() * models.length)
  const second = (first + 1 + Math.floor(Math.random() * (models.length - 1))) % models.length
  pair.value = [first, second]
  selected.value = 0
}
function select(i: number, event: Event) {
  const value = Number((event.target as HTMLSelectElement).value)
  if (pair.value[1 - i] === value) pair.value.reverse()
  else pair.value[i] = value
}
</script>
<template>
  <section class="pp-lab pp-stack" aria-label="5711 五种材质对照">
    <div class="pp-row">
      <button v-for="([name], i) in views" :key="name" :aria-pressed="selected === i" @click="selected = i">
        {{ name }}
      </button>
    </div>
    <div class="pp-pair">
      <div v-for="(n, i) in pair" :key="i" class="pp-stack">
        <select v-if="!hidden" :aria-label="i ? '右侧材质' : '左侧材质'" :value="n" @change="select(i, $event)">
          <option v-for="(m, k) in models" :key="m.code" :value="k" :selected="k === n">{{ m.metal }}</option>
        </select>
        <strong v-if="!hidden" class="metal-code">{{ models[n].code }}</strong>
        <button class="pp-photo" aria-label="切换放大部位" @click="selected = (selected + 1) % views.length">
          <FocusPhoto
            :frame="models[n]"
            :target="target"
            :alt="hidden ? '5711 题图' : models[n].code"
            :zoom="selected ? 2.2 : 1"
            hide-mark
          />
        </button>
        <small v-if="!hidden">{{ models[n].cue }}</small>
      </div>
    </div>
    <button @click="toggleQuiz">{{ hidden ? '核对编号与材质' : '遮住编号，说出候选' }}</button>
    <div v-if="hidden" class="pp-note">先说可能是哪几种材质，再说还想看哪一处印记。点「核对编号与材质」验证。</div>
  </section>
</template>
<style scoped>
.metal-code {
  font: 600 min(1em, 5.8cqw) var(--vp-font-family-mono);
  white-space: nowrap;
}
</style>
