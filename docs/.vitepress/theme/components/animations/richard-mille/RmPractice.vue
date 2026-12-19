<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import RmPhoto from './RmPhoto.vue'
import { allIds, clues, detail, labIds, landmark, point, root, type Target } from './comparison'
import { richardMille } from './study'
import { groups, related, groupPath } from './groups'
import '../patek/reader.css'

// The first choice is correct. Shuffle on starting a question, never during SSR.
type Drill = [find: string, question: string, answer: string, other: string, reason: string]
const bank: Record<string, Drill> = {
  '07-01': [
    '中央实心饰片',
    '调时前要怎样操作？',
    '拔出表冠',
    '按右下选择键',
    '右下方没有独立按键，采用拔拉式表冠。',
  ],
  '07-04': [
    '4 点位选择键',
    '要切换到 H 档，先用哪个部件？',
    '4 点选择键',
    '拔拉表冠',
    '按键切档后看 6 点方向的竖排字母。',
  ],
  '011': [
    '浅色斜切计时按把',
    '计时运行中按右下键会怎样？',
    '从零重新计时',
    '定格追针',
    '这是飞返计时，右下按把可在运行中重新起计。',
  ],
  '11-03': [
    '带黄色胶圈的表冠',
    '如何在计时中立即开始下一段？',
    '按 4 点飞返键',
    '按 10 点追针键',
    '右下按把控制飞返，左上没有追针键。',
  ],
  '11-05': ['左侧 GMT 快调键', '9 点按键调整什么？', '第二时区', '月份', '第二时区由中央箭头指示。'],
  '035': [
    '红字 RM035 小牌',
    '图中 8 颗螺丝的标准款怎样上链？',
    '手动上链',
    '自动上链',
    '标准款是合金密底。部分陶瓷限量款改为透底，仍为手动。',
  ],
  '35-01': [
    '末尾为 01 的 RAFA 铭牌',
    '这款表翻到背面能看到什么？',
    '碳纤维密底',
    '扇形自动陀',
    'RMUL3 是手动上链机芯。',
  ],
  '35-02': [
    '末尾为 02 的 RAFA 铭牌',
    '谁可以调节可变几何摆陀的配重？',
    '制表师',
    '佩戴者按运动键',
    '这款没有运动键，调节配重需要打开底盖。',
  ],
  '35-03': [
    '6 点 OFF / ON 状态牌',
    '按 7 点键切到 OFF 后会怎样？',
    '暂停自动上链',
    '停止走时',
    '两片配重展开，机芯仍可靠已有动力运行。',
  ],
  '055': [
    '白色对称表壳内的留空',
    '这款透底表如何上链？',
    '手动旋转表冠',
    '摆腕自动上链',
    '背面能看到机芯，找不到自动陀。',
  ],
  '61-01': [
    '靠下的彩色横桥',
    '透底内有没有自动摆陀？',
    '没有，手动上链',
    '有，可切换运动模式',
    '两道横桥位于正面，翻到表背也看不到自动陀。',
  ],
  '65-01': [
    '11 点日期窗',
    '计时中要读一个分段，按哪里？',
    '10 点追针键',
    '4 点归零键',
    '10 点定格蓝针，主针继续计时。',
  ],
  '67-01': [
    '5 点日期窗',
    '拉到 D 档后转动表冠会怎样？',
    '调整日期',
    '调整时分',
    '右上档位指示 D 对应右下日期窗。',
  ],
  '67-02': ['彩绘交叉桥板', '拉出表冠进入什么状态？', '调时', '快调日期', '没有日期窗，也省去了日期档。'],
  '72-01': ['7 点日期窗', '哪一侧的按把用于飞返？', '右下方', '左上方', '右下按把可在计时中归零重启。'],
}
const props = defineProps<{ group?: string }>()
const ids = props.group ? groups[props.group].ids : allIds
const titles = ['正面认型号', '局部认型号', '找不同', '功能判断']
type Task = { id: string; kind: number }
type Stats = { total: number; correct: number; missed: string[] }
const key = 'rm-practice-v1'
const stats = ref<Stats>({ total: 0, correct: 0, missed: [] })
const persistent = ref(true)
const signature = (t: Task) => t.id + '/' + t.kind
const wrong = computed(() =>
  stats.value.missed
    .map((token) => {
      const [id, kind] = token.split('/')
      return { id, kind: Number(kind) }
    })
    .filter((t) => ids.includes(t.id) && titles[t.kind]),
)
onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (
      saved &&
      Array.isArray(saved.missed) &&
      Number.isInteger(saved.total) &&
      Number.isInteger(saved.correct)
    )
      stats.value = saved
  } catch {
    persistent.value = false
  }
})
const round = ref<Task[]>([]),
  index = ref(0),
  score = ref(0),
  attempted = ref(false)
