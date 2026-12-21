<script setup lang="ts">
import { ref } from 'vue'
import Photo from './Photo.vue'
import SyncDial from './SyncDial.vue'
import { useChronograph } from '../functions/useChronograph'
import './reader.css'

const pulled = ref(false)
const old = useChronograph()
const modern = useChronograph()
function toggle() {
  if (!old.running.value) old.play()
  else pulled.value = !pulled.value
  modern.play()
}
function restart() {
  old.reset()
  modern.reset()
  pulled.value = false
}
</script>
<template>
  <section class="pp-lab pp-stack" aria-label="两代机芯停秒对照">
    <div class="pp-pair">
      <SyncDial
        id="甲 · 5711/1A-010"
        mode="seconds"
        :time="old.elapsed.value"
        :running="old.running.value"
        :offset="0"
      >
        {{ old.running.value ? '秒针走动' : '等候启动' }}
      </SyncDial>
      <SyncDial
        id="乙 · 5711/1A-010"
        mode="seconds"
        :time="modern.elapsed.value"
        :running="modern.running.value"
        :offset="0"
      >
        {{ pulled ? '秒针停住' : old.running.value ? '秒针走动' : '等候启动' }}
      </SyncDial>
    </div>
    <div class="pp-row">
      <button @click="toggle">
        {{ !old.running.value ? '同时启动' : pulled ? '推回表冠' : '拉冠调时' }}
      </button>
      <button @click="restart">复位</button>
    </div>
    <div class="pp-note" role="status">
      {{
        pulled
          ? '甲表装的是 324 S C，秒针继续走。乙表装的是 26-330 S C，拉冠就停秒。推回表冠，看乙表从哪里起走。'
          : '两只表的完整型号相同。启动后，拉出表冠到调时档，盯住两根橙色秒针。'
      }}
    </div>
    <details>
      <summary>换到实物背透 · 5811 的表现会和哪一只相同？</summary>
      <div class="pp-pair">
        <Photo
          src="/images/brands/patek-philippe/study/5711-back.jpg"
          label="5711 的 324 S C 背透"
          :focus="[42.5, 50, 2.15]"
        />
        <Photo
          src="/images/brands/patek-philippe/nautilus-core/patek-5811-1g-001-caseback.jpg"
          label="5811 的 26-330 S C 背透"
          :focus="[50, 50, 1.14]"
        />
        <small>5711 · 324 S C 背透</small>
        <small>5811 · 26-330 S C 背透</small>
      </div>
      <p>两张图都能看到中央大自动陀。右图 5811 用的是 26-330 S C，和上面的乙表一样，拉到调时档会停秒。</p>
    </details>
  </section>
</template>
<style scoped>
.pp-pair {
  text-align: center;
  gap: 6px;
}
.pp-pair .pp-photo {
  max-width: 270px;
  margin: auto;
}
</style>
