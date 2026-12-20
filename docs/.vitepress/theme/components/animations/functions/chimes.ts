import { ref, onBeforeUnmount } from 'vue'

export type StrikeTone = 'low' | 'high'
type StrikePhase = 'hour' | 'quarter' | 'minute'

interface StrikeStep {
  index: number
  phase: StrikePhase
  tone: StrikeTone
  label: string
  groupIndex: number
  groupTotal: number
  delayAfterMs: number
}

export function strikes(hourCount: number, minute: number) {
  const quarterCount = Math.floor(minute / 15)
  const minuteCount = minute % 15

  const steps: StrikeStep[] = []
  let idx = 0

  for (let h = 1; h <= hourCount; h++) {
    steps.push({
      index: idx++,
      phase: 'hour',
      tone: 'low',
      label: `报时 · 第 ${h}/${hourCount} 声（咚）`,
      groupIndex: h,
      groupTotal: hourCount,
      delayAfterMs: h === hourCount && (quarterCount > 0 || minuteCount > 0) ? 560 : 400,
    })
  }

  for (let q = 1; q <= quarterCount; q++) {
    steps.push({
      index: idx++,
      phase: 'quarter',
      tone: 'high',
      label: `报刻 · 第 ${q}/${quarterCount} 组（叮）`,
      groupIndex: q,
      groupTotal: quarterCount,
      delayAfterMs: 250,
    })
    steps.push({
      index: idx++,
      phase: 'quarter',
      tone: 'low',
      label: `报刻 · 第 ${q}/${quarterCount} 组（咚）`,
      groupIndex: q,
      groupTotal: quarterCount,
      delayAfterMs: q === quarterCount && minuteCount > 0 ? 560 : 450,
    })
  }

  for (let m = 1; m <= minuteCount; m++) {
    steps.push({
      index: idx++,
      phase: 'minute',
      tone: 'high',
      label: `报分 · 第 ${m}/${minuteCount} 声（叮）`,
      groupIndex: m,
      groupTotal: minuteCount,
      delayAfterMs: 370,
    })
  }

  return steps
}
export function useGongs() {
  const soundEnabled = ref<boolean>(true)
  const audioSupported = ref<boolean>(true)

  let audioCtx: AudioContext | null = null
  function ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) {
      audioSupported.value = false
      return null
    }
    if (!audioCtx) {
      try {
        audioCtx = new Ctor()
      } catch {
        audioSupported.value = false
        return null
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {})
    }
    return audioCtx
  }

  function playGongTone(tone: StrikeTone) {
    if (!soundEnabled.value) return
    const ctx = ensureAudioContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      // 低音簧（咚）：约 Eb4 (311.13Hz) 搭配泛音；高音簧（叮）：约 C5 (523.25Hz) 搭配清脆泛音
      const baseFreq = tone === 'low' ? 311.13 : 523.25
      const partials =
        tone === 'low'
          ? [
              { ratio: 1, gain: 0.32, decay: 1.05 },
              { ratio: 2.0, gain: 0.14, decay: 0.65 },
              { ratio: 3.01, gain: 0.06, decay: 0.35 },
            ]
          : [
              { ratio: 1, gain: 0.28, decay: 0.85 },
              { ratio: 2.0, gain: 0.13, decay: 0.5 },
              { ratio: 3.02, gain: 0.05, decay: 0.28 },
            ]

      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.85, now)
      masterGain.connect(ctx.destination)

      for (const p of partials) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(baseFreq * p.ratio, now)

        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.linearRampToValueAtTime(p.gain, now + 0.006)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay)

        osc.connect(gain)
        gain.connect(masterGain)
        osc.start(now)
        osc.stop(now + p.decay + 0.03)
      }
    } catch {
      // 平滑降级为纯视觉声波，不抛出异常
    }
  }

  onBeforeUnmount(() => {
    if (audioCtx) {
      audioCtx.close().catch(() => {})
      audioCtx = null
    }
  })
  return { soundEnabled, audioSupported, ensureAudioContext, playGongTone }
}
