<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import {
  useReadingPreferences,
  type FontSizeOption,
  type LayoutOption,
  type PaperOption,
  type PhotoModeOption,
} from '../composables/useReadingPreferences'

const route = useRoute()
const {
  fontSize,
  layoutMode,
  photoMode,
  focusMode,
  activeThemeId,
  isCustomized,
  hydrate,
  selectPaper,
  selectSize,
  selectLayout,
  selectPhotoMode,
  toggleFocus,
  resetDefaults,
} = useReadingPreferences()

const panelOpen = ref(false)
const progress = ref(0)
const hasScrollableHeight = ref(false)
const isDesktop = ref(false)
const rootEl = ref<HTMLElement | null>(null)

let rafId = 0
let routeTimer: ReturnType<typeof setTimeout> | null = null
let desktopMedia: MediaQueryList | null = null

const desktopFocusActive = computed(() => focusMode.value && isDesktop.value)

const paperOptions: Array<{
  id: PaperOption
  label: string
  hint: string
  swatch: string
  ring: string
}> = [
  { id: 'ivory', label: '暖白', hint: '柔和暖纸', swatch: '#faf8f4', ring: '#cfc8bc' },
  { id: 'parchment', label: '羊皮纸', hint: '暖黄纸色', swatch: '#f4ecdc', ring: '#c7b89c' },
  { id: 'sage', label: '豆沙绿', hint: '低饱和绿', swatch: '#edf3ed', ring: '#aec4b0' },
  { id: 'dark', label: '暗夜', hint: '暖炭暗色', swatch: '#1c1b19', ring: '#524d45' },
]

const sizeOptions: Array<{ id: FontSizeOption; label: string; px: string }> = [
  { id: 'compact', label: '紧凑', px: '15px' },
  { id: 'normal', label: '标准', px: '16px' },
  { id: 'large', label: '大字', px: '17.5px' },
]

const layoutOptions: Array<{ id: LayoutOption; label: string; hint: string }> = [
  { id: 'standard', label: '标准', hint: '37 字宽' },
  { id: 'relaxed', label: '舒展', hint: '34 字 · 宽行距' },
]

const photoOptions: Array<{ id: PhotoModeOption; label: string; hint: string }> = [
  { id: 'auto', label: '自动柔光', hint: '仅柔白底棚拍' },
  { id: 'original', label: '原色优先', hint: '鉴真比色关闭滤镜' },
]

const progressPercent = computed(() => Math.round(progress.value * 100))

function syncDesktopMedia() {
  isDesktop.value = Boolean(desktopMedia?.matches)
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

function onSelectSize(option: FontSizeOption) {
  selectSize(option)
  scheduleProgressUpdate()
}

function onSelectLayout(option: LayoutOption) {
  selectLayout(option)
  scheduleProgressUpdate()
}

function onToggleFocus() {
  toggleFocus()
  scheduleProgressUpdate()
}

function onResetDefaults() {
  resetDefaults()
  scheduleProgressUpdate()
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
  hydrate()
  desktopMedia = window.matchMedia('(min-width: 960px)')
  syncDesktopMedia()
  desktopMedia.addEventListener('change', syncDesktopMedia)
  updateProgressNow()
  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true })
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true })
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  desktopMedia?.removeEventListener('change', syncDesktopMedia)
  desktopMedia = null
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

  <!-- 右下角阅读设置悬浮控件（手机端收纳至顶栏右侧） -->
  <div ref="rootEl" class="rt-root">
    <Transition name="rt-pop">
      <section
        v-if="panelOpen"
        id="wkb-reading-panel"
        class="rt-panel"
        role="dialog"
        aria-label="阅读设置"
      >
        <header class="rt-header">
          <div class="rt-title-group">
            <span class="rt-title">阅读设置</span>
            <span v-if="hasScrollableHeight" class="rt-percent">已读 {{ progressPercent }}%</span>
          </div>
          <button
            type="button"
            class="rt-close"
            aria-label="关闭阅读设置"
            @click="panelOpen = false"
          >
            ✕
          </button>
        </header>

        <div class="rt-section">
          <div class="rt-label">纸色</div>
          <div class="rt-paper-grid" role="radiogroup" aria-label="纸色选择">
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
          <div class="rt-label">字号</div>
          <div class="rt-size-group" role="radiogroup" aria-label="正文字号选择">
            <button
              v-for="item in sizeOptions"
              :key="item.id"
              type="button"
              class="rt-size-btn"
              :class="{ 'is-active': fontSize === item.id }"
              role="radio"
              :aria-checked="fontSize === item.id"
              @click="onSelectSize(item.id)"
            >
              <span class="rt-size-label">{{ item.label }}</span>
              <span class="rt-size-px">{{ item.px }}</span>
            </button>
          </div>
        </div>

        <div class="rt-section">
          <div class="rt-label">排版节奏</div>
          <div class="rt-pair-group" role="radiogroup" aria-label="排版节奏选择">
            <button
              v-for="item in layoutOptions"
              :key="item.id"
              type="button"
              class="rt-size-btn"
              :class="{ 'is-active': layoutMode === item.id }"
              role="radio"
              :aria-checked="layoutMode === item.id"
              @click="onSelectLayout(item.id)"
            >
              <span class="rt-size-label">{{ item.label }}</span>
              <span class="rt-size-px">{{ item.hint }}</span>
            </button>
          </div>
        </div>

        <div class="rt-section">
          <div class="rt-label">摄影画面</div>
          <div class="rt-pair-group" role="radiogroup" aria-label="摄影画面模式">
            <button
              v-for="item in photoOptions"
              :key="item.id"
              type="button"
              class="rt-size-btn"
              :class="{ 'is-active': photoMode === item.id }"
              role="radio"
              :aria-checked="photoMode === item.id"
              @click="selectPhotoMode(item.id)"
            >
              <span class="rt-size-label">{{ item.label }}</span>
              <span class="rt-size-px">{{ item.hint }}</span>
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
            @click="onToggleFocus"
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
            @click="onResetDefaults"
          >
            恢复默认
          </button>
        </footer>
      </section>
    </Transition>

    <button
      type="button"
      class="rt-trigger"
      :class="{ 'is-open': panelOpen, 'is-focus': desktopFocusActive }"
      :aria-expanded="panelOpen"
      aria-controls="wkb-reading-panel"
      aria-label="打开阅读设置"
      @click="panelOpen = !panelOpen"
    >
      <span class="rt-trigger-dot" aria-hidden="true" />
      <span class="rt-trigger-aa" aria-hidden="true">Aa</span>
      <span class="rt-trigger-text">{{ desktopFocusActive ? '专注中' : '阅读' }}</span>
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
  opacity: 0.72;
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
  background-color: var(--vp-c-bg);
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
  width: min(312px, calc(100vw - 24px));
  max-height: calc(100dvh - 88px);
  overflow-y: auto;
  overscroll-behavior: contain;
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
  margin-bottom: 11px;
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
  width: 30px;
  height: 30px;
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
  margin-bottom: 11px;
}

.rt-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-bottom: 6px;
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

.rt-pair-group {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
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

/* 桌面端 ≥960px 才有侧栏与右侧大纲可隐藏，平板与手机统一隐藏此开关 */
@media (max-width: 959px) {
  .rt-focus-row {
    display: none;
  }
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
  padding: 4px 7px;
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
