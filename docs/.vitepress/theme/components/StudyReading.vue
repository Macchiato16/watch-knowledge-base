<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface SavedV2 {
  version: 2
  sectionId: string
  blockOffset: number
  offset: number
  fallbackIndex: number
}

interface AnchorPoint {
  el: HTMLElement
  ratio: number
}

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
let article: HTMLElement | null = null
let layout: HTMLElement | null = null
let blocks: HTMLElement[] = []
let ready = false
let pinnedAnchor: AnchorPoint | null = null

function refreshBlocks() {
  if (!article?.isConnected) return
  blocks = Array.from(article.querySelectorAll<HTMLElement>(':scope > :not(hr)'))
}

function findCurrentBlock(): { index: number; block: HTMLElement; ratio: number } | null {
  refreshBlocks()
  if (!blocks.length) return null
  const line = readingLine()
  let index = blocks.length - 1
  while (index >= 0) {
    const el = blocks[index]
    if (el.offsetHeight && el.getBoundingClientRect().top <= line) break
    index--
  }
  if (index < 0) return null
  const block = blocks[index]
  const ratio = Math.max(0, Math.min(1, (line - block.getBoundingClientRect().top) / Math.max(1, block.offsetHeight)))
  return { index, block, ratio }
}

function save() {
  if (!ready || !article?.isConnected) return
  try {
    if (scrollY < 100) {
      localStorage.removeItem(key)
      return
    }
    const found = findCurrentBlock()
    if (!found) return
    let sectionId = ''
    let sectionIndex = 0
    for (let i = found.index; i >= 0; i--) {
      const el = blocks[i]
      if (/^H[23]$/.test(el.tagName) && el.id) {
        sectionId = el.id
        sectionIndex = i
        break
      }
    }
    const payload: SavedV2 = {
      version: 2,
      sectionId,
      blockOffset: found.index - sectionIndex,
      offset: found.ratio,
      fallbackIndex: found.index,
    }
    localStorage.setItem(key, JSON.stringify(payload))
  } catch {
    /* Storage may be unavailable in a private webview. */
  }
}

function resolveSavedTarget(raw: unknown): { target: HTMLElement; offset: number } | null {
  if (!raw || typeof raw !== 'object') return null
  refreshBlocks()
  const data = raw as Partial<SavedV2 & { index: number }>
  const offset = typeof data.offset === 'number' && Number.isFinite(data.offset) ? data.offset : 0

  if (data.version === 2) {
    if (data.sectionId) {
      const headingIndex = blocks.findIndex((el) => el.id === data.sectionId)
      if (headingIndex >= 0) {
        // Clamp blockOffset within the same heading section so deleted paragraphs never jump into the next section.
        let sectionEnd = headingIndex
        for (let i = headingIndex + 1; i < blocks.length; i++) {
          if (/^H[23]$/.test(blocks[i].tagName)) break
          sectionEnd = i
        }
        const desired = Math.min(sectionEnd, headingIndex + Math.max(0, data.blockOffset ?? 0))
        const candidate = blocks[desired] ?? blocks[headingIndex]
        if (candidate?.offsetHeight) return { target: candidate, offset }
      }
    }
    const fallback = typeof data.fallbackIndex === 'number' ? blocks[data.fallbackIndex] : undefined
    if (fallback?.offsetHeight) return { target: fallback, offset }
    return null
  }

  // Backward compatibility with V1 { index, offset } records.
  const legacy = typeof data.index === 'number' ? blocks[data.index] : undefined
  return legacy?.offsetHeight ? { target: legacy, offset } : null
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
    const resolved = resolveSavedTarget(saved)
    if (!resolved) return
    const { target, offset } = resolved
    const place = () => {
      if (!target.isConnected) return
      last = window.scrollY + target.getBoundingClientRect().top + offset * target.offsetHeight - readingLine()
      window.scrollTo(0, Math.max(0, last))
    }
    place()
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(place)
      observer.observe(article!)
    }
    restored.value = true
    notice = window.setTimeout(() => {
      stopCorrection()
      restored.value = false
    }, 4200)
  } catch {
    /* Ignore stale or inaccessible local data. */
  }
}

function onBeforeLayoutChange() {
  // Cancel any in-flight restore ResizeObserver before capturing a fresh reading anchor.
  stopCorrection()
  if (scrollY < 40) {
    pinnedAnchor = null
    return
  }
  // Coalesce rapid setting clicks: preserve the first captured reading anchor until settled.
  if (pinnedAnchor?.el.isConnected) return
  const found = findCurrentBlock()
  pinnedAnchor = found ? { el: found.block, ratio: found.ratio } : null
}

function onAfterLayoutChange() {
  if (!pinnedAnchor?.el.isConnected) {
    pinnedAnchor = null
    return
  }
  const { el, ratio } = pinnedAnchor
  pinnedAnchor = null
  const nextY = window.scrollY + el.getBoundingClientRect().top + ratio * el.offsetHeight - readingLine()
  window.scrollTo(0, Math.max(0, nextY))
  last = Math.max(0, nextY)
  save()
}

function onVisibilityChange() {
  if (typeof document === 'undefined') return
  if (document.hidden) {
    document.documentElement.dataset.pageHidden = 'true'
  } else {
    delete document.documentElement.dataset.pageHidden
  }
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
  refreshBlocks()
  frame = requestAnimationFrame(restore)
  window.addEventListener('scroll', scroll, { passive: true })
  window.addEventListener('pagehide', save)
  window.addEventListener('wkb:before-layout-change', onBeforeLayoutChange)
  window.addEventListener('wkb:after-layout-change', onAfterLayoutChange)
  document.addEventListener('visibilitychange', onVisibilityChange)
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
  delete document.documentElement.dataset.pageHidden
  window.removeEventListener('scroll', scroll)
  window.removeEventListener('pagehide', save)
  window.removeEventListener('wkb:before-layout-change', onBeforeLayoutChange)
  window.removeEventListener('wkb:after-layout-change', onAfterLayoutChange)
  document.removeEventListener('visibilitychange', onVisibilityChange)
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
