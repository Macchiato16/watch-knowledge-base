import { computed, ref } from 'vue'
import { clock, useChronograph } from '../functions/useChronograph'

export const models = {
  '65-01': { case: '#aa855e', trim: '#e55e56', photo: ['左侧', '表冠', '左侧'] },
  '011': { case: '#c18c6a', trim: '#dd4441', photo: ['壳侧', '背透', '壳侧'] },
  '11-03': { case: '#cc9267', trim: '#c6ce53', photo: ['壳侧', '背透', '壳侧'] },
  '11-05': { case: '#747d84', trim: '#ed883e', photo: ['右侧', '左侧', '盘面', '右侧'] },
  '72-01': { case: '#c48764', trim: '#e5ab74', photo: ['按把', '档位', '小齿轮'] },
  '07-04': { case: '#ec9777', trim: '#4dd8d5', photo: ['选择键'] },
  '67-01': { case: '#9ca3a9', trim: '#c5c9d0', photo: ['档位'] },
}
export type Model = keyof typeof models
export const reading = (s: number) => clock(s) + '.' + (Math.floor(s * 10) % 10)
export function useLesson(id: Model) {
  const split = id === '65-01',
    gmt = id === '11-05',
    lifestyle = id === '72-01'
  const annual = id === '011' || id.startsWith('11-')
  const neutral = id === '07-04'
  const chrono = split || annual || lifestyle
  const race = split ? '双秒追针' : '飞返计时'
  const topics = [
    ...(chrono ? [race] : []),
    ...(gmt ? ['第二时区'] : []),
    ...(annual ? ['年历换月'] : []),
    '表冠档位',
    ...(split ? ['快速上链'] : []),
    ...(lifestyle ? ['小齿轮'] : []),
  ]
  const topic = ref(topics[0])
  const { elapsed, running, lastLap, play, flyback, reset } = useChronograph()
  const held = ref<number>()
  const turns = ref(0),
    pushes = ref(0),
    gear = ref(0),
    spins = ref(0)
  const minutes = ref(610),
    offset = ref(6)
  const time = computed(() => clock((minutes.value % 1440) * 60).slice(0, 5))
  const away = computed(() => minutes.value + offset.value * 60)
  const gears = neutral ? ['W', 'N', 'H'] : ['W', 'D', 'H']
  const gearLabel = computed(() => ['手动上链', neutral ? '空档' : '快调日期', '调时'][gear.value])
  const day = ref(annual ? 30 : 15),
    month = ref(4)
  const feedback = ref('')
  const warning = ref(false)
  const practice = ref<Record<string, number>>({})
  const progress = computed(() => practice.value[topic.value] ?? 0)
  const steps: Record<string, string[]> = {
    双秒追针: ['按右上键启动双针', '按左上键定格蓝针', '再按左上键追回', '按右上键暂停', '按右下键归零'],
    飞返计时: ['按右上键启动', '计时中按右下键飞返', '按右上键暂停', '按右下键归零'],
    第二时区: ['按左侧 GMT 键调快一小时', '沿外缘读橙色箭头，核对第二时区'],
    年历换月: ['从 4 月 30 日走一天', '试试 5 月 30 日，再走一天', '查看 2 月底的人工校正'],
    表冠档位: [
      neutral ? '按右下键切到 H 档' : split ? '按表冠中央键切到 H 档' : '点表冠逐档拉到 H 档',
      '旋转表冠让分针前进',
      '返回 W 档',
    ],
    快速上链: ['按左下键补充动力', '连续按压，观察进度条'],
    小齿轮: ['按右上键启动，看小齿轮接合', '按右上键暂停，观察分离'],
  }
  function select(name: string) {
    topic.value = name
    feedback.value = ''
    warning.value = false
  }
  function note(message: string, bad = false) {
    feedback.value = message
    warning.value = bad
  }
  function mark(name: string, step: number) {
    if ((practice.value[name] ?? 0) === step) practice.value[name] = step + 1
  }
  function timing() {
    if (topic.value !== '小齿轮') select(race)
  }
  function start() {
    timing()
    play()
    mark(race, running.value ? 0 : split ? 3 : 2)
    if (topic.value === '小齿轮') mark('小齿轮', running.value ? 0 : 1)
    note(running.value ? '计时开始，看中央长针。' : '计时暂停，小秒仍走动。')
  }
  function zero() {
    timing()
    if (split && running.value) return note('追针款没有飞返。先按右上键暂停，再归零。', true)
    if (running.value) {
      flyback()
      mark(race, 1)
      note('上一段已记录，计时从零继续。')
    } else {
      reset()
      held.value = undefined
      mark(race, split ? 4 : 3)
      note('计时已清零。')
    }
  }
  function separate() {
    select(race)
    if (held.value !== undefined) {
      held.value = undefined
      mark(race, 2)
      note('蓝针追回橙针，两针重合。')
      return
    }
    if (!running.value) return note('请先启动计时，再定格追针。', true)
    held.value = elapsed.value
    mark(race, 1)
    note('蓝针保留分段读数，橙针继续走。')
  }
  function boost(n = 1) {
    select('快速上链')
    if (pushes.value === 125) return note('本次按压练习已完成。可重新开始。')
    pushes.value = Math.min(125, pushes.value + n)
    mark('快速上链', progress.value === 0 ? 0 : 1)
    note('左下键补链，不改变计时状态。')
  }
  function travel() {
    select('第二时区')
    offset.value++
    mark('第二时区', 0)
    note('橙针前进一小时，当地时间保持不变。')
  }
  function changeGear() {
    select('表冠档位')
    gear.value = (gear.value + 1) % 3
    if (gear.value === 2) mark('表冠档位', 0)
    if (!gear.value) mark('表冠档位', 2)
    note(
      gearLabel.value +
        ' · ' +
        (gear.value === 1 && neutral ? '在空档中旋转，不影响走时。' : '现在可旋转表冠。'),
    )
  }
  function sample(m: number) {
    month.value = m
    day.value = m === 2 ? 28 : 30
    note(m === 2 ? '平年示例，月底需要人工校正。' : '看上方日期和右下月份。')
  }
  function nextDay() {
    const limit = annual && [4, 6, 9, 11].includes(month.value) ? 30 : 31
    if (day.value >= limit) {
      day.value = 1
      month.value = (month.value % 12) + 1
    } else day.value++
  }
  function advance() {
    const m = month.value
    // The February example is an explicit manual correction, not a perpetual calendar.
    const correction = m === 2 && day.value >= 28
    if (correction) {
      month.value = 3
      day.value = 1
    } else nextDay()
    if (m === 4 && day.value === 1) mark('年历换月', 0)
    if (m === 5 && day.value === 31) mark('年历换月', 1)
    if (correction) mark('年历换月', 2)
    note(
      correction
        ? '已模拟人工校正至 3 月 1 日。'
        : day.value === 1
          ? '日期与月份一起跳转。'
          : '日期前进，月份未变。',
    )
  }
  function rotate() {
    select('表冠档位')
    const m = minutes.value % 1440
    if (gear.value === 1 && !neutral && (m < 240 || m >= 20 * 60))
      return note('当前处在 20:00–04:00 夜间换历保守禁区，强行快调易扫齿。请先切到 H 档调至白天（如 06:30）。', true)
    spins.value++
    if (!gear.value) {
      turns.value++
      note('已手动补链 ' + turns.value + ' 次。')
    } else if (gear.value === 1) {
      if (neutral) return note('空档下表冠空转，时间没有改变。')
      nextDay()
      note('日期已调至 ' + day.value + ' 日。')
    } else {
      minutes.value += 15
      if (!neutral && minutes.value % 1440 < 15) nextDay()
      mark('表冠档位', 1)
      note('调时前进 15 分钟，当前 ' + time.value + '。')
    }
  }
  function restart() {
    reset()
    held.value = undefined
    turns.value = pushes.value = gear.value = spins.value = 0
    minutes.value = 610
    offset.value = 6
    month.value = 4
    day.value = annual ? 30 : 15
    practice.value = {}
    select(topics[0])
  }
  return {
    split,
    gmt,
    lifestyle,
    annual,
    neutral,
    chrono,
    race,
    topics,
    topic,
    elapsed,
    running,
    lastLap,
    held,
    pushes,
    gear,
    spins,
    minutes,
    time,
    away,
    gears,
    gearLabel,
    day,
    month,
    feedback,
    warning,
    progress,
    steps,
    select,
    mark,
    start,
    zero,
    separate,
    boost,
    travel,
    changeGear,
    rotate,
    sample,
    advance,
    restart,
  }
}