const options = ref<string[]>([]),
  shown = ref<string[]>([]),
  answer = ref(''),
  correct = ref('')
const now = computed(() => round.value[index.value])
const item = computed(() => bank[now.value.id])
const darkCase = computed(() => props.group === 'carbon')
const box = ref<HTMLElement>()
const shuffle = <T,>(list: T[]) => {
  const copy = list.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
function start(review = false) {
  const kinds = shuffle([0, 1, 2, 3])
  const models = shuffle(ids)
  round.value = review
    ? shuffle(wrong.value)
    : Array.from({ length: props.group ? 4 : ids.length }, (_, i) => ({
        id: models[i % models.length],
        kind: kinds[i % 4],
      }))
  score.value = index.value = 0
  prepare()
}
const spots = ref<{ pos: Target; number: string }[][]>([])
function prepare() {
  answer.value = ''
  attempted.value = false
  if (!now.value) return
  const { id, kind } = now.value
  const pool = props.group ? ids : related([id])[0]?.ids || ids
  const other = pool.includes(richardMille.match[id][0])
    ? richardMille.match[id][0]
    : shuffle(pool.filter((o) => o !== id))[0]
  shown.value = kind === 2 ? shuffle([id, other]) : [id]
  if (kind === 2) {
    spots.value = shown.value.map((name, i) => {
      const location = point(name, landmark[name], darkCase.value)!
      const [far] = richardMille.dials[name].points
        .map((_, n) => point(name, n, darkCase.value)!)
        .sort((a, b) => distance(b, location) - distance(a, location))
      return shuffle([location, far]).map((pos, j) => {
        const number = String(i * 2 + j + 1)
        if (name === id && pos === location) correct.value = number
        return { pos, number }
      })
    })
  } else if (kind === 3) {
    options.value = shuffle(item.value.slice(2, 4))
    correct.value = item.value[2]
  } else {
    options.value = shuffle([id, ...shuffle(pool.filter((o) => o !== id)).slice(0, 3)]).map((o) => 'RM ' + o)
    correct.value = 'RM ' + id
  }
}
function distance([x, y]: Target, [a, b]: Target) {
  return Math.hypot(x - a, y - b)
}
function check(value: string) {
  if (answer.value) return
  answer.value = value
  const ok = value === correct.value
  const token = signature(now.value)
  if (!attempted.value) {
    stats.value.total++
    if (ok) {
      score.value++
      stats.value.correct++
    }
    if (ok) stats.value.missed = stats.value.missed.filter((x) => x !== token)
    else if (!stats.value.missed.includes(token)) stats.value.missed.push(token)
    attempted.value = true
    try {
      localStorage.setItem(key, JSON.stringify(stats.value))
    } catch {
      persistent.value = false
    }
  }
}
function next() {
  index.value++
  prepare()
  if (box.value && box.value.getBoundingClientRect().top < 65) box.value.scrollIntoView({ block: 'start' })
}
</script>
<template>
  <section ref="box" class="pp-lab pp-stack rm-practice" aria-label="识图练习">
    <div class="pp-between">
      <b>{{ group ? '本组练习' : '15 款混合练习' }}</b><small v-if="stats.total"
        >累计首答 {{ stats.correct }} / {{ stats.total }} ·
        {{ Math.round((stats.correct / stats.total) * 100) }}%</small
      >
    </div>
    <template v-if="!now">
      <div v-if="round.length" class="pp-note">
        这轮首答正确 {{ score }} / {{ round.length }}，正确率
        {{ Math.round((score / round.length) * 100) }}%。
      </div>
      <div v-else>练习包括正面认型号、局部识图、找不同和功能判断。每轮 {{ group ? 4 : ids.length }} 题。</div>
      <div class="pp-row">
        <button @click="start()">{{ round.length ? '再练一轮' : '开始练习' }}</button><button
          v-if="wrong.length"
          @click="start(true)"
        >
          复习错题（{{ wrong.length }}）
        </button>
      </div>
      <small
        >{{
          persistent ? '成绩和错题只保存在当前浏览器。' : '当前浏览器无法保存成绩。'
        }}当场重试不计分，下次首答正确后移出错题。</small
      >
    </template>
    <template v-else>
      <div class="pp-between">
        <b>{{ index + 1 }} / {{ round.length }} · {{ titles[now.kind] }}</b
        ><button @click="round = []">结束练习</button>
      </div>
      <strong>{{
        now.kind === 2 ? '点出' + item[0] + '所在的编号。' : now.kind === 3 ? item[1] : '图中是哪款表？'
      }}</strong>
      <div class="quiz" :class="{ 'pp-pair': now.kind === 2 }">
        <RmPhoto
          v-for="(id, i) in shown"
          :key="id"
          :model="id"
          :focus="now.kind === 1 ? landmark[id] : undefined"
          :dark-case="darkCase"
          alt="识图题照片"
          hide-mark
        >
          <template v-if="now.kind === 2">
            <button
              v-for="spot in spots[i]"
              :key="spot.number"
              class="pp-pin spot"
              :class="{ below: spot.pos[1] < 60 }"
              :style="{ left: spot.pos[0] / 2 + '%', top: spot.pos[1] / 1.74 + '%' }"
              :disabled="!!answer"
              :aria-pressed="answer === spot.number"
              @click="check(spot.number)"
            >
              <span>{{ spot.number }}</span>
            </button>
          </template>
        </RmPhoto>
      </div>
      <div v-if="now.kind !== 2" class="pp-pair">
        <button
          v-for="option in options"
          :key="option"
          :disabled="!!answer"
          :aria-pressed="answer === option"
          @click="check(option)"
        >
          {{ option }}
        </button>
      </div>
      <template v-if="answer">
        <div class="pp-note" role="status">
          <strong
            >{{ answer === correct ? '答对了' : '再看这里' }} ·
            {{ now.kind === 2 ? '位置 ' + correct : correct }}</strong
          >
          <div class="evidence">
            <RmPhoto :model="now.id" :focus="landmark[now.id]" :dark-case="darkCase" />
            <div>RM {{ now.id }}<br />{{ clues[now.id] }}。</div>
          </div>
          <div>{{ item[4] }}</div>
          <a
            :href="
              withBase(detail(now.id) + (now.kind === 3 && labIds.includes(now.id) ? '#rm-lab' : '#rm-dial'))
            "
            >回单表核对</a
          >
          <a v-if="!group && related([now.id]).length" :href="withBase(groupPath(related([now.id])[0]))">
            · 查看对比</a
          >
        </div>
        <div class="pp-row">
          <button v-if="answer !== correct" @click="answer = ''">重试这题</button
          ><button @click="next">{{ index + 1 === round.length ? '查看成绩' : '下一题 →' }}</button>
        </div>
      </template>
    </template>
    <a v-if="group && !now" :href="withBase(root + 'comparisons/#rm-quiz')">去练全部 15 款 →</a>
  </section>
</template>
<style scoped>
.rm-practice {
  scroll-margin-top: 90px;
}
.quiz {
  width: 100%;
  max-width: 310px;
  margin: auto;
}
.quiz.pp-pair {
  max-width: 640px;
  gap: 6px;
}
.rm-practice .spot {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  display: grid;
  place-content: center;
  background: none;
  color: white;
  font-size: 15px;
  font-weight: bold;
}
.rm-practice .spot[aria-pressed='true'] {
  opacity: 1;
  color: white;
  background: none;
}
.spot::after {
  content: '';
  display: block;
  position: absolute;
  inset: 24%;
  border-radius: 50%;
  border: 2px solid #ffd056;
  box-shadow: 0 0 0 1px #523a13;
}
.spot span {
  position: absolute;
  bottom: 66%;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 50%;
  width: 20px;
  line-height: 20px;
  background: #173e58;
  color: white;
  z-index: 1;
  box-shadow: 0 0 0 1px white;
}
.spot.below span {
  top: 66%;
  bottom: auto;
}
.spot[aria-pressed='true'] span {
  background: #854c11;
}
.evidence {
  display: grid;
  grid-template-columns: minmax(90px, 36%) 1fr;
  align-items: center;
  gap: 10px;
  margin: 8px 0;
  max-width: 560px;
}
</style>
