<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import StudyReading from './components/StudyReading.vue'
import './study.css'
import DefaultTheme from 'vitepress/theme-without-fonts'
import ImageViewer from './components/ImageViewer.vue'
import ReadingToolbar from './components/ReadingToolbar.vue'
import { applyPhotoKindsInDom, applyPhotoKindsToSubtree } from './composables/usePhotoKind'

const { page } = useData()
const route = useRoute()
const { Layout } = DefaultTheme

let photoObserver: MutationObserver | null = null
let photoFrame = 0
let pendingFullScan = false
const pendingNodes = new Set<Node>()

function flushPhotoQueue() {
  photoFrame = 0
  if (pendingFullScan) {
    pendingFullScan = false
    pendingNodes.clear()
    applyPhotoKindsInDom()
    return
  }
  const nodes = Array.from(pendingNodes)
  pendingNodes.clear()
  for (const node of nodes) {
    if (node.isConnected) applyPhotoKindsToSubtree(node)
  }
}

function scheduleFullScan() {
  if (typeof window === 'undefined') return
  pendingFullScan = true
  if (!photoFrame) photoFrame = window.requestAnimationFrame(flushPhotoQueue)
}

function handleMutations(records: MutationRecord[]) {
  let queued = false
  for (const rec of records) {
    if (rec.type === 'attributes' && rec.target instanceof HTMLImageElement) {
      pendingNodes.add(rec.target)
      queued = true
    } else if (rec.type === 'childList' && rec.addedNodes.length) {
      for (const added of rec.addedNodes) {
        if (added instanceof Element && !added.closest('.iv-overlay')) {
          pendingNodes.add(added)
          queued = true
        }
      }
    }
  }
  if (queued && !photoFrame) {
    photoFrame = window.requestAnimationFrame(flushPhotoQueue)
  }
}

watch(
  () => route.path,
  () => {
    nextTick(scheduleFullScan)
  }
)

onMounted(() => {
  applyPhotoKindsInDom()
  const host = document.querySelector('.VPContent') || document.body
  if (typeof MutationObserver !== 'undefined' && host) {
    photoObserver = new MutationObserver(handleMutations)
    photoObserver.observe(host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    })
  }
  nextTick(() => document.dispatchEvent(new Event('wkb:ready')))
})

onBeforeUnmount(() => {
  photoObserver?.disconnect()
  photoObserver = null
  pendingNodes.clear()
  if (photoFrame) {
    window.cancelAnimationFrame(photoFrame)
    photoFrame = 0
  }
})
</script>

<template>
  <Layout class="study-layout">
    <template #layout-bottom>
      <StudyReading v-if="!page.isNotFound" :key="page.relativePath" :path="page.relativePath" />
      <ImageViewer />
      <ReadingToolbar />
    </template>
  </Layout>
</template>
