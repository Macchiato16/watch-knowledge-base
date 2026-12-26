<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ clock?: boolean }>()
const selected = ref(0)

type Ctrl = [hour: number, label: string, kind: 'push' | 'pull' | 'coaxial']
type DialMark = [x: number, y: number, label: string]
type WatchSpec = [model: string, ctrls: Ctrl[], marks: DialMark[], note: string]

const watches: WatchSpec[] = [
  [
    '35-03',
    [
      [2, '按·切档', 'push'],
      [7, '按·运动', 'push'],
    ],
    [
      [195, 88, 'W/N/H'],
      [160, 193, 'ON/OFF'],
    ],
    '表盘见 N → 按 2 点键切档，严禁硬拔表冠！7 点键切 6 点 ON/OFF 暂停自动上链。',
  ],
  [
    '07-04',
    [[4, '按·切档', 'push']],
    [[187, 184, 'W/N/H']],
    '表盘见 N → 按 4 点壳侧键在 W/N/H 循环切换，5 点看指示，严禁拔冠。',
  ],
  [
    '65-01',
    [
      [2, '启停', 'push'],
      [3, '同轴按·禁拔', 'coaxial'],
      [4, '停后归零', 'push'],
      [8, '快上链', 'push'],
      [10, '追针', 'push'],
    ],
    [
      [134, 68, '日期'],
      [194, 164, 'W/D/H'],
    ],
    '3 点表冠中心带独立圆钮：按压切 W/D/H（严禁硬拔！）。10 点追针非飞返，运行中禁按 4 点；8 点连按约 125 次补满链。',
  ],
  [
    '67-01',
    [[3, '拔拉表冠', 'pull']],
    [
      [195, 84, 'W/D/H'],
      [182, 186, '日期'],
    ],
    '表冠中心无独立按钮 → 传统拔拉切档（推入 W / 拉一格 D / 拉到底 H），1–2 点看档位，5 点垂直日期。',
  ],
  [
    '72-01',
    [
      [2, '启停', 'push'],
      [3, '拔拉表冠', 'pull'],
      [4, '飞返归零', 'push'],
    ],
    [
      [201, 88, '60分'],
      [186, 182, '24时'],
      [115, 130, '小秒'],
      [134, 184, '日期'],
      [198, 130, 'W/D/H'],
    ],
    '传统拔拉表冠（3 点看 W/D/H）；2 点启停、4 点运行中可直接飞返重计；9 点为常驻小秒，不随计时归零。',
  ],
  [
    '11-05（11组）',
    [
      [2, '启停', 'push'],
      [3, '拔拉表冠', 'pull'],
      [4, '飞返归零', 'push'],
      [9, 'GMT(仅05)', 'push'],
    ],
    [
      [160, 64, '大日期'],
      [191, 177, '月份'],
      [118, 130, '倒计时'],
    ],
    '011 / 11-03 / 11-05 均采用拔拉表冠＋2 点启停＋4 点飞返＋年历；唯独 11-05 多出 9 点 GMT 侧键。',
  ],
]

const watch = computed(() => watches[selected.value])
const buttons: Record<number, [number, number]> = {
  2: [240, 72],
  3: [246, 130],
  4: [240, 188],
  7: [99, 229],
  8: [80, 188],
  9: [74, 130],
  10: [80, 72],
}
</script>

