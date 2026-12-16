<script setup lang="ts">
import { nextTick, ref } from 'vue'
const enlarged = ref(false)
const viewport = ref<HTMLElement>()
async function toggle() {
  enlarged.value = !enlarged.value
  await nextTick()
  const el = viewport.value
  if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
}
</script>

<template>
  <div class="diagram">
    <div class="diagram-tools">
      <span>{{ enlarged ? '左右滑动查看细节' : '机械原理图' }}</span>
      <button :aria-pressed="enlarged" @click="toggle">{{ enlarged ? '看全图' : '放大图解' }}</button>
    </div>
    <div ref="viewport" class="diagram-window" :class="{ enlarged }" tabindex="0" aria-label="原理图">
      <slot />
    </div>
  </div>
</template>
