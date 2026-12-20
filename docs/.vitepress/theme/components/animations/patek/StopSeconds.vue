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
      <SyncDial
        id="324 S C"
        mode="seconds"
        :time="old.elapsed.value"
        :running="old.running.value"
        :offset="0"
      >
        {{ old.running.value ? '秒针走动' : '中期 5711' }}
      </SyncDial>
      <SyncDial
        id="26-330 S C"
        mode="seconds"
        :time="modern.elapsed.value"
        :running="modern.running.value"
        :offset="0"
      >
        {{ pulled ? '秒针停住' : old.running.value ? '秒针走动' : '5811' }}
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
          ? '左边仍在走，右边停在拉冠的那一秒。推回表冠，看右边从哪里起走。'
          : '同样是金色中央大自动陀。拉出表冠到调时档，盯住两根橙色秒针。'
      }}
    </div>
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
