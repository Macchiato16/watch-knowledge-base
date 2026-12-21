<script setup lang="ts">
import { computed, ref } from 'vue'
import { dials } from './dials'
import Photo from './Photo.vue'
import './reader.css'

const props = defineProps<{ part: 'strap' | 'dial' }>()
const detail = ref(true)
const grey = '/images/brands/patek-philippe/nautilus-comp/patek-5726-1a-001-grey-bracelet.jpg'
const leather = '/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png'
const pair = computed(() =>
  props.part === 'strap'
    ? [
        { src: leather, code: ['5726', '', 'A-001'], focus: [50, 71, 2.4], caption: '黑色鳄鱼皮带' },
        { src: grey, code: ['5726', '/1', 'A-001'], focus: [50, 76, 2.35], caption: '精钢链带' },
      ]
    : [
        { src: grey, code: ['5726/1A', '-001', ''], focus: [50, 50, 1.48], caption: '灰盘' },
        { src: dials['5726'].src, code: ['5726/1A', '-014', ''], focus: [50, 56, 2.46], caption: '蓝黑渐变盘' },
      ],
)
</script>
<template>
  <section
    class="pp-lab pp-stack pair"
    :aria-label="part === 'strap' ? '灰盘 5726 对照表带' : '钢链 5726 对照盘色'"
  >
    <div class="pp-pair">
      <div v-for="row in pair" :key="row.src">
        <div class="code">
          {{ row.code[0] }}<b>{{ row.code[1] }}</b
          >{{ row.code[2] }}
        </div>
        <Photo :src="row.src" :focus="detail ? row.focus : undefined" :label="row.code.join('') + row.caption" />
        <div>{{ row.caption }}</div>
      </div>
    </div>
    <button @click="detail = !detail">
      {{ detail ? '对照原图' : part === 'strap' ? '放大看带头' : '放大看盘色' }}
    </button>
  </section>
</template>
<style scoped>
.pair {
  max-width: 37em;
}
.pp-pair {
  text-align: center;
}
.code {
  font: 500 0.94em/2 var(--vp-font-family-mono);
}
.code b {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 3px;
}
</style>
