<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { study, series, type StudyCatalog } from './modelStudy'
import { type Spot } from './nautilus5990'
import { dials as patekDials, framing } from './dials'
import Photo from './Photo.vue'
import './reader.css'

const { model, catalog } = defineProps<{ model: string; catalog?: StudyCatalog }>()
const dials = catalog?.dials ?? patekDials
const flagship = model === '5990'
const { angles, pairs, models, quiz, second, order } = study(model, catalog)
// Keep short angle labels together. Patek close-ups follow the five standard views.
const angleButtons = angles.map((v, i) => ({ name: v.name, i }))
const compact = catalog && angles.length === 6 && angles.every((angle) => angle.name.length <= 2)
const angleRows = angles.length > 5 && !compact ? [angleButtons.slice(0, 5), angleButtons.slice(5)] : [angleButtons]
const tabs = ['看部位', '对比 ' + models[1].toUpperCase(), '识图练习']
const mode = ref(0)
const angle = ref(0)
const active = ref(-1)
const pins = ref(true)
const pair = ref(0)
const compare = computed(() => pairs[pair.value])

const steps = angles.flatMap((view, a) => view.spots.map((spot, i) => ({ a, i, spot })))
const start = computed(() => steps.findIndex((s) => s.a === angle.value))
const position = computed(() => start.value + Math.max(active.value, 0))
const current = computed(() => angles[angle.value])
const spot = computed(() => current.value.spots[active.value])

function openAngle(a: number, i = -1) {
  angle.value = a
  active.value = i
  pins.value = true
}
function go(n: number) {
  const step = steps[n]
  openAngle(step.a, step.i)
}
function frame(target?: Spot) {
  const [, x, y, z] = target ?? ['', 150, 120, 1]
  return { transform: `scale(${z}) translate(${50 - x / 3}%,${50 - y / 2.4}%)` }
}
const question = ref(0)
const choice = ref(-1)
const rounds = flagship
  ? [
      {
        title: '找部位',
        ask: '哪一个编号对应家乡昼夜窗？',
        correct: 3,
        why: '3 点内侧的 HOME 窗显示家乡昼夜。',
      },
      {
        title: '认功能',
        ask: '图中的副盘用来读什么？',
        options: ['当地日期', '计时分钟', '家乡时间'],
        correct: 0,
        why: '刻度从 1 到 31。这是 12 点的指针日历。',
      },
      {
        title: '猜型号',
        ask: '只看这块左侧护耳，对应哪一款？',
        options: ['5990', '5980'],
        correct: 1,
        why: '这张图里护耳完整。5990 左边会分成两枚快调键。',
      },
      {
        title: '辨区别',
        ask: '哪一边是 5990 的计时盘？',
        options: ['左边', '右边'],
        correct: 1,
        why: '右侧只有一根计时分针。左侧的 5980 是同轴双针。',
      },
    ]
  : quiz
