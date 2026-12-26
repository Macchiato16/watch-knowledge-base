<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { tagPhotoElement, type PhotoKind } from '../composables/usePhotoKind'
import { useReadingPreferences } from '../composables/useReadingPreferences'

const { photoMode } = useReadingPreferences()

const visible = ref(false)
const viewerHost = ref<HTMLElement | string>('body')
const currentSrc = ref('')
const currentAlt = ref('')
const currentKind = ref<PhotoKind>('scene')
const zoomed = ref(false)
const softDim = ref(false)
const naturalWidth = ref(0)
const naturalHeight = ref(0)
const stageWidth = ref(0)

const overlayEl = ref<HTMLElement | null>(null)
const stageEl = ref<HTMLElement | null>(null)
const imgEl = ref<HTMLImageElement | null>(null)
const closeBtnEl = ref<HTMLButtonElement | null>(null)

let previousOverflow = ''
let previousFocus: HTMLElement | null = null
let focalRx = 0.5
let focalRy = 0.5

const isTrueOneToOne = computed(() => {
  if (!naturalWidth.value || !stageWidth.value) return false
  return naturalWidth.value > stageWidth.value
})

const zoomedStyle = computed(() => {
  if (!zoomed.value) return {}
  if (naturalWidth.value > 0) {
    // True 1:1 natural pixels when image exceeds viewport; otherwise gentle 1.6x detail zoom.
    const width = isTrueOneToOne.value
      ? naturalWidth.value
      : Math.round(Math.max(naturalWidth.value, stageWidth.value * 1.45))
    return { width: `${width}px`, height: 'auto' }
  }
  return { width: 'min(1600px, 160vw)', height: 'auto' }
})

const zoomButtonLabel = computed(() => {
  if (zoomed.value) return '适配'
  return isTrueOneToOne.value ? '放大 1:1' : '放大细节'
})

function centerOnFocalPoint() {
  const stage = stageEl.value
  const img = imgEl.value
  if (!stage || !img || !zoomed.value) return
  const stageRect = stage.getBoundingClientRect()
  const imgRect = img.getBoundingClientRect()
  const imgLeftInStage = imgRect.left - stageRect.left + stage.scrollLeft
  const imgTopInStage = imgRect.top - stageRect.top + stage.scrollTop
  const targetLeft = imgLeftInStage + imgRect.width * focalRx - stage.clientWidth / 2
  const targetTop = imgTopInStage + imgRect.height * focalRy - stage.clientHeight / 2
  stage.scrollTo({
    left: Math.max(0, Math.round(targetLeft)),
    top: Math.max(0, Math.round(targetTop)),
    behavior: 'auto',
  })
}

function openViewer(img: HTMLImageElement) {
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  viewerHost.value = img.closest<HTMLDialogElement>('dialog[open]') || 'body'
  currentSrc.value = img.currentSrc || img.src
  currentAlt.value = img.alt || ''
  currentKind.value = tagPhotoElement(img)
  naturalWidth.value = img.naturalWidth || 0
  naturalHeight.value = img.naturalHeight || 0
  focalRx = 0.5
  focalRy = 0.5
  softDim.value = currentKind.value === 'studio' && photoMode.value !== 'original'
  zoomed.value = false
  visible.value = true
  previousOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
  nextTick(() => {
    stageWidth.value = stageEl.value?.clientWidth || window.innerWidth
    closeBtnEl.value?.focus()
  })
}

function closeViewer() {
  visible.value = false
  zoomed.value = false
  document.documentElement.style.overflow = previousOverflow
  nextTick(() => {
    if (previousFocus?.isConnected) previousFocus.focus()
    previousFocus = null
  })
}

function toggleSoftDim() {
  softDim.value = !softDim.value
}

function upgradeOriginalPng() {
  const preview = currentSrc.value
  const original = preview.replace(/(\.png)\.[a-f0-9]{12}\.webp$/i, '$1')
  if (original === preview) return
  const image = new Image()
  image.onload = () => {
    if (visible.value && currentSrc.value === preview) {
      currentSrc.value = original
      if (image.naturalWidth) naturalWidth.value = image.naturalWidth
      if (image.naturalHeight) naturalHeight.value = image.naturalHeight
      if (zoomed.value) nextTick(() => requestAnimationFrame(centerOnFocalPoint))
    }
  }
  image.src = original
}

function toggleZoom(event?: MouseEvent) {
  const next = !zoomed.value
  if (next) {
    focalRx = 0.5
    focalRy = 0.5
    if (event && event.currentTarget instanceof HTMLImageElement) {
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        focalRx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
        focalRy = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
      }
    }
    stageWidth.value = stageEl.value?.clientWidth || window.innerWidth
  }
  zoomed.value = next
  if (!next) return

  upgradeOriginalPng()
  nextTick(() => requestAnimationFrame(centerOnFocalPoint))
}

function onImgLoad(event: Event) {
  const target = event.target as HTMLImageElement | null
  if (target?.naturalWidth) naturalWidth.value = target.naturalWidth
  if (target?.naturalHeight) naturalHeight.value = target.naturalHeight
  if (zoomed.value) nextTick(() => requestAnimationFrame(centerOnFocalPoint))
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return
  if (target.closest('.iv-overlay')) return

  const img = target.closest('.vp-doc img') as HTMLImageElement | null
  if (!img || img.dataset.noZoom !== undefined) return

  event.preventDefault()
  openViewer(img)
}

