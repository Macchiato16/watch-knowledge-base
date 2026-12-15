<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'

type LightPaper = 'ivory' | 'parchment' | 'sage'
type PaperOption = LightPaper | 'dark'
type FontSizeOption = 'compact' | 'normal' | 'large'

const STORAGE_PAPER = 'wkb-reading-paper'
const STORAGE_SIZE = 'wkb-reading-size'
const STORAGE_FOCUS = 'wkb-reading-focus'

const { isDark } = useData()
const route = useRoute()

const panelOpen = ref(false)
const paper = ref<LightPaper>('ivory')
const fontSize = ref<FontSizeOption>('normal')
const focusMode = ref(false)
const progress = ref(0)
const hasScrollableHeight = ref(false)
const rootEl = ref<HTMLElement | null>(null)

let rafId = 0
let routeTimer: ReturnType<typeof setTimeout> | null = null

const paperOptions: Array<{
  id: PaperOption
  label: string
  hint: string
  swatch: string
  ring: string
}> = [
  { id: 'ivory', label: '暖白', hint: '柔和暖纸', swatch: '#faf8f4', ring: '#cfc8bc' },
  { id: 'parchment', label: '羊皮纸', hint: '暖黄防眩', swatch: '#f4ecdc', ring: '#c7b89c' },
  { id: 'sage', label: '豆沙绿', hint: '经典护眼', swatch: '#edf3ed', ring: '#aec4b0' },
  { id: 'dark', label: '暗夜', hint: '低蓝暖炭', swatch: '#1c1b19', ring: '#524d45' }
]

const sizeOptions: Array<{ id: FontSizeOption; label: string; px: string }> = [
  { id: 'compact', label: '紧凑', px: '15px' },
  { id: 'normal', label: '标准', px: '16px' },
  { id: 'large', label: '大字', px: '17.5px' }
]

const activeThemeId = computed<PaperOption>(() => (isDark.value ? 'dark' : paper.value))

const activeSwatch = computed(() => {
  return paperOptions.find((item) => item.id === activeThemeId.value)?.swatch ?? '#faf8f4'
})

const progressPercent = computed(() => Math.round(progress.value * 100))

const isCustomized = computed(() => {
  return paper.value !== 'ivory' || isDark.value || fontSize.value !== 'normal' || focusMode.value
})

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // 忽略无痕/受限存储环境错误
  }
}

function applyPaperAttr(value: LightPaper) {
  if (typeof document === 'undefined') return
  if (value === 'ivory') {
    delete document.documentElement.dataset.readingPaper
  } else {
    document.documentElement.dataset.readingPaper = value
  }
}

function applySizeAttr(value: FontSizeOption) {
  if (typeof document === 'undefined') return
  if (value === 'normal') {
    delete document.documentElement.dataset.readingSize
  } else {
    document.documentElement.dataset.readingSize = value
  }
}

function applyFocusAttr(enabled: boolean) {
  if (typeof document === 'undefined') return
  if (enabled) {
    document.documentElement.dataset.readingFocus = 'true'
  } else {
    delete document.documentElement.dataset.readingFocus
  }
}

function selectPaper(option: PaperOption) {
  if (option === 'dark') {
    isDark.value = true
    return
  }
  paper.value = option
  applyPaperAttr(option)
  safeSet(STORAGE_PAPER, option)
  if (isDark.value) {
    isDark.value = false
  }
}

function selectSize(option: FontSizeOption) {
  fontSize.value = option
  applySizeAttr(option)
  safeSet(STORAGE_SIZE, option)
}

function toggleFocus() {
  focusMode.value = !focusMode.value
  applyFocusAttr(focusMode.value)
  safeSet(STORAGE_FOCUS, focusMode.value ? 'true' : 'false')
  scheduleProgressUpdate()
}

function resetDefaults() {
  paper.value = 'ivory'
  fontSize.value = 'normal'
  focusMode.value = false
  applyPaperAttr('ivory')
  applySizeAttr('normal')
  applyFocusAttr(false)
  safeSet(STORAGE_PAPER, 'ivory')
  safeSet(STORAGE_SIZE, 'normal')
  safeSet(STORAGE_FOCUS, 'false')
  if (isDark.value) {
    isDark.value = false
  }
  scheduleProgressUpdate()
}

function updateProgressNow() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const docEl = document.documentElement
  const scrollHeight = docEl.scrollHeight - window.innerHeight
  if (scrollHeight <= 120) {
    hasScrollableHeight.value = false
    progress.value = 0
    return
  }
  hasScrollableHeight.value = true
  const raw = window.scrollY / scrollHeight
  progress.value = Math.max(0, Math.min(1, raw))
}