const task = computed(() => rounds[question.value])
const passed = computed(() => choice.value === task.value.correct)
function next() {
  question.value = (question.value + 1) % rounds.length
  choice.value = -1
}
const showPins = computed(() => (mode.value === 2 ? question.value === 0 : pins.value && !spot.value))
const view = computed(() => (mode.value === 2 ? angles[0] : current.value))
const focus = computed(() =>
  mode.value === 2 ? (question.value === 1 ? angles[0].spots[flagship ? 0 : second] : undefined) : spot.value,
)
function switchMode(i: number) {
  mode.value = i
  if (i === 2) {
    question.value = 0
    choice.value = -1
  }
}
function zoom(id: string, group: number) {
  const [x, y, z] = dials[id].crop
  if (catalog && group) {
    const [a, b] = dials[id].points[group - 1]
    return [x + (a / 2 - 50) / z, y + (b / 1.74 - 50) / z, z * 2]
  }
  const item = pairs[group]
  return [x + (item.x - 50) / z, y + (item.y - 50) / z, z * item.z]
}
</script>
<template>
  <section :id="catalog?.anchor ?? (catalog ? 'rm-dial' : 'pp-dial')" class="pp-lab atlas" :aria-label="model + ' 多角度识表'">
    <div class="pp-between heading">
      <strong>{{ dials[model].code }}</strong><small
        >{{ catalog?.brand ?? series(model).toUpperCase() }} · 视觉图鉴</small
      >
    </div>
    <div class="pp-nav">
      <button v-for="(name, i) in tabs" :key="name" :aria-pressed="mode === i" @click="switchMode(i)">
        {{ name }}
      </button>
    </div>
    <template v-if="mode === 1">
      <div class="pp-row">
        <button v-for="(item, i) in pairs" :key="item.name" :aria-pressed="pair === i" @click="pair = i">
          {{ item.name }}
        </button>
      </div>
      <div class="pp-pair comparison">
        <div v-for="(id, i) in models" :key="id">
          <b>{{ dials[id].code }}</b>
          <Photo :src="dials[id].src" :label="dials[id].code" :focus="zoom(id, pair)" />
          {{ compare.notes[i] }}
        </div>
      </div>
      <small>两图按部位对齐，尺寸比例仅供示意。点照片放大。</small>
    </template>
    <div v-else class="pp-split study">
      <div>
        <div v-if="mode === 2" class="question">
          <small>{{ question + 1 }} / {{ rounds.length }}　{{ task.title }}</small
          ><strong>{{ task.ask }}</strong>
        </div>
        <div v-if="mode === 2 && question >= 2" :class="{ 'pp-pair': question === 3 }">
          <div
            v-for="id in flagship
              ? question === 2
                ? ['5980']
                : ['5980', '5990']
              : question === 2
                ? [order[1]]
                : order"
            :key="id"
            class="quizPic"
          >
            <img
              loading="lazy"
              data-no-zoom
              :src="withBase(catalog?.quizBack?.[id] ?? dials[id].src)"
              alt="待辨认的腕表细节"
              :style="catalog?.quizBack ? {} : framing(flagship ? zoom(id, question - 1) : dials[id].crop)"
            />
          </div>
        </div>
        <div v-else class="stage" :class="{ front: !flagship && (mode === 2 || angle === 0) }">
          <div :key="view.file" class="lens" :style="frame(focus)">
            <img
              loading="lazy"
              :src="withBase(flagship ? '/images/brands/patek-philippe/study/' + view.file : view.file)"
              :alt="model + ' ' + view.name"
              :style="
                !flagship && (mode === 2 || angle === 0)
                  ? framing(dials[model].crop)
                  : { transform: 'rotate(' + (view.side ? -90 : 0) + 'deg) scale(' + view.scale + ')' }
              "
            />
          </div>
          <template v-if="showPins">
            <button
              v-for="([name, x, y], i) in view.spots"
              :key="name"
              class="pp-pin"
              :aria-label="mode === 2 ? '位置 ' + (i + 1) : name"
              :class="{ picked: mode === 2 && choice === i }"
              :style="{ left: x / 3 + '%', top: y / 2.4 + '%' }"
              @click="mode === 2 ? (choice = i) : (active = i)"
            >
              <span>{{ i + 1 }}</span>
            </button>
          </template>
          <button v-if="mode === 0" class="restore" @click="spot ? (active = -1) : (pins = !pins)">
            {{ spot ? '↙ 全貌' : pins ? '隐藏标注' : '显示标注' }}
          </button>
        </div>
        <template v-if="mode === 0">
          <div
            v-for="row in angleRows"
            :key="row[0].i"
            class="angles"
            :style="{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }"
          >
            <button v-for="{ name, i } in row" :key="i" :aria-pressed="i === angle" @click="openAngle(i)">
              {{ name }}
            </button>
          </div>
        </template>
      </div>
      <div v-if="mode === 0" class="pp-stack info">
        <div class="options">
          <button
            v-for="([name], i) in view.spots"
            :key="name"
            :aria-pressed="i === active"
            @click="active = i"
          >
            <span>{{ i + 1 }}</span>{{ name }}
          </button>
        </div>
        <div aria-live="polite" class="pp-note">
          <template v-if="spot">
            <b>{{ spot[0] }} · {{ spot[4] }}</b>
            <div>{{ spot[5] }}</div>
            <small>{{ spot[6] }}</small>
          </template>
          <template v-else>
            <b>{{ view.name }} · {{ view.spots.length }} 处观察点</b>
            <div>
              {{ view.intro }}
            </div>
          </template>
        </div>
        <button v-if="!spot" class="begin" @click="go(start)">从{{ view.name }}开始观察　›</button>
        <div v-else class="pager">
          <button :disabled="position <= 0" @click="go(position - 1)">‹ 上一处</button>
          <small>{{ position + 1 }} / {{ steps.length }}</small>
          <button @click="go((position + 1) % steps.length)">
            {{ position === steps.length - 1 ? '从头看' : '下一处 ›' }}
          </button>
        </div>
      </div>
      <div v-else class="pp-stack">
        <div v-if="task.options" class="pp-row">
          <button
            v-for="(label, i) in task.options"
            :key="label"
            :aria-pressed="choice === i"
            @click="choice = i"
          >
            {{ label }}
          </button>
        </div>
        <div aria-live="polite" class="pp-note">
          {{
            choice < 0
              ? question === 0
                ? '点图上的编号作答。'
                : '根据上图选择答案。'
              : passed
                ? '答对了。' + task.why
                : '再试试。' +
                  (question === 0 && flagship ? '找一找 HOME 字样。' : '再看一遍标记的位置和周围细节。')
          }}
        </div>
        <button v-if="passed" @click="next">
          {{ question === rounds.length - 1 ? '完成 · 再练一次' : '下一题 ›' }}
        </button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.atlas {
  scroll-margin-top: 82px;
}
.atlas button.begin {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}
.heading {
  margin-bottom: 12px;
}
.heading strong {
  font-size: 1.12em;
  letter-spacing: 0.03em;
}
.heading small {
  letter-spacing: 0.055em;
}
.stage,
.quizPic {
  position: relative;
  overflow: hidden;
  aspect-ratio: 5/4;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 12px;
  box-shadow: 0 0 0 1px var(--vp-c-divider);
}
.stage.front,
.quizPic {
  aspect-ratio: 200/174;
}
.lens {
  position: absolute;
  inset: 0;
  transition: transform 0.42s cubic-bezier(0.22, 0.75, 0.26, 1);
  animation: appear 0.25s ease;
}
@keyframes appear {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 1;
  }
}
.atlas :is(.lens, .quizPic) img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: contain;
  margin: 0;
  border-radius: 0;
  box-shadow: none;
}
.atlas .pp-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: clamp(33px, 11cqw, 44px);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  touch-action: manipulation;
}
.pp-pin span,
.options span {
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: inline-grid;
  place-items: center;
  background: #fff;
  color: #244c70;
  font-size: 14px;
  font-weight: 650;
  line-height: 1;
}
.pp-pin span {
  border: 1px solid #345477;
  box-shadow: 0 1px 6px #0005;
}
.pp-pin.picked span {
  background: #214d74;
  color: #fff;
  outline: 2px solid #fff;
}
.atlas button.restore {
  position: absolute;
  right: 6px;
  bottom: 6px;
  min-height: 36px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.angles,
.options,
.pager {
  display: grid;
  gap: 5px;
}
.angles {
  margin-top: 9px;
}
.atlas .angles button {
  padding: 6px 1px;
}
.options {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.atlas .options button {
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  padding: 6px 8px;
}
.options span {
  flex: none;
}
.pp-note b {
  color: var(--vp-c-brand-1);
}
.pp-note div {
  margin-top: 4px;
}
.pp-note small {
  margin-top: 7px;
  padding-top: 7px;
  border-top: 1px solid var(--vp-c-divider);
}
.pager {
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
}
.comparison {
  margin: 12px 0;
  font-size: 0.94em;
}
.comparison .pp-photo {
  margin: 6px 0;
}
.question {
  margin-bottom: 10px;
}
@container (min-width:640px) {
  .atlas .study {
    align-items: start;
    grid-template-columns: 1.1fr 1fr;
    gap: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .lens {
    animation: none;
    transition: none;
  }
}
</style>
