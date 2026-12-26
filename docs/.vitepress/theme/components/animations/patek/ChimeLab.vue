<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { strikes, useGongs } from '../functions/chimes'
import './reader.css'

const { ensureAudioContext, playGongTone, soundEnabled, audioSupported } = useGongs()
const presets = [
  [10, 37],
  [3, 15],
  [12, 4],
  [12, 59],
]
const time = ref(0)
const blindTime = ref([0, 0])
const concealed = ref(false)
const revealed = ref(false)
const playing = ref(false)
const cursor = ref(-1)
const current = computed(() => (concealed.value ? blindTime.value : presets[time.value]))
const steps = computed(() => strikes(current.value[0], current.value[1]))
const strike = computed(() => steps.value[cursor.value])
const counts = computed(() =>
  ['hour', 'quarter', 'minute'].map(
    (phase) =>
      steps.value
        .slice(0, cursor.value + 1)
        .filter((s) => s.phase === phase && (phase !== 'quarter' || s.tone === 'low')).length,
  ),
)
let timer: number | undefined
const format = ([h, m]: number[]) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0')
function stop() {
  playing.value = false
  window.clearTimeout(timer)
}
function play() {
  if (playing.value) {
    stop()
    return
  }
  if (soundEnabled.value) ensureAudioContext()
  playing.value = true
  cursor.value = -1
  function hit() {
    if (cursor.value === steps.value.length - 1) {
      stop()
      return
    }
    cursor.value++
    playGongTone(strike.value.tone)
    timer = window.setTimeout(hit, strike.value.delayAfterMs)
  }
  timer = window.setTimeout(hit, 430)
}
function choose(i: number, blind = false) {
  stop()
  time.value = i
  concealed.value = blind
  revealed.value = false
  cursor.value = -1
}
function draw() {
  if (!soundEnabled.value) soundEnabled.value = true
  const h = 1 + Math.floor(Math.random() * 12)
  let m = Math.floor(Math.random() * 60)
  while ([...presets, blindTime.value].some(([hr, min]) => hr === h && min === m)) m = (m + 1) % 60
  blindTime.value = [h, m]
  choose(time.value, true)
  play()
}
onBeforeUnmount(stop)
</script>
<template>
  <section class="pp-lab pp-stack" aria-label="5178G 三问听音练习">
    <div class="pp-row">
      <button v-for="(preset, i) in presets" :key="i" :aria-pressed="!concealed && time === i" @click="choose(i)">
        {{ format(preset) }}
      </button>
    </div>
    <div class="pp-split">
      <div class="mechanism">
        <img
          :src="withBase('/images/general/functions/minute-repeater/patek-5178g-caliber-r27ps.jpg')"
          alt="5178G 机芯与音锤"
          loading="lazy"
        />
        <button
          class="pp-pin"
          :aria-label="playing ? '停止报时' : '推动报时滑杆'"
          :class="{ playing }"
          @click="play"
        >
          {{ playing ? '停' : '推' }}
        </button>
        <div class="notes" aria-hidden="true">
          <span
            v-for="(name, i) in ['低音', '高音']"
            :key="name"
            :class="{ ring: playing && strike?.tone === (i ? 'high' : 'low') }"
            :data-step="cursor"
          >
            <b :key="cursor">{{ name }}</b>
          </span>
        </div>
      </div>
      <div class="pp-stack">
        <div class="pp-between">
          <strong>{{ concealed && !revealed ? '听音猜时间' : format(current) }}</strong>
          <button v-if="audioSupported" @click="soundEnabled = !soundEnabled">
            {{ soundEnabled ? '关闭声音' : '开启声音' }}
          </button>
        </div>
        <div v-if="!concealed || revealed" class="pp-note">
          <div>{{ current[0] }} 时 {{ Math.floor(current[1] / 15) }} 刻 {{ current[1] % 15 }} 分</div>
          已报 {{ counts[0] }} 声低音、{{ counts[1] }} 组双音、{{ counts[2] }} 声高音
        </div>
        <div v-else class="pp-note">先数低音，再数高低双音的组数，最后数单独的高音。</div>
        <div class="pp-row">
          <button class="active" @click="play">
            {{ playing ? '停止报时' : cursor < 0 ? '推杆报时' : '再听一次' }}
          </button>
          <button v-if="concealed && !revealed" @click="revealed = true">揭晓时间</button>
          <button v-else @click="draw">听音猜时间</button>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.mechanism {
  position: relative;
}
.mechanism img {
  width: 100%;
  border-radius: 10px;
  margin: 0;
}
.pp-pin {
  position: absolute;
  bottom: 4%;
  left: 50%;
  transform: translateX(-50%);
  width: 68px;
  height: 44px;
  background: linear-gradient(110deg, #e0c798, #fff7dd, #ad8855);
  border-radius: 14px;
  color: #423623;
  box-shadow: 0 2px 8px #1117;
}
.pp-pin.playing {
  animation: push 0.72s ease-out;
}
.notes {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}
.notes span {
  flex: 1;
  text-align: center;
  border-radius: 6px;
  padding: 6px;
  background: var(--vp-c-bg-soft);
}
.notes b {
  display: block;
}
.ring b {
  animation: chime 0.38s ease-out;
}
@keyframes push {
  50% {
    transform: translateX(-18%);
  }
}
@keyframes chime {
  from {
    background: var(--vp-c-brand-1);
    color: var(--vp-c-bg);
    border-radius: 6px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pp-pin.playing {
    animation: none;
  }
}
</style>