function onKeyDown(event: KeyboardEvent) {
  if (!visible.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeViewer()
    return
  }
  if (event.key === 'Tab' && overlayEl.value) {
    const focusables = Array.from(
      overlayEl.value.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    )
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeyDown)
  if (visible.value) {
    document.documentElement.style.overflow = previousOverflow
  }
})
</script>

<template>
  <Teleport :to="viewerHost">
    <Transition name="iv-fade">
      <div
        v-if="visible"
        ref="overlayEl"
        class="iv-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="currentAlt || '图片高清预览'"
        @click="closeViewer"
      >
        <div class="iv-toolbar" @click.stop>
          <button
            type="button"
            class="iv-btn"
            :class="{ 'is-active': !softDim }"
            :aria-pressed="!softDim"
            :aria-label="softDim ? '当前柔光，切换为原色查看' : '当前原色，切换为柔光预览'"
            @click="toggleSoftDim"
          >
            {{ softDim ? '柔光中 · 切原色' : '原色' }}
          </button>
          <button
            type="button"
            class="iv-btn"
            :aria-pressed="zoomed"
            :aria-label="zoomed ? '还原适配窗口' : '放大查看原图细节'"
            @click="toggleZoom()"
          >
            {{ zoomButtonLabel }}
          </button>
          <button
            ref="closeBtnEl"
            type="button"
            class="iv-btn iv-close"
            aria-label="关闭预览"
            @click="closeViewer"
          >
            ✕
          </button>
        </div>

        <div
          ref="stageEl"
          class="iv-stage"
          :class="{ 'is-zoomed': zoomed }"
          @click.self="closeViewer"
        >
          <img
            ref="imgEl"
            :src="currentSrc"
            :alt="currentAlt"
            class="iv-img"
            :class="{
              'is-zoomed': zoomed,
              'is-soft': softDim,
              'is-transparent': currentKind === 'transparent',
            }"
            :style="zoomedStyle"
            @load="onImgLoad"
            @click.stop="toggleZoom($event)"
          />
        </div>

        <div v-if="currentAlt" class="iv-caption" @click.stop>
          <span v-if="softDim" class="iv-badge">柔光预览</span>
          <span v-else class="iv-badge is-true">原色</span>
          {{ currentAlt }}
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* 中性暖炭遮罩：避免从暖炭正文跳进冷蓝黑产生色温冲击 */
.iv-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  background: rgba(20, 19, 17, 0.92);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.iv-toolbar {
  position: fixed;
  top: max(12px, env(safe-area-inset-top));
  right: max(12px, env(safe-area-inset-right));
  z-index: 10001;
  display: flex;
  align-items: center;
  gap: 8px;
}

.iv-btn {
  min-height: 44px;
  min-width: 44px;
  border: 1px solid rgba(235, 231, 223, 0.24);
  background: rgba(34, 32, 29, 0.84);
  color: #ece8df;
  border-radius: 999px;
  padding: 0 15px;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.iv-btn:hover {
  background: rgba(52, 49, 44, 0.94);
  border-color: rgba(235, 231, 223, 0.45);
}

.iv-btn:focus-visible {
  outline: 2px solid #82aad4;
  outline-offset: 2px;
}

.iv-btn.is-active {
  border-color: rgba(130, 170, 212, 0.72);
  color: #b7d2ef;
}

.iv-close {
  padding: 0;
  font-weight: 600;
}

.iv-stage {
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 66px 16px 70px;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x pan-y pinch-zoom;
}

.iv-stage.is-zoomed {
  align-items: flex-start;
  justify-content: flex-start;
}

.iv-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.5);
  cursor: zoom-in;
  user-select: none;
  -webkit-user-drag: none;
  filter: none;
  transition: filter 0.18s ease;
}

/* 与正文纸色一致的柔光增益（深色模式 0.81，亮色保底约 0.86，切“原色”立刻归 1） */
.iv-img.is-soft {
  filter: brightness(min(var(--reading-photo-gain, 0.84), 0.86));
}

.iv-img.is-transparent {
  background: var(--reading-photo-neutral, #989690);
  padding: 10px;
}

.iv-img.is-zoomed {
  flex: none;
  max-width: none;
  max-height: none;
  margin: auto;
  cursor: zoom-out;
}

.iv-caption {
  position: fixed;
  left: 50%;
  bottom: max(14px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  max-width: min(92vw, 760px);
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid rgba(235, 231, 223, 0.16);
  background: rgba(28, 26, 23, 0.88);
  color: #e6e2d9;
  font-size: 13.5px;
  line-height: 1.5;
  text-align: center;
  z-index: 10001;
}

.iv-badge {
  display: inline-block;
  margin-right: 6px;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 11.5px;
  background: rgba(235, 231, 223, 0.14);
  color: #d7d2c8;
  vertical-align: 1px;
}

.iv-badge.is-true {
  background: rgba(130, 170, 212, 0.2);
  color: #b7d2ef;
}

.iv-fade-enter-active,
.iv-fade-leave-active {
  transition: opacity 0.16s ease;
}

.iv-fade-enter-from,
.iv-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .iv-btn,
  .iv-img,
  .iv-fade-enter-active,
  .iv-fade-leave-active {
    transition: none !important;
  }
}
</style>
