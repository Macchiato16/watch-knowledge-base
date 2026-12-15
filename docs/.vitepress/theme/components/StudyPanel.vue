<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{ title: string }>()
const expanded = ref(false)
const dialog = ref<HTMLDialogElement>()
const container = ref<HTMLElement>()

async function expand() {
  if (!dialog.value || !container.value) return
  container.value.style.minHeight = container.value.offsetHeight + 'px'
  expanded.value = true
  await nextTick()
  dialog.value.showModal()
}

function collapse() {
  expanded.value = false
  if (container.value) container.value.style.minHeight = ''
  nextTick(() => container.value?.querySelector<HTMLElement>('.study-expand')?.focus({ preventScroll: true }))
}
</script>

<template>
  <div ref="container">
    <dialog
      ref="dialog"
      class="study-dialog"
      :aria-label="title"
      @close="collapse"
      @cancel="dialog?.querySelector('.iv-overlay') && $event.preventDefault()"
    >
      <div class="study-heading">
        <b>{{ title }}</b>
        <button type="button" @click="dialog?.close()">收起　×</button>
      </div>
    </dialog>
    <Teleport :to="dialog || 'body'" :disabled="!expanded">
      <slot :expanded="expanded" :expand="expand" />
    </Teleport>
  </div>
</template>

<style>
.study-expand { display: none }
html:has(.study-dialog[open]) { overflow: hidden }
.study-dialog {
  margin: auto; padding: 0 28px 24px; border: 1px solid var(--vp-c-divider);
  width: min(95vw, 1600px); max-height: 92vh; max-height: 92dvh;
  background: var(--vp-c-bg); color: var(--vp-c-text-1); border-radius: 16px; overscroll-behavior: contain
}
.study-dialog::backdrop { background: #11182099 }
.study-heading {
  display: flex; align-items: center; justify-content: space-between;
  position: sticky; top: 0; z-index: 4; background: var(--vp-c-bg); padding-block: 14px
}
.study-heading button { background: var(--vp-c-bg-soft); padding: 6px 16px; border-radius: 8px; font-size: 14px }
</style>
