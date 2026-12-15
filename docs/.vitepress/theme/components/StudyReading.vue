<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ path: string }>()
const key = 'wkb-position:' + props.path
const restored = ref(false)
function readingLine() {
  if (media.matches) return 64
  return window.innerWidth < 1280 ? 128 : 84
}
let media: MediaQueryList
let last = 0
let timer = 0
let notice = 0
let frame = 0
let observer: ResizeObserver | undefined
let article: HTMLElement | null
let layout: HTMLElement | null
let blocks: HTMLElement[] = []
let ready = false

function save() {
  if (!ready || !article?.isConnected) return
  try {
    if (scrollY < 100) {
      localStorage.removeItem(key)
      return
    }
    const line = readingLine()
    let index = blocks.length - 1
    while (index >= 0) {
      const el = blocks[index]
      if (el.offsetHeight && el.getBoundingClientRect().top <= line) break
      index--
    }
    if (index < 0) return
    const block = blocks[index]
    const offset = (line - block.getBoundingClientRect().top) / Math.max(1, block.offsetHeight)
    localStorage.setItem(key, JSON.stringify({ index, offset }))
  } catch { /* Storage may be unavailable in a private webview. */ }
}

function stopCorrection() {
  observer?.disconnect()
  observer = undefined
}

function top() {
  stopCorrection()
  restored.value = false
  window.scrollTo(0, 0)
}

function restore() {
  ready = true
  if (location.hash || scrollY > 0) return
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    const target = saved && blocks[saved.index]
    if (!target?.offsetHeight || !Number.isFinite(saved.offset)) return
    const place = () => {
      last = window.scrollY + target.getBoundingClientRect().top + saved.offset * target.offsetHeight - readingLine()
      window.scrollTo(0, last)
    }
    place()
    // Images and client-only diagrams above the paragraph may still be loading.
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(place)
      observer.observe(article!)
    }
    restored.value = true
    notice = window.setTimeout(() => {
      stopCorrection()
      restored.value = false
    }, 4200)
  } catch { /* Ignore stale or inaccessible local data. */ }
}

function scroll() {
  if (!ready) return
  const y = Math.max(0, window.scrollY)
  if (media.matches && (Math.abs(y - last) >= 12 || y < 50)) {
    const open = layout?.querySelector('.VPLocalNav button.open, .rt-panel, .VPSidebar.open')
    layout?.classList.toggle('reading-down', !open && y > last && y > 55)
    last = y
  }
  clearTimeout(timer)
  timer = window.setTimeout(save, 180)
}

onMounted(() => {
  media = window.matchMedia('(max-width: 767px)')
  layout = document.querySelector('.Layout')
  article = document.querySelector('.vp-doc > div')
  if (!article) return
  blocks = Array.from(article.querySelectorAll<HTMLElement>(':scope > :not(hr)'))
  frame = requestAnimationFrame(restore)
  window.addEventListener('scroll', scroll, { passive: true })
  window.addEventListener('pagehide', save)
  for (const event of ['pointerdown', 'wheel', 'keydown', 'hashchange']) {
    window.addEventListener(event, stopCorrection, { passive: true })
  }
})

onBeforeUnmount(() => {
  save()
  clearTimeout(timer)
  clearTimeout(notice)
  cancelAnimationFrame(frame)
  stopCorrection()
  layout?.classList.remove('reading-down')
  window.removeEventListener('scroll', scroll)
  window.removeEventListener('pagehide', save)
  for (const event of ['pointerdown', 'wheel', 'keydown', 'hashchange']) {
    window.removeEventListener(event, stopCorrection)
  }
})
</script>

<template>
  <div v-if="restored" class="resume-notice" role="status">
    已恢复上次阅读位置 <button @click="top">回到开头 ↑</button>
  </div>
</template>
