<script setup lang="ts">
import { ref } from 'vue'
import Photo from './Photo.vue'
import './reader.css'
const square = ref(false)
</script>
<template>
  <section class="pp-lab">
    <div class="pp-nav">
      <button :aria-pressed="!square" @click="square = false">5711/1P · 圆钻</button>
      <button :aria-pressed="square" @click="square = true">5822P · 长方钻</button>
    </div>
    <div class="pp-split">
      <Photo
        :src="
          square
            ? '/images/brands/patek-philippe/study/5822_3.jpg'
            : '/images/brands/patek-philippe/materials/patek-platinum-6-oclock-diamond.jpg'
        "
        :label="square ? '5822P 表壳与铰接表耳' : '5711/1P 表壳边缘圆钻'"
      />
      <div>
        <svg viewBox="0 0 280 132" role="img" aria-label="从六点方向观察钻石形状的示意图">
          <path d="M14 26Q140 7 266 26V69Q140 81 14 69Z" fill="var(--vp-c-bg-alt)" stroke="currentColor" />
          <path d="M36 72V117H244V72M50 88H230M50 104H230" stroke="var(--vp-c-divider)" fill="none" />
          <g fill="var(--vp-c-brand-soft)" stroke="var(--vp-c-brand-1)" stroke-width="2">
            <g v-if="square">
              <rect x="111" y="34" width="58" height="23" />
              <path d="M111 34L120 40H160L169 34M111 57L120 51H160L169 57M120 40V51M160 40V51" />
            </g>
            <g v-else>
              <circle cx="140" cy="46" r="16" />
              <path d="M124 46L140 30L156 46L140 62Z" />
            </g>
          </g>
        </svg>
        <small>6 点方向 · 切工示意，比例已放大</small>
        {{
          square
            ? '从表壳下缘找长方形钻石。实物图展示表耳位置，正面照看不清钻石时应补拍下缘。'
            : '从侧下方看两只表耳之间，找金属边缘上的小圆钻。'
        }}
      </div>
    </div>
  </section>
</template>
