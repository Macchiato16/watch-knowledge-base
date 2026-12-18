import { ref, onBeforeUnmount } from 'vue'
export const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')
export function clock(s: number) {
  return [pad(s / 3600), pad((s / 60) % 60), pad(s % 60)].join(':')
}

export function useChronograph() {
  const elapsed = ref(0)
  const lastLap = ref<number>()
  const running = ref(false)
  let frame = 0
  let started = 0
  function tick() {
    elapsed.value = (performance.now() - started) / 1000
    frame = requestAnimationFrame(tick)
  }
  function stop() {
    if (running.value) elapsed.value = (performance.now() - started) / 1000
    cancelAnimationFrame(frame)
    running.value = false
  }
  function play() {
    if (running.value) return stop()
    started = performance.now() - elapsed.value * 1000
    running.value = true
    frame = requestAnimationFrame(tick)
  }
  function flyback() {
    if (running.value) {
      const now = performance.now()
      lastLap.value = (now - started) / 1000
      started = now
    } else {
      lastLap.value = undefined
    }
    elapsed.value = 0
  }
  onBeforeUnmount(stop)

  function reset() {
    stop()
    elapsed.value = 0
    lastLap.value = undefined
  }
  return { elapsed, running, lastLap, play, flyback, reset }
}