<template>
  <section v-if="clock" class="rm-visual" aria-label="公司保守快调日历规则">
    <div class="tiles">
      <svg viewBox="-114 -114 228 228" role="img" aria-label="十二小时表盘，红色从晚八点经过午夜到凌晨四点，绿色指针指向六点半">
        <circle r="105" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" />
        <path d="M0 0L-90.93 52.5A105 105 0 1 1 90.93 52.5Z" fill="var(--vp-c-red-1)" fill-opacity=".19" />
        <path d="M-90.93 52.5A105 105 0 1 1 90.93 52.5" fill="none" stroke="var(--vp-c-red-1)" stroke-width="5" />
        <text v-for="hour in 12" :key="hour" :transform="`rotate(${hour * 30}) translate(0 -87) rotate(${-hour * 30})`" y="5">{{ hour }}</text>
        <text y="-40" fill="var(--vp-c-red-1)">禁快调</text>
        <path d="M0 72V0L-13 48" stroke="var(--vp-c-green-1)" stroke-linecap="round" stroke-width="6" fill="none" />
        <circle r="5" fill="var(--vp-c-green-1)" />
      </svg>
      <article>
        <b style="color: var(--vp-c-red-1)">20:00 → 次日 04:00（保守禁调区）</b>
        <small>机械因果：夜间换历拨指已与日历盘齿咬合，此时强行快调必致扫齿、卡历或日期歪斜。</small>
        <br />
        <b style="color: var(--vp-c-green-1)">06:30 · 安全调校位</b>
        <small>拿不准当前是上午还是夜晚，先顺时针将指针拨至 6 点半安全位，再快调日历。</small>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="六款主力表壳按键与拔拉表冠总图">
    <div class="choices">
      <button v-for="(model, index) in watches" :key="model[0]" type="button" :aria-pressed="selected === index" @click="selected = index">
        {{ model[0] }}
      </button>
    </div>
    <div class="legend" aria-hidden="true">
      <span class="lg-pull">⇄ 绿色：传统拔拉表冠</span>
      <span class="lg-coax">● 红色：表冠中心同轴按压（严禁硬拔）</span>
      <span class="lg-push">← 蓝色：壳侧按压键</span>
    </div>
    <svg viewBox="-26 0 388 260" role="img" :aria-label="watch[1].map(([hour, label]) => `${hour}点${label}`).join('，')">
      <path d="M96 24Q160 6 224 24Q264 130 224 236Q160 254 96 236Q56 130 96 24Z" fill="var(--vp-c-divider)" stroke="currentColor" />
      <path d="M106 37Q160 22 214 37Q248 130 214 223Q160 238 106 223Q72 130 106 37Z" fill="var(--vp-c-bg)" />
      <path v-for="hour in 12" :key="hour" :transform="`translate(160 130) scale(.74 1) rotate(${hour * 30})`" d="M0 -94V-87" stroke="var(--vp-c-text-2)" stroke-width="2" />
      <circle cx="160" cy="130" r="5" />
      <rect x="241" y="119" width="16" height="22" rx="4" fill="var(--vp-c-text-2)" />
      <g
        v-for="[hour, label, kind] in watch[1]"
        :key="hour"
        :transform="`translate(${buttons[hour].join(' ')})`"
        :class="'ctrl-' + kind"
        font-weight="700"
      >
        <template v-if="kind === 'pull'">
          <rect x="-7" y="-12" width="14" height="24" rx="4" />
          <path d="M10 0H34M28 -5L34 0L28 5M16 -5L10 0L16 5" fill="none" stroke="currentColor" stroke-width="2.2" />
        </template>
        <template v-else-if="kind === 'coaxial'">
          <rect x="-8" y="-13" width="16" height="26" rx="4" fill="var(--vp-c-text-2)" />
          <circle cx="0" cy="0" r="5.5" fill="currentColor" stroke="var(--vp-c-bg)" stroke-width="1.5" />
          <path d="M32 0H12M18 -5L12 0L18 5" fill="none" stroke="currentColor" stroke-width="2.2" />
        </template>
        <template v-else>
          <rect x="-6" y="-11" width="12" height="22" rx="4" />
          <path
            :d="hour > 6 ? 'M-28 0H-10M-15 -4L-10 0L-15 4' : 'M28 0H10M15 -4L10 0L15 4'"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
        </template>
        <text :x="hour > 6 ? -58 : 68" y="-3">{{ hour }}点</text>
        <text :x="hour > 6 ? -58 : 68" y="14" font-size="13">{{ label }}</text>
      </g>
      <g v-for="[left, top, label] in watch[2]" :key="label" :transform="`translate(${left} ${top})`" color="var(--vp-c-purple-1)">
        <circle v-if="['60分', '24时', '小秒', '倒计时'].includes(label)" r="22" fill-opacity=".1" stroke="currentColor" />
        <rect
          v-else
          :x="label === '日期' ? -11 : -28"
          :y="label === '日期' ? -19 : -12"
          :width="label === '日期' ? 22 : 56"
          :height="label === '日期' ? 38 : 24"
          rx="4"
          fill-opacity=".1"
          stroke="currentColor"
        />
        <text v-if="label === '日期'" y="-2">日<tspan x="0" dy="16">期</tspan></text>
        <text v-else y="5" font-size="13">{{ label }}</text>
      </g>
    </svg>
    <article aria-live="polite">
      <b class="accent">RM {{ watch[0] }} · 壳外操作 / 盘内读数</b>
      <small>{{ watch[3] }}</small>
    </article>
  </section>
</template>

<style scoped>
.tiles {
  align-items: center;
}
.tiles svg {
  max-width: 240px;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px 14px;
  font-size: 0.82em;
  margin-bottom: 6px;
}
.lg-pull,
.ctrl-pull {
  color: var(--vp-c-green-1);
}
.lg-coax,
.ctrl-coaxial {
  color: var(--vp-c-danger-1);
}
.lg-push,
.ctrl-push {
  color: var(--vp-c-brand-1);
}
</style>
