import { computed, ref } from 'vue'
import { useData } from 'vitepress'

export type LightPaper = 'ivory' | 'parchment' | 'sage'
export type PaperOption = LightPaper | 'dark'
export type FontSizeOption = 'compact' | 'normal' | 'large'
export type LayoutOption = 'standard' | 'relaxed'
export type PhotoModeOption = 'auto' | 'original'

const STORAGE_PAPER = 'wkb-reading-paper'
const STORAGE_SIZE = 'wkb-reading-size'
const STORAGE_LAYOUT = 'wkb-reading-layout'
const STORAGE_PHOTO = 'wkb-reading-photo'
const STORAGE_FOCUS = 'wkb-reading-focus'

const paper = ref<LightPaper>('ivory')
const fontSize = ref<FontSizeOption>('normal')
const layoutMode = ref<LayoutOption>('standard')
const photoMode = ref<PhotoModeOption>('auto')
const focusMode = ref(false)
let initialized = false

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
    // Ignore restricted/private storage environments.
  }
}

function applyAttr(name: keyof DOMStringMap, value: string | null) {
  if (typeof document === 'undefined') return
  if (!value) delete document.documentElement.dataset[name]
  else document.documentElement.dataset[name] = value
}

let layoutFrame = 0

function withPreservedReadingLine(mutate: () => void) {
  if (typeof window === 'undefined') {
    mutate()
    return
  }
  window.dispatchEvent(new CustomEvent('wkb:before-layout-change'))
  mutate()
  if (layoutFrame) window.cancelAnimationFrame(layoutFrame)
  layoutFrame = window.requestAnimationFrame(() => {
    layoutFrame = 0
    window.dispatchEvent(new CustomEvent('wkb:after-layout-change'))
  })
}

export function useReadingPreferences() {
  const { isDark } = useData()

  function hydrate() {
    if (initialized || typeof window === 'undefined') return
    initialized = true

    const savedPaper = safeGet(STORAGE_PAPER)
    if (savedPaper === 'ivory' || savedPaper === 'parchment' || savedPaper === 'sage') {
      paper.value = savedPaper
      applyAttr('readingPaper', savedPaper === 'ivory' ? null : savedPaper)
    }

    const savedSize = safeGet(STORAGE_SIZE)
    if (savedSize === 'compact' || savedSize === 'normal' || savedSize === 'large') {
      fontSize.value = savedSize
      applyAttr('readingSize', savedSize === 'normal' ? null : savedSize)
    }

    const savedLayout = safeGet(STORAGE_LAYOUT)
    if (savedLayout === 'standard' || savedLayout === 'relaxed') {
      layoutMode.value = savedLayout
      applyAttr('readingLayout', savedLayout === 'standard' ? null : savedLayout)
    }

    const savedPhoto = safeGet(STORAGE_PHOTO)
    if (savedPhoto === 'auto' || savedPhoto === 'original') {
      photoMode.value = savedPhoto
      applyAttr('readingPhoto', savedPhoto === 'auto' ? null : savedPhoto)
    }

    if (safeGet(STORAGE_FOCUS) === 'true') {
      focusMode.value = true
      applyAttr('readingFocus', 'true')
    }
  }

  const activeThemeId = computed<PaperOption>(() => (isDark.value ? 'dark' : paper.value))

  const isCustomized = computed(() => {
    return (
      paper.value !== 'ivory' ||
      isDark.value ||
      fontSize.value !== 'normal' ||
      layoutMode.value !== 'standard' ||
      photoMode.value !== 'auto' ||
      focusMode.value
    )
  })

  function selectPaper(option: PaperOption) {
    if (option === 'dark') {
      isDark.value = true
      return
    }
    paper.value = option
    applyAttr('readingPaper', option === 'ivory' ? null : option)
    safeSet(STORAGE_PAPER, option)
    if (isDark.value) isDark.value = false
  }

  function selectSize(option: FontSizeOption) {
    withPreservedReadingLine(() => {
      fontSize.value = option
      applyAttr('readingSize', option === 'normal' ? null : option)
      safeSet(STORAGE_SIZE, option)
    })
  }

  function selectLayout(option: LayoutOption) {
    withPreservedReadingLine(() => {
      layoutMode.value = option
      applyAttr('readingLayout', option === 'standard' ? null : option)
      safeSet(STORAGE_LAYOUT, option)
    })
  }

  function selectPhotoMode(option: PhotoModeOption) {
    photoMode.value = option
    applyAttr('readingPhoto', option === 'auto' ? null : option)
    safeSet(STORAGE_PHOTO, option)
  }

  function toggleFocus() {
    withPreservedReadingLine(() => {
      focusMode.value = !focusMode.value
      applyAttr('readingFocus', focusMode.value ? 'true' : null)
      safeSet(STORAGE_FOCUS, focusMode.value ? 'true' : 'false')
    })
  }

  function resetDefaults() {
    withPreservedReadingLine(() => {
      paper.value = 'ivory'
      fontSize.value = 'normal'
      layoutMode.value = 'standard'
      photoMode.value = 'auto'
      focusMode.value = false
      applyAttr('readingPaper', null)
      applyAttr('readingSize', null)
      applyAttr('readingLayout', null)
      applyAttr('readingPhoto', null)
      applyAttr('readingFocus', null)
      safeSet(STORAGE_PAPER, 'ivory')
      safeSet(STORAGE_SIZE, 'normal')
      safeSet(STORAGE_LAYOUT, 'standard')
      safeSet(STORAGE_PHOTO, 'auto')
      safeSet(STORAGE_FOCUS, 'false')
      if (isDark.value) isDark.value = false
    })
  }

  return {
    isDark,
    paper,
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
  }
}