function scheduleProgressUpdate() {
  if (typeof window === 'undefined') return
  if (rafId) return
  rafId = window.requestAnimationFrame(() => {
    rafId = 0
    updateProgressNow()
  })
}

function onDocumentClick(event: MouseEvent) {
  if (!panelOpen.value) return
  const target = event.target as Node | null
  if (rootEl.value && target && !rootEl.value.contains(target)) {
    panelOpen.value = false
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (panelOpen.value && event.key === 'Escape') {
    panelOpen.value = false
  }
}

watch(
  () => route.path,
  () => {
    panelOpen.value = false
    nextTick(() => {
      scheduleProgressUpdate()
      if (routeTimer) clearTimeout(routeTimer)
      routeTimer = setTimeout(() => {
        updateProgressNow()
      }, 220)
    })
  }
)

onMounted(() => {
  const savedPaper = safeGet(STORAGE_PAPER)
  if (savedPaper === 'ivory' || savedPaper === 'parchment' || savedPaper === 'sage') {
    paper.value = savedPaper
    applyPaperAttr(savedPaper)
  }

  const savedSize = safeGet(STORAGE_SIZE)
  if (savedSize === 'compact' || savedSize === 'normal' || savedSize === 'large') {
    fontSize.value = savedSize
    applySizeAttr(savedSize)
  }

  const savedFocus = safeGet(STORAGE_FOCUS)
  if (savedFocus === 'true') {
    focusMode.value = true
    applyFocusAttr(true)
  }

  updateProgressNow()
  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true })
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true })
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', scheduleProgressUpdate)
    window.removeEventListener('resize', scheduleProgressUpdate)
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
  }
  if (routeTimer) {
    clearTimeout(routeTimer)
    routeTimer = null
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', onDocumentClick)
    document.removeEventListener('keydown', onKeyDown)
  }
})
</script>

<template>
  <!-- 顶部极细阅读进度条 -->
  <div
    class="rt-progress"
    :class="{ 'is-visible': hasScrollableHeight && progress > 0.005 }"
    aria-hidden="true"
  >
    <div class="rt-progress-bar" :style="{ transform: `scaleX(${progress})` }" />
  </div>

  <!-- 右下角护眼阅读偏好悬浮控件 -->
  <div ref="rootEl" class="rt-root">
    <Transition name="rt-pop">
      <section
        v-if="panelOpen"
        id="wkb-reading-panel"
        class="rt-panel"
        role="dialog"
        aria-label="阅读护眼设置"
      >
        <header class="rt-header">
          <div class="rt-title-group">
            <span class="rt-title">护眼阅读设置</span>
            <span v-if="hasScrollableHeight" class="rt-percent">已读 {{ progressPercent }}%</span>
          </div>
          <button
            type="button"
            class="rt-close"
            aria-label="关闭护眼设置"
            @click="panelOpen = false"
          >
            ✕
          </button>
        </header>

        <div class="rt-section">
          <div class="rt-label">护眼色温</div>
          <div class="rt-paper-grid" role="radiogroup" aria-label="护眼色温选择">
            <button
              v-for="item in paperOptions"
              :key="item.id"
              type="button"
              class="rt-paper-btn"
              :class="{ 'is-active': activeThemeId === item.id }"
              role="radio"
              :aria-checked="activeThemeId === item.id"
              @click="selectPaper(item.id)"
            >
              <span
                class="rt-swatch"
                :style="{ backgroundColor: item.swatch, borderColor: item.ring }"
              />
              <span class="rt-paper-name">{{ item.label }}</span>
              <span class="rt-paper-hint">{{ item.hint }}</span>
            </button>
          </div>
        </div>

        <div class="rt-section">
          <div class="rt-label">正文字号</div>
          <div class="rt-size-group" role="radiogroup" aria-label="正文字号选择">
            <button
              v-for="item in sizeOptions"
              :key="item.id"
              type="button"
              class="rt-size-btn"
              :class="{ 'is-active': fontSize === item.id }"
              role="radio"
              :aria-checked="fontSize === item.id"
              @click="selectSize(item.id)"
            >
              <span class="rt-size-label">{{ item.label }}</span>
              <span class="rt-size-px">{{ item.px }}</span>
            </button>
          </div>
        </div>

        <div class="rt-section rt-focus-row">
          <div class="rt-focus-info">
            <div class="rt-label rt-label-inline">专注模式</div>
            <div class="rt-subtext">隐藏侧栏目录，居中静心阅读</div>
          </div>
          <button
            type="button"
            class="rt-switch"
            :class="{ 'is-on': focusMode }"
            role="switch"
            :aria-checked="focusMode"
            aria-label="切换专注阅读模式"
            @click="toggleFocus"
          >
            <span class="rt-switch-thumb" />
          </button>
        </div>

        <footer class="rt-footer">
          <span class="rt-tip">设置自动保存于本机</span>
          <button
            type="button"
            class="rt-reset"
            :disabled="!isCustomized"
            @click="resetDefaults"
          >
            恢复默认
          </button>
        </footer>
      </section>
    </Transition>

    <button
      type="button"
      class="rt-trigger"
      :class="{ 'is-open': panelOpen, 'is-focus': focusMode }"
      :aria-expanded="panelOpen"
      aria-controls="wkb-reading-panel"
      aria-label="打开阅读护眼设置"
      @click="panelOpen = !panelOpen"
    >
      <span class="rt-trigger-dot" :style="{ backgroundColor: activeSwatch }" aria-hidden="true" />
      <span class="rt-trigger-aa" aria-hidden="true">Aa</span>
      <span class="rt-trigger-text">{{ focusMode ? '专注中' : '护眼' }}</span>
    </button>
  </div>
