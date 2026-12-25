<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ clock?: boolean }>()
const selected = ref(0)
const watches = [
  ['35-03', [[2,'换档'],[7,'运动']], [[195,88,'W/N/H'],[160,193,'ON/OFF']], '2 点切表冠档位，7 点切自动上链。看 2 点档位、6 点运动状态。'],
  ['07-04', [[4,'换档']], [[187,184,'W/N/H']], '4 点按键换档，5 点看指示。无日历，不拔冠。'],
  ['65-01', [[2,'启停'],[3,'同轴'],[4,'归零'],[8,'快上链'],[10,'追针']], [[134,68,'日期'],[194,164,'W/D/H']], '3 点按表冠中心，4 点看档位，11 点垂直日历。8 点约按 125 次可从停走补满；10 点追针，非飞返。'],
  ['72-01', [[2,'启停'],[3,'拔拉'],[4,'飞返']], [[201,88,'60分'],[186,182,'24时'],[115,130,'小秒'],[134,184,'日期'],[198,130,'W/D/H']], '2 / 5 / 9 点副盘，7 点垂直日历。拔拉表冠，看 3 点档位。'],
  ['11-05', [[2,'启停'],[4,'飞返'],[9,'GMT']], [[160,64,'大日期'],[191,177,'月份'],[118,130,'倒计时']], '9 点壳侧键快调中央 GMT 箭头；盘内 9 点是 60 分钟倒计时。12 点双窗大日期，4–5 点月份。'],
] as const
const watch = computed(() => watches[selected.value])
const buttons: Record<number, number[]> = { 2:[240,72], 3:[245,130], 4:[240,188], 7:[99,229], 8:[80,188], 9:[75,130], 10:[80,72] }
</script>

<template>
  <section v-if="clock" class="rm-visual" aria-label="公司保守快调日历规则">
    <div class="tiles">
      <svg viewBox="-114 -114 228 228" role="img" aria-label="十二小时表盘，红色从晚八点经过午夜到凌晨四点，绿色指针指向六点半">
        <circle r="105" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" />
        <path d="M0 0L-90.93 52.5A105 105 0 1 1 90.93 52.5Z" fill="var(--vp-c-red-1)" fill-opacity=".19" />
        <path d="M-90.93 52.5A105 105 0 1 1 90.93 52.5" fill="none" stroke="var(--vp-c-red-1)" stroke-width="5" />
        <text v-for="hour in 12" :key="hour" :transform="`rotate(${hour*30}) translate(0 -87) rotate(${-hour*30})`" y="5">{{ hour }}</text>
        <text y="-40" fill="var(--vp-c-red-1)">禁快调</text>
        <path d="M0 72V0L-13 48" stroke="var(--vp-c-green-1)" stroke-linecap="round" stroke-width="6" fill="none" />
        <circle r="5" fill="var(--vp-c-green-1)" />
      </svg>
      <article>
        <b style="color:var(--vp-c-red-1)">20:00 → 次日 04:00</b>
        <small>公司保守禁区：不要快调日历。红区指夜间，不是白天。</small>
        <br />
        <b style="color:var(--vp-c-green-1)">06:30 · 安全调校位</b>
        <small>拿不准昼夜，先顺时针拨到 6 点半，再快调日历。</small>
      </article>
    </div>
  </section>
  <section v-else class="rm-visual" aria-label="表壳按键和盘面指示">
    <div class="choices">
      <button v-for="(model,index) in watches" :key="model[0]" type="button" :aria-pressed="selected === index" @click="selected = index">{{ model[0] }}</button>
    </div>
    <svg viewBox="-10 0 340 260" role="img" :aria-label="watch[1].map(([hour,label]) => `${hour}点${label}`).join('，')">
      <path d="M96 24Q160 6 224 24Q264 130 224 236Q160 254 96 236Q56 130 96 24Z" fill="var(--vp-c-divider)" stroke="currentColor" />
      <path d="M106 37Q160 22 214 37Q248 130 214 223Q160 238 106 223Q72 130 106 37Z" fill="var(--vp-c-bg)" />
      <path v-for="hour in 12" :key="hour" :transform="`translate(160 130) scale(.74 1) rotate(${hour*30})`" d="M0 -94V-87" stroke="var(--vp-c-text-2)" stroke-width="2" />
      <circle cx="160" cy="130" r="5" />
      <rect x="241" y="119" width="16" height="22" rx="4" fill="var(--vp-c-text-2)" />
      <g v-for="[hour,label] in watch[1]" :key="hour" :transform="`translate(${buttons[hour].join(' ')})`" class="accent" font-weight="700">
        <rect x="-6" y="-12" width="12" height="24" rx="4" />
        <path :d="`M0 0h${hour > 6 ? -23 : 23}`" stroke="currentColor" stroke-width="2" />
        <text :x="hour > 6 ? -47 : 47" y="-2">{{ hour }}点</text>
        <text :x="hour > 6 ? -47 : 47" y="15">{{ label }}</text>
      </g>
      <g v-for="[left,top,label] in watch[2]" :key="label" :transform="`translate(${left} ${top})`" color="var(--vp-c-purple-1)">
        <circle v-if="['60分','24时','小秒','倒计时'].includes(label)" r="22" fill-opacity=".1" stroke="currentColor" />
        <rect v-else :x="label === '日期' ? -11 : -28" :y="label === '日期' ? -19 : -12" :width="label === '日期' ? 22 : 56" :height="label === '日期' ? 38 : 24" rx="4" fill-opacity=".1" stroke="currentColor" />
        <text v-if="label === '日期'" y="-2">日<tspan x="0" dy="16">期</tspan></text>
        <text v-else y="5" font-size="13">{{ label }}</text>
      </g>
    </svg>
    <article aria-live="polite"><b class="accent">RM {{ watch[0] }} · 壳外操作 / 盘内读数</b><small>{{ watch[3] }}</small></article>
  </section>
</template>

<style scoped>
.tiles { align-items: center; }
.tiles svg { max-width: 240px; }
</style>
