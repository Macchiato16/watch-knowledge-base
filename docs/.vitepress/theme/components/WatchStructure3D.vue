<script setup lang="ts">
import { computed, ref, reactive, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { WATCH_PARTS, WATCH_PARTS_MAP, type PartId } from './watch-structure/partsData'
import type { View, Mode, Angle, Pin, createStage } from './watch-structure/stage'
import { lessons, modes, photos, quiz } from './watch-structure/lessons'
const host = ref<HTMLElement>()
const card = ref<HTMLElement>()
const status = ref<'loading' | 'ready' | 'error'>('loading')
const pins = ref<Pin[]>([])
const full = ref(false)
const actionNote = ref('')
function seeModel() {
  nextTick(() => {
    if (!host.value || window.innerWidth >= 960) return
    const top = host.value.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.3)
      host.value.scrollIntoView({ block: 'start', behavior: 'smooth' })
  })
}
const guide = ref(-1)
const test = ref(-1)
const questions = ref(quiz)
const mistakes = ref<typeof quiz>([])
const answer = ref<PartId | null>(null)

const phase = ref('')
const queue: Array<'wind' | 'time'> = []
const initial: View = {
  running: false,
  demo: null,
  mode: 'assembled',
  angle: 'default',
  part: null,
  solo: false,
  labels: true,
  hd: false,
  rate: 1,
  spread: 0
}
const view = reactive({ ...initial })
const part = computed(() => (view.part ? WATCH_PARTS_MAP[view.part] : null))
const photo = computed(() => (view.part ? photos[view.part] : undefined))
const lesson = computed(() => lessons[guide.value])
const task = computed(() => questions.value[test.value])
const angles: Record<Angle, string> = {
  default: '推荐角度',
  front: '正面',
  back: '背面',
  left: '左侧',
  right: '右侧',
  top: '12 点侧'
}
let stage: ReturnType<typeof createStage> | undefined
let disposed = false
let overflow = ''
let returnButton: HTMLElement | null = null
let generation = 0
let nearby: IntersectionObserver | undefined

function startWhenNeeded() {
  if (disposed || generation) return
  nearby?.disconnect()
  load()
}

function setFull(value: boolean) {
  if (full.value === value) return
  full.value = value
  if (value) {
    startWhenNeeded()
    overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    returnButton = document.activeElement as HTMLElement
    nextTick(() => card.value?.focus())
  } else {
    document.body.style.overflow = overflow
    returnButton?.focus({ preventScroll: true })
  }
}
function keys(e: KeyboardEvent) {
  if (full.value && e.key === 'Escape' && !document.querySelector('.iv-overlay')) setFull(false)
}
async function load() {
  const ticket = ++generation
  status.value = 'loading'
  stage?.dispose()
  stage = undefined
  try {
    const { createStage } = await import('./watch-structure/stage')
    if (disposed || ticket !== generation || !host.value) return
    stage = createStage(
      host.value,
      { ...view },
      pick,
      (items) => (pins.value = items),
      (label) => {
        phase.value = label
        if (!label) {
          const next = queue.shift()
          if (next) startCrown(next)
          else view.running = false
        }
      },
      () => {
        status.value = 'error'
        stop()
        stage?.dispose()
        stage = undefined
      }
    )
    status.value = 'ready'
  } catch (error) {
    console.warn('无法启动腕表模型', error)
    status.value = 'error'
  }
}
watch(
  () => ({ ...view }),
  (next) => stage?.update(next)
)

