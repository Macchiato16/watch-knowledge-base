<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{
  labels: [string, string]
  frames: [string, string, string]
}>()
const panel = defineModel<number>({ default: 0 })
const container = ref<HTMLElement>()
const narrow = ref(true)
const enlarged = ref(false)
let observer: ResizeObserver | undefined
const frame = computed(() => props.frames[narrow.value ? panel.value : 2])

const viewport = ref<HTMLElement>()
function measure() {
  const width = container.value?.clientWidth
  if (width) narrow.value = width < 620
}
onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure)
    observer.observe(container.value!)
  } else window.addEventListener('resize', measure)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('resize', measure)
})
watch([panel, narrow], () => { enlarged.value = false })
async function toggleZoom() {
  enlarged.value = !enlarged.value
  await nextTick()
  const el = viewport.value
  if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
}
</script>

<template>
  <div ref="container" class="diagram astro-diagram">
    <div v-if="narrow" class="panes" role="group" aria-label="图解视角">
      <button v-for="(label,i) in [...labels, '双图']" :key="i" :aria-pressed="panel===i"
        @click="panel=i">{{ label }}</button>
      <button :aria-pressed="enlarged" @click="toggleZoom">{{ enlarged ? '还原' : '放大' }}</button>
    </div>
    <small v-if="narrow && enlarged">左右滑动查看图中细节</small>
    <div ref="viewport" class="diagram-window" :class="{detail:panel!==2, enlarged:narrow && enlarged}" tabindex="0" aria-label="天文原理图">
      <slot :viewBox="frame" />
    </div>
  </div>
</template>

<style scoped>
.astro-diagram .diagram-window.detail.enlarged :deep(svg) {min-width: 155%}
.panes {
  display: grid;
  grid-template-columns: 1.5fr 1.5fr 1fr 1fr;
  gap: 5px;
  margin-bottom: 7px;
}
.panes button { padding-inline: 2px }
small { display: block; color: var(--lab-muted); margin-bottom: 5px }
</style>
