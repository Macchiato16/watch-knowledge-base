<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ safety?: boolean }>()

const models = [
  { name: '大三针', codes: ['5811/1G'] },
  { name: '两地时', codes: ['5164G'] },
  { name: '双时区飞返', codes: ['5990/1A'] },
  { name: '年历 / 万年历', codes: ['5726', '5740'] },
  { name: '大日历 / 世界时', codes: ['5822P', '5330G'] },
] as const
const selected = ref(0)
const variant = ref(0)
const position = ref(0)
const model = computed(() => models[selected.value])
const code = computed(() => model.value.codes[variant.value])
const travel = computed(() => selected.value === 1 || selected.value === 2)
const flyback = computed(() => code.value === '5990/1A')
const world = computed(() => code.value === '5330G')
const cubitus = computed(() => code.value === '5822P')
const positions = computed(() => [
  ...(world.value ? [] : ['旋紧防水']), '上链',
  ...(selected.value === 0 ? ['快调日历'] : []),
  selected.value < 2 ? '停秒调时' : flyback.value || cubitus.value ? '不停秒调时' : '调时',
])
const guidance = computed(() => {
  switch (positions.value[position.value]) {
    case '旋紧防水': return '轻压表冠，顺时针旋紧。现行标称 30 m 实浸防水。'
    case '上链': return (world.value ? '保持表冠推入，' : '逆时针旋开表冠，弹出后') + '顺时针手动上链。'
    case '快调日历': return '先确认昼夜，避开换历禁区，再快调 3 点日期窗。'
    case '停秒调时': return '拉到最外档，秒针停止。对准时分后推回表冠，恢复走时。'
    case '不停秒调时': return '拉出表冠调校时分，秒针继续走动。'
    default: return '拉出表冠直接调校时分，调好后推回。'
  }
})
const holes: Record<typeof code.value, [number, string][]> = {
  '5811/1G': [],
  '5164G': [[4, '日期']],
  '5990/1A': [[0.5, '日期']],
  '5726': [[10, '星期'], [8, '月相'], [2, '月份'], [4, '日期']],
  '5740': [[11, '日期'], [9, '星期'], [1, '月份'], [5, '月相']],
  '5822P': [[10, '大日历'], [8, '星期'], [4, '月相']],
  '5330G': [[8, '日期']],
}
const correctors = computed(() =>
  holes[code.value].map(([hour, label]) => (hour === 0.5 ? `12–1 点间${label}` : `${hour} 点${label}`)).join(' / '),
)
const notes = {
  '5811/1G': '无隐藏孔。旋开后依次为上链、快调日历、停秒调时，操作完推回并旋紧。',
  '5164G': '4 点隐藏孔调 6 点指针日历。LOCAL 看当地昼夜，HOME 看家乡昼夜。',
  '5990/1A': '右侧 2 点启停，4 点运行中飞返重计、停止后归零。12 点与 1 点之间隐藏孔调 12 点指针日历。CH 28-520 不停秒，垂直离合计时大秒针可常开。',
  '5726': '年历无表冠日历档。先看 6 点的 24 小时盘确认昼夜，月相调校还要避开 09:00–11:00。',
  '5740': '万年历无表冠日历档。原厂禁区 16:00–次日 01:00，调校前建议先把时间拨到早上 06:00；11 点孔调日期，1 点孔联调月份与闰年。',
  '5822P': '240 PS CI J LU 大日历在午夜约 18 ms 内瞬跳，内置防误调保护机构，全天 24 小时可调校。',
  '5330G': '10 点按把单向推进，每按一次切换一个时区。透明矿物玻璃日期针（红漆锤形针尖）随当地日期进退，跨国际日期变更线同步校正。',
}
const warnings = [
  ['2024 起统标 30 m 实浸防水', '2024 年 4 月 9 日起，旧标 60 m / 120 m 的防水款统一改标 30 m，表壳密封结构未减配。严禁水下按压非旋入式侧键或隐藏孔。'],
  ['隐藏孔只用原厂调校笔', '用软尖对准孔心轻按。切勿用金属回形针或钢针硬捅，以免划伤金壳与孔缘。'],
  ['两地时区分跳时与日期孔', '禁区内勿按日期隐藏孔。正常按左侧 ±1h 键调当地时针，跨午夜时日期可安全双向进退。'],
  ['三问推杆一推到底再松手', '将推杆一次推到底再松手。报时击打中途严禁拉出表冠调时，须等最后一声结束。'],
]
const zone = ref(0)
const minute = ref(0)
const time = computed(() => minute.value < 0 ? '23:55' : minute.value ? '00:05' : '00:00')
</script>