function cancelCrown() {
  queue.length = 0
  view.demo = null
  view.running = false
  phase.value = ''
}
function toggleSolo() {
  cancelCrown()
  view.solo = !view.solo
}
function stop() {
  cancelCrown()
  guide.value = -1
  test.value = -1
  answer.value = null
}
function show(mode: Mode, spread = mode === 'exploded' ? 1 : 0, part: PartId | null = null) {
  cancelCrown()
  actionNote.value = ''
  Object.assign(view, { mode, spread, part, solo: false, angle: 'default' })
}
function modeClick(mode: Mode) {
  stop()
  show(mode)
  if (view.rate) view.rate = mode === 'macro' ? 0.2 : 1
}
function reset() {
  stop()
  Object.assign(view, initial, { hd: view.hd })
  stage?.reset()
  stage?.update({ ...view }, true)
}
function focus(id: PartId) {
  if (id === 'dial' || id === 'hands') {
    show('exploded', 0.52, id)
    return
  }
  if (id === 'spring-bar' || id === 'bezel') {
    show('exploded', id === 'spring-bar' ? 0.18 : 0.42, id)
    return
  }
  const inside = WATCH_PARTS_MAP[id].category === 'interior'
  show(inside ? 'movement' : 'assembled', 0, id)
  if (id === 'rotor') stage?.spinRotor(3)
}
function pick(id: PartId) {
  seeModel()
  if (task.value) {
    if (answer.value) return
    answer.value = id
    if (id !== task.value[0]) mistakes.value.push(task.value)
    focus(task.value[0])
    return
  }
  cancelCrown()
  if (view.part === id) {
    view.solo = false
    view.part = null
    view.angle = 'default'
    actionNote.value = ''
  } else if (
    view.mode === 'exploded' &&
    view.spread > 0.2 &&
    !(id === 'bezel' && view.spread < 0.42) &&
    !(['dial', 'hands'].includes(id) && view.spread < 0.52)
  ) {
    view.part = id
    view.solo = false
    view.angle = 'default'
  } else focus(id)
}
function step(i: number) {
  stop()
  guide.value = i
  seeModel()
  const [, , spread, mode, part] = lessons[i]
  show(mode, spread, part)
  view.labels = true
  view.rate = i === 8 ? 0.2 : 1
  if (i === 6) stage?.spinRotor(4)
}
function question(i: number) {
  stop()
  test.value = i
  seeModel()
  view.labels = false
  view.rate = 0.2
  const id = task.value?.[0]
  if (!id) {
    show('assembled')
    return
  }
  show(id === 'rotor' ? 'movement' : id === 'balance-wheel' || id === 'hairspring' ? 'macro' : 'assembled')
  if (id === 'spring-bar') show('exploded', 0.18)
  if (id === 'crystal') show('exploded', 0.42)
  if (id === 'dial' || id === 'hands') view.angle = 'front'
  if (id === 'case-back' || id === 'rotor') view.angle = 'back'
}
function startTest(retry = false) {
  questions.value = retry ? [...mistakes.value] : quiz
  mistakes.value = []
  question(0)
}
function startCrown(action: 'wind' | 'time') {
  Object.assign(view, {
    mode: 'assembled',
    angle: 'default',
    solo: false,
    spread: 0,
    part: 'crown',
    demo: action,
    running: true
  })
  actionNote.value =
    action === 'wind'
      ? '观察表冠端面的深色刻线，表冠分两次转动，带动上链机构。'
      : '观察表冠拉出和推回的过程。每次调时，分针前进 10 分钟，时针同步移动。'
}
function drive(action: 'wind' | 'time' | 'rotor') {
  if (!view.rate) view.rate = 1
  if (action === 'rotor') {
    if (view.part !== 'rotor') focus('rotor')
    stage?.spinRotor(6)
    actionNote.value = '自动陀摆动后逐渐停下，转动通过上链机构传给发条盒。'
  } else if (view.running) queue.push(action)
  else startCrown(action)
  seeModel()
}
function external(e: Event) {
  const id = (e as CustomEvent).detail?.partId as PartId
  if (!WATCH_PARTS_MAP[id]) return
  startWhenNeeded()
  stop()
  focus(id)
  nextTick(() => host.value?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
}
async function jump() {
  const anchor = part.value?.anchor
  if (!anchor) return
  setFull(false)
  await nextTick()
  document.querySelector<HTMLElement>(anchor + ' .header-anchor')?.click()
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) view.rate = 0
  view.hd = window.innerWidth >= 1000
  window.addEventListener('watch-structure:focus-part', external)
  window.addEventListener('keydown', keys)
  // Keep WebGL and its environment off the critical path for the introduction.
  if (host.value && 'IntersectionObserver' in window && location.hash !== '#watch-structure-viewer') {
    nearby = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startWhenNeeded()
    }, { rootMargin: '300px 0px' })
    nearby.observe(host.value)
  } else startWhenNeeded()
  if (location.hash === '#watch-structure-viewer')
    nextTick(() => card.value?.scrollIntoView({ block: 'start' }))
})
onBeforeUnmount(() => {
  disposed = true
  nearby?.disconnect()
  setFull(false)
  stage?.dispose()
  window.removeEventListener('watch-structure:focus-part', external)
  window.removeEventListener('keydown', keys)
})
</script>
<template>
  <section
    id="watch-structure-viewer"
    tabindex="-1"
    ref="card"
    class="lab"
    :class="{ full }"
    aria-label="腕表结构实验室"
  >
    <header>
      <div><small>自动机械表 · 3D</small><strong>结构实验室</strong></div>
      <button v-if="status === 'ready'" @click="reset">重置</button>
      <button class="expand" @click="setFull(!full)">
        {{ full ? '退出全屏' : '全屏观察' }} <span aria-hidden="true">{{ full ? '↙' : '↗' }}</span>
      </button>
    </header>
    <div class="workspace">
      <div class="viewer">
        <div class="tabs" v-if="status === 'ready' && test < 0">
          <button
            v-for="(name, key) in modes"
            :key="key"
            :aria-pressed="view.mode === key"
            @click="modeClick(key)"
          >
            {{ name }}
          </button>
        </div>
        <div class="stage">
          <div ref="host" class="host"></div>
          <div class="overlay" v-if="status === 'loading'">正在准备三维模型…</div>
          <div class="overlay" v-else-if="status === 'error'">
            <strong>当前设备未能启动 3D</strong>
            <div v-for="layer in ['表镜', '表盘与指针', '中壳 · 表冠 · 机芯', '自动陀', '底盖']" :key="layer">
              {{ layer }}
            </div>
            <button @click="load">重试加载</button>可在下方查阅部件与实拍
          </div>
          <template v-else>
            <svg class="leaders" aria-hidden="true">
              <g v-for="pin in pins" :key="pin.id">
                <line :x1="pin.x" :y1="pin.y" :x2="pin.left + 32" :y2="pin.top + 16" />
                <circle :cx="pin.x" :cy="pin.y" r="3" />
              </g>
            </svg>
            <button
              class="pin"
              v-for="pin in pins"
              :key="pin.id"
              :style="{ left: pin.left + 'px', top: pin.top + 'px' }"
              @click="pick(view.part || pin.id)"
            >
              {{ part?.name || WATCH_PARTS_MAP[pin.id].name }}
            </button>
            <div class="hint" v-if="view.running">{{ view.rate ? phase || '准备演示' : '演示已暂停' }}</div>
            <div v-else class="hint">拖动旋转 · {{ task ? '点选答案' : '双指或滚轮缩放' }}</div>
          </template>
        </div>
        <template v-if="status === 'ready'">
          <div class="tools">
            <select v-model="view.angle" aria-label="观察方向">
              <option v-for="(name, key) in angles" :key="key" :value="key">{{ name }}</option>
            </select>
            <button v-if="test < 0" :aria-pressed="view.labels" @click="view.labels = !view.labels">
              标注
            </button>
            <button :aria-pressed="view.rate === 0.2" @click="view.rate = view.rate === 0.2 ? 1 : 0.2">
              慢放
            </button>
            <button @click="view.rate = view.rate ? 0 : 1">{{ view.rate ? '暂停' : '播放' }}</button>
            <button :aria-pressed="view.hd" @click="view.hd = !view.hd">
              {{ view.hd ? '高清' : '流畅' }}
            </button>
          </div>
          <label class="range" v-if="test < 0 && guide < 0">
            分层展开
            <input
              type="range"
              min="0"
              max="100"
              :value="Math.round(view.spread * 100)"
              @input="
                show(
                  +($event.target as HTMLInputElement).value ? 'exploded' : 'assembled',
                  +($event.target as HTMLInputElement).value / 100
                )
              "
            />
            <span>{{ Math.round(view.spread * 100) }}%</span>
          </label>
        </template>
      </div>
      <div class="side" :class="{ practicing: test >= 0 }">
        <div class="actions" v-if="guide < 0 && test < 0 && status === 'ready'">
          <button class="primary" @click="step(0)">分步教学 · 10 步</button
          ><button @click="startTest()">找部件练习</button>
        </div>
        <div v-if="lesson" class="lesson" aria-live="polite">
          <small>拆解教学 {{ guide + 1 }} / 10</small><strong>{{ lesson[0] }}</strong>
          <div>{{ lesson[1] }}</div>
          <div class="actions">
            <button @click="reset">退出</button
            ><button :disabled="!guide" @click="step(guide - 1)">上一步</button
            ><button class="primary" @click="guide === 9 ? startTest() : step(guide + 1)">
              {{ guide === 9 ? '练习' : '下一步' }}
            </button>
          </div>
        </div>
        <div v-if="test >= 0" class="lesson" aria-live="polite">
          <template v-if="task">
            <small>找部件 {{ test + 1 }} / {{ questions.length }}</small>
            <strong>{{ task[1] }}</strong>
            <div v-if="answer">
              {{ answer === task[0] ? '答对了' : '你选了' + WATCH_PARTS_MAP[answer].name + '，正确答案是' }} ·
              {{ WATCH_PARTS_MAP[task[0]].name }}
            </div>
            <div v-else>点选模型，或用下方部件名称作答。</div>
          </template>
          <template v-else
            ><strong>答对 {{ questions.length - mistakes.length }} / {{ questions.length }} 题</strong>
            <div>
              {{
                mistakes.length
                  ? '建议复习 ' + mistakes.map((q) => WATCH_PARTS_MAP[q[0]].name).join('、')
                  : '全部答对，试试独立复述各部件的作用。'
              }}
            </div>
          </template>
          <div class="actions">
            <button @click="reset">退出</button>
            <button v-if="answer" class="primary" @click="question(test + 1)">
              {{ test + 1 === questions.length ? '看成绩' : '下一题' }}
            </button>
            <button v-else-if="!task" class="primary" @click="startTest(!!mistakes.length)">
              {{ mistakes.length ? '重练错题' : '再练一组' }}
            </button>
          </div>
        </div>
        <div v-if="status === 'ready' && test < 0 && (guide < 0 || guide === 6)" class="drive">
          <button @click="drive('rotor')">拨动自动陀</button>
          <template v-if="guide < 0"
            ><button :aria-pressed="view.running && view.demo === 'wind'" @click="drive('wind')">
              旋冠上链</button
            ><button :aria-pressed="view.running && view.demo === 'time'" @click="drive('time')">
              拉冠调时
            </button></template
          >
        </div>
        <div class="note" v-if="actionNote && part" aria-live="polite">{{ actionNote }}</div>
        <div v-if="view.mode === 'movement' && !part && test < 0" class="note">
          右上方圆盘是发条盒，金色轮系传递动力。擒纵机构配合摆轮与游丝，按节奏释放能量。<small
            >擒纵机构未单独建模。</small
          >
        </div>
        <div v-if="part" :key="part.id" class="info">
          <div class="row">
            <strong>{{ part.name }}</strong>
            <button
              v-if="status === 'ready' && test < 0 && !view.running"
              :aria-pressed="view.solo"
              @click="toggleSolo"
            >
              {{ view.solo ? '恢复整组' : '单独看' }}
            </button>
            <button @click="jump">读正文 ↓</button>
            <button v-if="test < 0" aria-label="取消选中" @click="pick(part.id)">×</button>
          </div>
          <div>{{ part.summary }}</div>

          <details v-if="photo" :key="photo[0]">
            <summary>看实拍对照</summary>
            <img
              loading="lazy"
              :src="withBase('/images/general/' + photo[0] + '.jpg')"
              :alt="photo[1]"
            /><small>{{ photo[1] }}</small>
          </details>
          <details :key="part.id">
            <summary>常用称呼与业务观察</summary>
            {{ part.alias }}<br />{{ part.relationNote }}<br />{{ part.businessTip }}
          </details>
        </div>
        <template v-if="test < 0 || (task && !answer)">
          <div v-for="group in ['exterior', 'interior']" :key="group" class="parts">
            <small>{{ group === 'exterior' ? '外部结构' : '机芯内部' }}</small>
            <div>
              <button
                v-for="p in WATCH_PARTS.filter((p) => p.category === group)"
                :key="p.id"
                :aria-pressed="p.id === view.part"
                @click="pick(p.id)"
              >
                {{ p.name }}
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>
    <footer>通用教学模型 · 分层顺序用于观察。轮系、上链与调时为简化示意，慢放为 0.2 倍速。</footer>
  </section>
