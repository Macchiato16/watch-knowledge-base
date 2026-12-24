<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import { clock } from '../functions/useChronograph'
import '../patek/reader.css'

const uid = useId()
const gears = ['W', 'N', 'H']
const labels = ['手动上链', '空档', '调时']
const gear = ref(0)
const sport = ref(false)
const minutes = ref(610)
const turns = ref(0)
const rotations = ref(0)
const time = computed(() => clock((minutes.value % 1440) * 60).slice(0, 5))
const message = computed(
  () =>
    [
      '点表冠上链，已转动 ' + turns.value + ' 次。',
      '转动表冠时，时间和上链次数保持不变。',
      '点表冠调时，每次前进 15 分钟。',
    ][gear.value],
)
function selectGear() {
  gear.value = (gear.value + 1) % gears.length
}
function rotate() {
  rotations.value++
  if (gear.value === 0) turns.value++
  if (gear.value === 2) minutes.value += 15
}
function reset() {
  sport.value = false
  gear.value = turns.value = rotations.value = 0
  minutes.value = 610
}
</script>
<template>
  <section id="rm-lab" class="pp-lab rm butterfly" aria-label="RM 35-03 功能演示">
    <div class="pp-between"><strong>RM 35-03 · 操作练习</strong><button @click="reset">重新开始</button></div>
    <small>点左下运动键看摆陀开合。点右上换档，再点表冠旋转。</small>
    <div class="pp-split">
      <div>
        <div class="watch">
          <svg viewBox="0 0 340 320" aria-hidden="true">
            <defs>
              <linearGradient :id="uid + 'case'" x2="1" y2=".6">
                <stop stop-color="#569ab3" />
                <stop offset=".27" stop-color="#b8e3ef" />
                <stop offset=".66" stop-color="#7bb9d9" />
                <stop offset="1" stop-color="#4286a2" />
              </linearGradient>
              <linearGradient :id="uid + 'strap'">
                <stop stop-color="#132c57" />
                <stop offset=".48" stop-color="#275499" />
                <stop offset="1" stop-color="#0d2857" />
              </linearGradient>
            </defs>
            <path d="M98 0H242L250 42V278L242 320H98L90 278V42Z" :fill="'url(#' + uid + 'strap)'" />
            <path d="M108 11H161M179 11H232M108 309H161M179 309H232" stroke="#102e55" stroke-width="8" />
            <g :class="{ pushed: sport }">
              <rect
                x="42"
                y="207"
                width="27"
                height="45"
                rx="6"
                transform="rotate(-17 55 230)"
                fill="#1d4587"
                stroke="#13294b"
                stroke-width="3"
              />
              <path d="M48 221l6 19" stroke="#94cbff" stroke-width="3" />
            </g>
            <g :key="'select' + gear" class="selector">
              <rect
                x="270"
                y="65"
                width="29"
                height="46"
                rx="7"
                transform="rotate(-17 284 88)"
                fill="#ffbd39"
                stroke="#90540e"
                stroke-width="2"
              />
              <path d="M284 78l6 19" stroke="#98600e" stroke-width="3" />
            </g>
            <rect
              x="275"
              y="133"
              width="47"
              height="54"
              rx="12"
              fill="#b0b9be"
              stroke="#343d44"
              stroke-width="2"
            />
            <rect x="276" y="131" width="37" height="58" rx="7" :fill="'url(#' + uid + 'strap)'" />
            <path
              :key="'crown' + rotations"
              class="knurl"
              d="M289 136h21m-21 9h21m-21 9h21m-21 9h21m-21 9h21"
              stroke="#6ba0d8"
              stroke-width="4"
            />
            <path
              d="M88 31 Q170 23 252 31 Q264 31 271 49 Q311 160 271 271 Q264 289 252 289 Q170 297 88 289 Q76 289 69 271 Q29 160 69 49 Q76 31 88 31Z"
              :fill="'url(#' + uid + 'case)'"
              stroke="#3f788f"
              stroke-width="3"
            />
            <path
              d="M103 59H237Q251 59 254 78Q275 160 254 242Q251 261 237 261H103Q89 261 86 242Q65 160 86 78Q89 59 103 59Z"
              fill="#151d28"
              stroke="#c6998b"
              stroke-width="2"
            />
            <g v-for="side in [-1, 1]" :key="side" :transform="'translate(170 160) scale(' + side + ' 1)'">
              <g
                v-for="[x, y] in [
                  [43, -118],
                  [86, -98],
                  [104, -37],
                  [104, 37],
                  [86, 98],
                  [43, 118],
                ]"
                :key="y"
                :transform="'translate(' + x + ' ' + y + ')'"
              >
                <circle r="6" fill="#273744" stroke="#c6dce2" />
                <path d="M-4 0H4M0 -4V4" stroke="#81909b" stroke-width="2" />
              </g>
              <path
                d="M11 -18L49 -82L68 -76L26 3L66 81L42 85L8 16M22 -6L74 -29M25 4L75 30"
                fill="none"
                stroke="#44515c"
                stroke-width="5"
              />
              <circle v-for="y in [-73, 72]" :key="y" cx="50" :cy="y" r="4" fill="#101820" stroke="#b5bcc1" />
            </g>
            <g
              v-for="[x, y, r] in [
                [127, 123, 21],
                [126, 186, 14],
                [197, 185, 15],
              ]"
              :key="x"
              fill="none"
              stroke="#737e83"
            >
              <circle :cx="x" :cy="y" :r="r" stroke-width="4" stroke-dasharray="2 2" />
              <circle :cx="x" :cy="y" :r="r - 3" stroke-width="2" />
              <circle :cx="x" :cy="y" r="4" fill="#934a65" />
            </g>
            <g class="indices">
              <text x="170" y="82">12</text>
              <text x="245" y="167">3</text>
              <text x="170" y="252">6</text>
              <text x="94" y="167">9</text>
            </g>
            <g class="hands" :style="{ transform: 'rotate(' + minutes / 2 + 'deg)' }">
              <path d="M170 170V113" stroke="#151c24" stroke-width="11" />
              <path d="M170 170V113" stroke="#ebebe6" stroke-width="7" />
            </g>
            <g class="hands" :style="{ transform: 'rotate(' + minutes * 6 + 'deg)' }">
              <path d="M170 171V90" stroke="#151c24" stroke-width="8" />
              <path d="M170 171V90" stroke="#f4f5ea" stroke-width="4" />
            </g>
            <circle cx="170" cy="160" r="6" fill="#ddd" stroke="#33414c" stroke-width="3" />
            <g transform="translate(213 133)">
              <path d="M-18 -20L-20 -45Q26 -52 39 -5L12 5Z" fill="#101822" />
              <text
                v-for="(letter, i) in gears"
                :key="letter"
                :x="[-6, 15, 28][i]"
                :y="[-29, -24, -6][i]"
                :fill="gear === i ? '#ffd16c' : '#e2e9ed'"
              >
                {{ letter }}
              </text>
              <path
                d="M-4 4L0 -24L4 4Z"
                class="pointer"
                fill="#ffbd39"
                :style="{ transform: 'rotate(' + [-11, 29, 68][gear] + 'deg)' }"
              />
              <circle r="3" fill="#c0cbd2" />
            </g>
            <g transform="translate(170 198)">
              <rect x="-42" y="-1" width="84" height="37" rx="9" fill="#121c26" />
              <text x="-23" y="29" :fill="sport ? '#ffd16c' : '#c2cbd3'">OFF</text>
              <text x="23" y="29" :fill="sport ? '#c2cbd3' : '#ffd16c'">ON</text>
              <path
                d="M-4 -3L0 21L4 -3Z"
                class="pointer"
                fill="#83d6ff"
                :style="{ transform: 'rotate(' + (sport ? 42 : -42) + 'deg)' }"
              />
              <circle r="3" fill="#c0cbd2" />
            </g>
          </svg>
          <button
            class="hit mode"
            :aria-pressed="sport"
            aria-label="7 点运动键 SPORT MODE"
            @click="sport = !sport"
          >
            <span>运动</span>
          </button>
          <button class="hit select" aria-label="2 点选择键 SELECTOR" @click="selectGear">
            <span>换档</span>
          </button>
          <button class="hit crown" aria-label="旋转 3 点表冠" @click="rotate"><span>表冠</span></button>
        </div>
        <div class="readout" aria-live="polite">
          <b>{{ gears[gear] }} · {{ labels[gear] }}</b
          ><span>{{ time }}</span>
          <small>{{ message }}</small>
        </div>
      </div>
      <div class="pp-stack">
        <div class="pp-between" aria-live="polite">
          <b>蝶形摆陀</b><strong>{{ sport ? 'OFF · 运动模式' : 'ON · 自动上链' }}</strong>
        </div>
        <div class="pp-pair">
          <div>
            <svg
              viewBox="0 0 160 160"
              class="back"
              role="img"
              :aria-label="sport ? '配重分居两侧' : '配重并排成半圆'"
            >
              <circle cx="80" cy="80" r="75" fill="#202934" stroke="#4c606e" stroke-width="5" />
              <circle
                cx="80"
                cy="80"
                r="62"
                fill="none"
                stroke="#4b5864"
                stroke-width="10"
                stroke-dasharray="2 6"
              />
              <!-- Match the two rotor positions in the paired bench photograph. -->
              <g
                v-for="(direction, i) in [-1, 1]"
                :key="i"
                class="wing"
                :style="{ transform: 'rotate(' + (sport ? (i ? 115 : -65) : 45 * direction) + 'deg)' }"
              >
                <path
                  d="M0 5L-41 47A62 62 0 0 0 41 47Z"
                  transform="translate(80 80)"
                  stroke="#dbe3ea"
                  stroke-width="3"
                  fill="#26313a"
                />
                <path d="M47 119Q80 149 113 119" fill="none" stroke="#e6b979" stroke-width="12" />
                <path d="M80 83V128" stroke="#9eaebc" stroke-width="5" />
              </g>
              <circle cx="80" cy="80" r="13" fill="#526576" stroke="#dcdde0" stroke-width="3" />
              <circle cx="80" cy="80" r="6" fill="#121921" />
            </svg>
            <small>背面示意</small>
          </div>
          <div>
            <button
              class="photo pp-photo"
              aria-label="放大查看摆陀两种状态"
              @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
            >
              <img
                loading="lazy"
                :src="withBase('/images/brands/richard-mille/35-auto/rm-35-03-rotor-test.jpg')"
                alt="蝶形摆陀测试实拍，上图并拢 ON，下图展开 OFF"
                :style="{ top: sport ? '-100%' : '0' }"
              />
            </button>
            <small>实拍 · 点图放大</small>
          </div>
        </div>
        <div class="pp-note">
          {{
            sport
              ? '两片配重相隔 180°，自动上链暂停。机芯仍靠发条储能走时。'
              : '两片配重在轴心下方拼成半圆。按表身左下方的运动键，观察两片配重如何分开。'
          }}
        </div>
        <div class="pp-row">
          <button :aria-pressed="sport" @click="sport = !sport">{{ sport ? '恢复上链' : '运动模式' }}</button>
          <button @click="selectGear">切到 {{ gears[(gear + 1) % gears.length] }} 档</button>
          <button @click="rotate">旋转表冠</button>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.butterfly .pp-between {
  align-items: center;
}
.butterfly > small {
  margin: 5px 0 12px;
}
.watch {
  position: relative;
  max-width: 360px;
  margin: auto;
  isolation: isolate;
}
.watch svg,
.back {
  width: 100%;
  display: block;
  fill: #eaeff1;
  text-anchor: middle;
  font: 700 14px system-ui;
}
.indices {
  font-size: 21px;
}
.butterfly .watch .hit {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 17%;
  height: 19%;
  min-width: 44px;
  min-height: 44px;
  background: transparent;
  color: var(--vp-c-brand-1);
  box-shadow: none;
  padding: 0;
}
.butterfly .watch .hit:hover,
.butterfly .watch .hit:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -1px;
}
.butterfly .watch .hit:active {
  background: var(--vp-c-brand-soft);
}
.hit span {
  position: absolute;
  white-space: nowrap;
  font-weight: 600;
  font-size: 14px;
}
.select {
  left: 85%;
  top: 27%;
}
.select span {
  bottom: 100%;
  left: 28%;
}
.mode {
  left: 15%;
  top: 72%;
}
.mode span {
  top: 100%;
  right: 35%;
}
.crown {
  left: 91%;
  top: 50%;
}
.crown span {
  top: 100%;
  right: 4%;
}
.readout {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  margin-top: 10px;
  font-variant-numeric: tabular-nums;
}
.readout small {
  grid-column: 1/-1;
}
.pp-pair small {
  text-align: center;
  margin-top: 5px;
}
.photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 12px;
  cursor: zoom-in;
}
.butterfly .photo img {
  position: absolute;
  left: -58%;
  width: 200%;
  max-width: none;
  height: 200%;
  object-fit: cover;
  margin: 0;
  box-shadow: none;
  border-radius: 0;
}
.wing {
  transform-origin: 80px 80px;
  transition: transform 0.65s cubic-bezier(0.3, 0.05, 0.2, 1);
}
.hands {
  transform-origin: 170px 160px;
  transition: transform 0.38s ease;
}
.pointer {
  transform-origin: 0 0;
  transition: transform 0.3s ease;
}
.selector {
  animation: push 0.22s ease;
}
.pushed {
  transform: translateX(3px);
}
.knurl {
  animation: turn 0.36s ease;
}
@keyframes push {
  50% {
    transform: translateX(-5px);
  }
}
@keyframes turn {
  to {
    transform: translateY(9px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .wing,
  .hands,
  .pointer {
    transition: none;
  }
  .selector,
  .knurl {
    animation: none;
  }
}
</style>