<template>
  <section v-if="safety" class="pp-visual controls" aria-label="收表试机防损四红线与 24 小时调校禁区表盘">
    <strong>收表试机防损四红线 ＋ 24 小时调校禁区表盘</strong>
    <div class="inspection">
      <article>
        <div class="choices calendars">
          <button type="button" :aria-pressed="zone === 0" @click="zone = 0">常规日历 / 年历<small>5712 / 5726 等</small></button>
          <button type="button" :aria-pressed="zone === 1" @click="zone = 1">万年历 5740<small>16:00–01:00 禁区</small></button>
          <button type="button" :aria-pressed="zone === 2" @click="zone = 2">全天候无禁区<small>5822P / 5212A</small></button>
        </div>
        <svg viewBox="0 0 250 232" role="img" :aria-label="`24 小时盘，${time}，${zone === 2 ? '全天可调' : zone === 1 ? '5740 万年历 16:00 至次日 01:00 禁止调校' : '常规日历 20:00 至次日 03:00 禁止快调'}`">
          <g transform="translate(125 116)">
            <g fill="none" stroke="currentColor">
              <circle r="103" stroke-width="9" opacity=".1" />
              <circle v-if="zone === 2" class="green" r="103" stroke-width="9" />
              <path v-else-if="zone === 1" class="red" d="M-89.2 51.5A103 103 0 0 1 26.66 -99.49" stroke-width="9" />
              <g v-else stroke-width="9">
                <path class="warning" d="M-89.2 -51.5A103 103 0 0 1 -72.83 -72.83" />
                <path class="red" d="M-72.83 -72.83A103 103 0 0 1 72.83 -72.83" />
              </g>
              <path v-for="tick in 24" :key="tick" :transform="`rotate(${tick * 15})`" :d="tick % 3 ? 'M0 -94v4' : 'M0 -94v9'" stroke-width="2" />
              <path :class="zone === 2 ? 'green' : 'red'" d="M0 6V-57" stroke-width="4" :transform="`rotate(${minute / 4})`" />
            </g>
            <text v-for="hour in [0, 3, 6, 9, 12, 16, 20]" :key="hour" :transform="`rotate(${hour * 15}) translate(0 -74) rotate(${-hour * 15})`" y="5">{{ String(hour).padStart(2, '0') }}</text>
            <circle r="5" /><text y="32" font-size="23">{{ time }}</text>
            <text y="51" :class="zone === 2 ? 'green' : 'red'">{{ zone === 2 ? '全天可调' : zone === 1 ? '16–01 禁调' : '禁止快调' }}</text>
          </g>
        </svg>
        <div aria-live="polite">
          <b v-if="zone === 2" class="green">5822P（240 PS CI J LU）与 5212A（26-330 S C J SE）配备防误调保护机构，全天 24 小时可随时调校！</b>
          <b v-else-if="zone === 1" class="red">5740 万年历（Cal. 240 Q）原厂禁区为 16:00–次日 01:00！稳妥做法是先将时间拨至早上 06:00 再按隐藏调校孔。</b>
          <b v-else class="red">常规日历与年历二手稳妥禁区为 20:00–03:00（5726 调月相另避 09:00–11:00），切忌盲按防打齿！</b>
        </div>
        <div class="tester">
          <b>午夜换日对照</b>
          <div class="choices">
            <button v-for="offset in [-5, 0, 5]" :key="offset" type="button" :aria-pressed="minute === offset" @click="minute = offset">{{ offset === 0 ? '00:00' : offset < 0 ? '−5m' : '+5m' }}</button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <b>{{ time }} · 5822P 与 5811</b>
            <small>5822P · 18 ms 瞬跳｜{{ minute < 0 ? '28 日' : minute === 0 ? '瞬间跳至 29 日' : '29 日' }}</small>
            <small>5811 · 渐进换日｜{{ minute < 0 ? '观察 28 日开始移动' : minute === 0 ? '28 → 29，字盘过渡中' : '观察 29 日是否居中' }}</small>
          </div>
          <small>换日过程示意，实际切换时刻以实表为准。</small>
        </div>
      </article>
      <div class="limits">
        <article v-for="([title, detail], index) in warnings" :key="title">
          <b class="red">0{{ index + 1 }} · {{ title }}</b><small>{{ detail }}</small>
        </article>
      </div>
    </div>
  </section>
  <section v-else class="pp-visual controls" aria-label="五大功能架构表冠、按键与隐藏孔操控总图">
    <strong>五大功能架构表冠、按键与隐藏孔操控总图</strong>
    <div class="choices models">
      <button v-for="(item, index) in models" :key="item.name" type="button" :aria-pressed="selected === index" @click="selected = index; variant = 0; position = 0">
        {{ item.name }}<small>{{ item.codes.join(' / ') }}</small>
      </button>
    </div>
    <div v-if="model.codes.length > 1" class="choices">
      <button v-for="(item, index) in model.codes" :key="item" type="button" :aria-pressed="variant === index" @click="variant = index; position = 0">{{ item }}</button>
    </div>
    <article>
      <b class="accent">{{ code }} · 表冠 {{ position }} 档｜{{ positions[position] }}</b>
      <svg viewBox="0 0 336 246" role="img" :aria-label="`${code}，表冠 ${position} 档${positions[position]}，${correctors || '无隐藏孔'}`">
        <g transform="translate(168 123)">
          <g fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-linejoin="round">
            <path d="M-49 -108H49L63 -55V55L49 108H-49L-63 55V-55Z" />
            <g v-for="angle in (flyback ? [-60, -120, 60, 120] : travel ? [-60, -120] : world ? [-60] : [])" :key="angle" :transform="`rotate(${angle})`" :class="angle < 0 ? 'blue' : 'red'">
              <rect x="-14" y="-109" width="28" height="22" rx="5" /><path d="M-10 -104H10" stroke-width="3" />
            </g>
            <g class="accent">
              <path :d="`M90 0H${99 + position * 9}`" stroke-width="4" />
              <g class="crown" :style="{ transform: `translateX(${position * 9}px)` }">
                <rect x="96" y="-14" width="19" height="28" rx="4" /><path d="M100 -9h11M100 -3h11M100 3h11M100 9h11" />
              </g>
            </g>
            <circle v-if="world" r="96" />
            <rect v-else-if="cubitus" x="-96" y="-93" width="192" height="186" rx="34" />
            <path v-else d="M-34 -92Q0 -99 34 -92Q81 -80 92 -34Q99 0 92 34Q80 81 34 92Q0 99 -34 92Q-81 80 -92 34Q-99 0 -92 -34Q-80 -81 -34 -92Z" />
            <circle r="82" fill="var(--vp-c-bg)" />
            <path v-for="tick in 60" :key="tick" :transform="`rotate(${tick * 6})`" :d="tick % 5 ? 'M0 -79v3' : 'M0 -79v9'" :stroke-width="tick % 5 ? 1 : 3" />
          </g>
          <g v-if="travel || world" class="blue">
            <text x="-132" y="-53">{{ world ? '时区 +1' : '−1h' }}</text>
            <text v-if="travel" x="-132" y="61">+1h</text>
          </g>
          <g v-if="flyback" class="red"><text x="132" y="-53">启停</text><text x="132" y="61">飞返</text></g>
          <g v-if="travel">
            <g v-for="side in [-1, 1]" :key="side" :transform="`translate(${side * 46} 5)`">
              <text font-size="10">{{ side < 0 ? 'LOCAL' : 'HOME' }}</text>
              <circle cy="12" r="5" stroke="currentColor" :fill="side < 0 ? 'var(--vp-c-warning-1)' : 'var(--vp-c-indigo-1)'" />
            </g>
            <g v-for="y in (flyback ? [-45, 45] : [45])" :key="y" :transform="`translate(0 ${y})`">
              <circle r="21" fill="none" stroke="currentColor" /><text y="10">{{ flyback && y > 0 ? '60' : '日期' }}</text>
              <path d="M0 0L-9 -13" stroke="currentColor" stroke-width="2" />
            </g>
            <path class="blue" d="M0 0L-27 -34L-36 -38L-33 -29Z" fill="none" stroke="currentColor" stroke-width="2" />
          </g>
          <g v-else-if="code === '5726'">
            <rect x="-36" y="-54" width="72" height="20" fill="none" stroke="currentColor" />
            <text y="-39">MON　APR</text><circle cy="33" r="20" fill="none" stroke="currentColor" />
            <text y="30">月相</text><text y="45">24 h</text><text y="67">28</text>
          </g>
          <g v-else-if="code === '5740'">
            <g v-for="(label, index) in ['星期', '月份', '日期']" :key="label" :transform="`translate(${[-44, 44, 0][index]} ${index === 2 ? 42 : 5})`">
              <circle r="23" fill="none" stroke="currentColor" /><text y="4">{{ label }}</text>
            </g>
            <text y="61" font-size="10">月相</text>
          </g>
          <g v-else-if="cubitus">
            <path d="M-22 -60H22V-34H-22ZM0 -60V-34" fill="none" stroke="currentColor" />
            <text y="-40" font-size="19">2　8</text>
            <circle cx="-21" cy="37" r="24" fill="none" stroke="currentColor" /><text x="-21" y="35">星期</text><text x="-21" y="50">月相</text>
            <circle cx="35" cy="32" r="14" fill="none" stroke="currentColor" /><path d="M35 32l7 -7" stroke="currentColor" />
          </g>
          <g v-else-if="world">
            <circle r="51" stroke="currentColor" fill="none" /><text y="-57">PARIS</text><text y="65">TOKYO</text>
            <text x="-61" y="5">24</text><text x="61" y="5">12</text>
            <path class="red" d="M0 0L-36 56l-6 -3 1 12 11 -5 -6 -4" stroke="currentColor" stroke-width="2" />
          </g>
          <g v-else>
            <rect x="38" y="-11" width="29" height="22" rx="2" stroke="currentColor" fill="none" /><text x="52" y="5">28</text>
            <path class="accent" d="M0 -9V65" stroke="currentColor" stroke-width="1.5" />
          </g>
          <path d="M-35 -20L0 0L51 -29" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
          <circle r="5" class="accent" />
          <g v-for="[hour, label] in holes[code]" :key="hour" class="warning" :transform="`rotate(${hour * 30}) translate(0 ${cubitus ? -110 : -97}) rotate(${-hour * 30})`">
            <circle r="10" opacity=".22" /><circle class="pin" r="6" stroke="currentColor" stroke-width="2" fill="var(--vp-c-bg)" /><circle r="3" />
            <text :x="hour > 6 ? -31 : 31" y="5">{{ label }}</text>
          </g>
        </g>
      </svg>
      <div class="choices gears">
        <button v-for="(label, index) in positions" :key="label" type="button" :aria-pressed="position === index" @click="position = index">{{ index }} · {{ label }}</button>
      </div>
      <small aria-live="polite">{{ code }} · {{ position }} 档｜{{ guidance }}</small>
    </article>
    <article>
      <b class="accent">试机核验 · {{ code }}</b>
      <small v-if="travel">左侧 10 点 −1h、8 点 +1h，双向快调当地短时针。跨午夜时日期同步进退。</small>
      <small>{{ notes[code] }}</small>
      <small v-if="holes[code].length" class="warning">◎ 隐藏孔只用原厂软尖调校笔 · {{ correctors }}</small>
    </article>
  </section>
</template>

<style scoped>
.controls, .limits, .inspection, .tester { display: grid; gap: 10px; }
.controls .choices { margin: 0; }
.controls .models { grid-template-columns: repeat(auto-fit, minmax(min(100%, 110px), 1fr)); }
.controls .gears { grid-template-columns: repeat(auto-fit, minmax(min(100%, 118px), 1fr)); }
.controls small { margin-top: 4px; }
.inspection svg { max-width: 280px; }
.inspection .calendars { grid-template-columns: 1fr; }
.tester { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--vp-c-divider); }
.tester .choices { grid-template-columns: repeat(3, 1fr); }
@container (min-width: 560px) { .inspection { grid-template-columns: 1fr 1fr; } }
@media (prefers-reduced-motion: no-preference) { .crown { transition: transform .2s ease; } }
</style>