</template>
<style scoped>
.lab {
  --line: var(--vp-c-divider);
  --ink: var(--vp-c-text-1);
  --blue: var(--vp-c-brand-1);
  --light: var(--vp-c-default-soft);
  container-type: inline-size;
  background: var(--vp-c-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  outline: none;
  font-size: 15px;
  line-height: 1.6;
  scroll-margin-top: 80px;
}
#watch-structure-viewer {
  max-width: none;
}
.lab.full {
  position: fixed;
  width: 100%;
  inset: 0;
  z-index: 1900;
  border: 0;
  border-radius: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom)
    env(safe-area-inset-left);
}
.lab header,
.row,
.tools,
.actions,
.drive,
.tabs,
.range {
  display: flex;
  align-items: center;
  gap: 6px;
}
.lab header {
  padding: 12px 15px;
  border-bottom: 1px solid var(--line);
}
.lab header div,
.row strong {
  margin-right: auto;
}
.lab header strong,
.lesson strong {
  font-size: 1.15em;
  display: block;
  letter-spacing: 0.04em;
}
.lab small {
  display: block;
  font-size: 13px;
  color: var(--vp-c-text-2);
  letter-spacing: 0.04em;
}
.lab button,
.lab select {
  font: inherit;
  font-size: 14px;
  line-height: 1.3;
  color: var(--ink);
  min-height: 38px;
  padding: 6px 9px;
  border-radius: 9px;
  background: var(--light);
  cursor: pointer;
  white-space: nowrap;
}
.lab select {
  appearance: auto;
  max-width: 100%;
  background: var(--vp-c-bg);
}
.lab button:hover,
.lab button[aria-pressed='true'] {
  color: var(--blue);
  background: var(--vp-c-brand-soft);
}
.lab button:disabled {
  opacity: 0.4;
  cursor: default;
}
.lab .primary,
.lab .tabs button[aria-pressed='true'] {
  background: #244f70;
  color: #fff;
}
.lab .expand {
  border: 1px solid var(--line);
  background: transparent;
}
.viewer,
.side {
  min-width: 0;
}
.tabs {
  gap: 2px;
  padding: 7px;
}
.tabs button,
.actions button,
.drive button {
  flex: 1;
  padding-inline: 3px;
}
.tabs button,
.drive button,
.tools button {
  background: none;
}
.stage {
  height: clamp(355px, 55svh, 540px);
  position: relative;
  overflow: hidden;
  background: radial-gradient(ellipse at 48% 38%, #354962, #1a2a3e 56%, #0f1b2c);
  color: #eef6ff;
  isolation: isolate;
}
.host,
.host :deep(canvas),
.overlay,
.leaders {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.overlay {
  display: grid;
  align-content: center;
  text-align: center;
  gap: 10px;
  justify-items: center;
}
.overlay div {
  width: 70%;
  border-radius: 100%;
  background: #34506a;
  padding: 4px;
}
.lab .overlay button {
  color: white;
  background: #477194;
}
.leaders,
.hint {
  pointer-events: none;
}
.leaders line {
  stroke: #f4deb0;
  stroke-width: 1;
  opacity: 0.84;
}
.leaders circle {
  stroke: #263649;
  fill: #ffdd98;
}
.lab .pin {
  position: absolute;
  width: 64px;
  min-height: 32px;
  padding: 3px 0;
  font-size: 13px;
  border: 1px solid #ffffff36;
  background: #111f31ed;
  color: #ffebc6;
  border-radius: 7px;
}
.lab .pin:hover {
  background: #375779;
  color: white;
}
.hint {
  position: absolute;
  inset: auto 0 5px;
  text-align: center;
  color: #e3e9f1;
  font-size: 12px;
  text-shadow: 0 0 4px #000;
}
.tools,
.range {
  padding: 6px 10px;
  justify-content: space-between;
  gap: 1px;
  border-bottom: 1px solid var(--line);
}
.tools button,
.tools select {
  padding-inline: 5px;
  font-size: 13px;
}
.range {
  min-height: 45px;
  gap: 12px;
  font-size: 14px;
}
.range input {
  flex: 1;
  min-width: 0;
  width: 0;
  accent-color: var(--blue);
  height: 25px;
}
.range span {
  font-variant-numeric: tabular-nums;
  text-align: right;
  min-width: 42px;
}
.side {
  padding: 14px;
}
.lesson,
.info {
  font-size: 15px;
}
.note {
  padding: 10px 12px;
  background: var(--light);
  border-radius: 8px;
  margin-top: 8px;
  grid-column: 1/-1;
}
.host {
  scroll-margin-top: 58px;
}
.lesson {
  border-left: 3px solid var(--blue);
  padding-left: 12px;
}
.lesson strong,
.info .row {
  margin-bottom: 5px;
}
.lesson .actions,
.info,
.parts,
.drive {
  margin-top: 10px;
}
.lab .drive button {
  font-size: 14px;
  color: var(--blue);
}
.info {
  border-block: 1px solid var(--line);
  padding: 10px 0;
}
.info details {
  margin: 8px 0;
}
.info summary {
  cursor: pointer;
  color: var(--blue);
  font-weight: 500;
}
.info img {
  border-radius: 10px;
  max-height: 310px;
  object-fit: contain;
  margin: 8px auto;
}
.parts > div {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
  margin-top: 5px;
}
.parts button {
  padding-inline: 0;
}

.lab footer {
  font-size: 13px;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--line);
  padding: 10px 14px;
}
.full .stage {
  height: clamp(300px, 54dvh, 850px);
}
@container (max-width:340px) {
  .lab button,
  .lab select {
    font-size: 13px;
    padding-inline: 3px;
  }
  .lab header,
  .side {
    padding: 9px;
  }
  .tools {
    padding-inline: 5px;
  }
  .lab .drive button {
    font-size: 13px;
  }
}
@container (min-width:860px) {
  .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(302px, 30%);
  }
  .side {
    display: flex;
    flex-direction: column;
    border-left: 1px solid var(--line);
    padding: 18px;
    overflow: auto;
    max-height: calc(100dvh - 125px);
  }
  .stage,
  .full .stage {
    height: clamp(315px, calc(100dvh - 262px), 1200px);
  }
  .tools {
    justify-content: center;
    gap: 18px;
  }
  .tools button,
  .tools select {
    font-size: 15px;
    padding-inline: 15px;
  }
  .side > :not(.info) {
    flex: none;
  }
  .side .info {
    min-height: 110px;
    overflow-y: auto;
    scrollbar-gutter: stable;
  }
  .parts {
    margin-top: 14px;
  }
}
@container (min-width:520px) and (max-width:859px) {
  .lab:not(.full) .stage {
    height: clamp(440px, 58vh, 620px);
  }

  .lab:not(.full) .side {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 14px;
  }
  .lab:not(.full) .lesson,
  .lab:not(.full) .info {
    grid-column: 1/-1;
  }
  .lab:not(.full) .drive {
    margin-top: 0;
  }
}
/* Keep the part picker above variable-length explanations, including
   when the desktop article column is too narrow for the sidebar. */
@media (min-width: 960px) {
  .side:not(.practicing) > .lesson,
  .side > .note,
  .side > .info {
    order: 1;
  }
  .side:not(.practicing) > .lesson {
    margin-top: 14px;
  }
}
@media (orientation: landscape) and (max-height: 550px) {
  .full .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 270px;
  }
  .full .stage {
    height: calc(100dvh - 164px);
    min-height: 185px;
  }
  .full .side {
    max-height: calc(100dvh - 56px);
    overflow: auto;
    padding: 8px;
  }
  .full header {
    padding: 5px 12px;
  }
  .full header small {
    display: none;
  }
  .full .tools,
  .full .tabs {
    padding-block: 2px;
  }
}
</style>