</template>

<style scoped>
.rt-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  z-index: 35;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.rt-progress.is-visible {
  opacity: 1;
}

.rt-progress-bar {
  width: 100%;
  height: 100%;
  background: var(--vp-c-brand-1);
  opacity: 0.78;
  transform-origin: left center;
  will-change: transform;
}

.rt-root {
  position: fixed;
  right: max(18px, env(safe-area-inset-right));
  bottom: max(18px, env(safe-area-inset-bottom));
  z-index: 28;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.rt-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 13px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  box-shadow: 0 4px 16px rgba(15, 18, 24, 0.1);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease,
    transform 0.15s ease;
}

.rt-trigger:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 6px 20px rgba(15, 18, 24, 0.14);
}

.rt-trigger.is-open,
.rt-trigger.is-focus {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}

.rt-trigger.is-focus .rt-trigger-text {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.rt-trigger-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-border);
  flex-shrink: 0;
}

.rt-trigger-aa {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 700;
  font-size: 13.5px;
  letter-spacing: -0.02em;
  color: var(--vp-c-brand-1);
}

.rt-panel {
  width: min(304px, calc(100vw - 28px));
  padding: 14px 15px 12px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: 0 12px 32px rgba(15, 18, 24, 0.16);
}

.rt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.rt-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rt-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.rt-percent {
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  padding: 2px 7px;
  border-radius: 999px;
}

.rt-close {
  width: 26px;
  height: 26px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.rt-close:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.rt-section {
  margin-bottom: 13px;
}

.rt-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-bottom: 7px;
}

.rt-label-inline {
  margin-bottom: 2px;
  font-size: 13px;
  color: var(--vp-c-text-1);
}

.rt-paper-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.rt-paper-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px 7px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.rt-paper-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.rt-paper-btn.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.rt-swatch {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid transparent;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
}

.rt-paper-name {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
}

.rt-paper-hint {
  font-size: 10px;
  color: var(--vp-c-text-2);
  line-height: 1.1;
}

.rt-size-group {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.rt-size-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 7px 6px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.rt-size-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.rt-size-btn.is-active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.rt-size-label {
  font-size: 12.5px;
  font-weight: 600;
}

.rt-size-px {
  font-size: 10.5px;
  color: var(--vp-c-text-2);
}

.rt-focus-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 10px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}

.rt-focus-info {
  min-width: 0;
}

.rt-subtext {
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  line-height: 1.35;
}

.rt-switch {
  position: relative;
  width: 40px;
  height: 22px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background: var(--vp-c-divider);
  padding: 0;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.rt-switch.is-on {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.rt-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24);
  transition: transform 0.2s ease;
}

.rt-switch.is-on .rt-switch-thumb {
  transform: translateX(18px);
}

.rt-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider);
}

.rt-tip {
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.rt-reset {
  border: none;
  background: transparent;
  padding: 3px 6px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

.rt-reset:hover:not(:disabled) {
  background: var(--vp-c-brand-soft);
}

.rt-reset:disabled {
  color: var(--vp-c-text-3);
  opacity: 0.55;
  cursor: default;
}

.rt-pop-enter-active,
.rt-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.rt-pop-enter-from,
.rt-pop-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}

@media (max-width: 640px) {
  .rt-root {
    right: max(12px, env(safe-area-inset-right));
    bottom: max(14px, env(safe-area-inset-bottom));
  }

  .rt-trigger {
    padding: 7px 11px;
    font-size: 12.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rt-progress,
  .rt-trigger,
  .rt-switch,
  .rt-switch-thumb,
  .rt-pop-enter-active,
  .rt-pop-leave-active {
    transition: none !important;
  }
}
</style>
