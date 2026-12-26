<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ safety?: boolean }>()

const models = [
  { name: '潜航者', code: '126610LN', bezel: '↶ 逆时针单向 · 120 格', tone: 'green', setting: '快调日期',
    note: '把夜光珠对准分针，之后读分针走过的分钟数。60 分钟圈每格半分钟，转过头就继续逆时针转，不能反扳。' },
  { name: '游艇名仕', code: '126655', bezel: '⇄ 双向旋转 · 120 格', tone: 'blue', setting: '快调日期',
    note: '哑光黑陶瓷圈上是抛光浮雕数字，12 点倒三角没有凸起的夜光珠。双向转动是正常设计，不能当作潜水安全圈。' },
  { name: '格林尼治 II', code: '126710BLRO', bezel: '⇄ 双向旋转 · 24 格', tone: 'blue', setting: '跳调当地短时针',
    note: '3285 没有独立快调日期档。2 档每次跳一小时，当地短时针跨午夜带动日期进退；3 档设定参考时间。左冠款 126720VTNR 的表冠和日期窗都在 9 点。' },
  { name: '迪通拿', code: '126500LN', bezel: '🔒 旋入式按把与表冠 · 固定测速圈', tone: 'red', setting: '',
    note: '非飞返计时：先旋松两枚按把锁套，按 2 点启动、再按停止，按 4 点归零后旋紧锁套。测完 1 公里，平均时速（公里/小时）＝ 3600 ÷ 秒数。' },
  { name: '星期日历', code: '228238', bezel: '固定三角坑纹外圈', tone: 'accent', setting: '顺调日期 · 逆调星期',
    note: '正对表冠端面，2 档顺时针调日期、逆时针调星期。3 档顺拨过午夜，观察 12 点星期窗与 3 点日期窗是否同步切换。' },
]
const selected = ref(0)
const position = ref(0)
const model = computed(() => models[selected.value])
const positions = computed(() => ['旋紧防水', '旋开上链', ...(model.value.setting ? [model.value.setting] : []), '停秒调时'])
const warnings = [
  ['涉水前先锁紧', '表冠或按把未旋紧，禁止涉水。旧表防水性能须另做压力测试。'],
  ['计时先停再归零', '迪通拿不是飞返计时。计时运行中严禁按 4 点，先按 2 点停止。'],
  ['别把跳时当故障', 'GMT 3285 无独立日历档。2 档跳调当地短时针，跨午夜才换日。'],
  ['潜航者只逆转', '外圈只可逆时针转动。顺时针受阻是安全设计，勿硬扳。'],
]
const minute = ref(0)
const time = computed(() => minute.value < 0 ? `23:${60 + minute.value}` : `00:0${minute.value}`)
</script>

<template>
  <section v-if="safety" class="rlx-visual controls" aria-label="收表试机防损四红线与午夜瞬跳检验卡">
    <strong>收表试机防损四红线 ＋ 午夜瞬跳检验卡</strong>
    <div class="inspection">
      <article>
        <svg viewBox="0 0 280 234" role="img" :aria-label="`午夜检验示意，${time}，外弧为避让区，内弧为观察区`">
          <g transform="translate(140 127)">
            <g fill="none" stroke="currentColor">
              <circle r="101" opacity=".24" />
              <path class="warning" d="M-50.5 -87.47 A101 101 0 0 1 50.5 -87.47" stroke-width="9" />
              <path class="green" d="M-3.97 -90.91 A91 91 0 0 1 3.97 -90.91" stroke-width="9" />
              <path v-for="tick in 60" :key="tick" :transform="`rotate(${tick * 6})`" :d="tick % 5 ? 'M0 -82v4' : 'M0 -82v10'" />
              <path stroke-width="5" d="M0 7V-47" :transform="`rotate(${minute / 2})`" />
              <path class="accent" stroke-width="2" d="M0 10V-73" :transform="`rotate(${minute * 6})`" />
            </g>
            <circle r="4" /><text y="39" font-size="20">{{ time }}</text>
            <text class="warning" x="-77" y="-93">23:00</text><text class="warning" x="77" y="-93">01:00</text>
            <text class="green" y="-111">00:00</text>
          </g>
        </svg>
        <div class="choices">
          <button v-for="offset in [-5, 0, 5]" :key="offset" type="button" :aria-pressed="minute === offset" @click="minute = offset">{{ offset === 0 ? '午夜' : `${offset > 0 ? '+' : ''}${offset} 分` }}</button>
        </div>
        <b class="green">00:00 ± 5 min · 午夜瞬跳检验区</b>
        <small aria-live="polite">{{ time }} · {{ minute < 0 ? '开始慢拨，记下原日期。' : minute === 0 ? '顺时针拨过零点，观察换历是否干脆，双历是否同步。' : '记录实际跳历时间，检查有无卡半格。' }}这是观察窗口，不是官方公差。</small>
      </article>
      <div class="limits">
        <article v-for="([title, detail], index) in warnings" :key="title">
          <b class="red">0{{ index + 1 }} · {{ title }}</b><small>{{ detail }}</small>
        </article>
      </div>
    </div>
    <b class="warning">23:00–01:00 · 二手验表保守避让快调</b>
    <small>现代 32xx 机芯中，3235、3255 的快调结构没有传统调历禁区。收表仍建议避开午夜瞬跳临界点，改用调时档让指针顺时针走过零点实测。</small>
  </section>
  <section v-else class="rlx-visual controls" aria-label="五大主力系列表冠、按把与外圈操控总图">
    <strong>五大主力系列表冠、按把与外圈操控总图</strong>
    <div class="choices models">
      <button v-for="(item, index) in models" :key="item.code" type="button" :aria-pressed="selected === index" @click="selected = index; position = 0">
        {{ item.name }}<small>{{ item.code }}</small>
      </button>
    </div>
    <article>
      <b :class="model.tone">{{ model.bezel }}</b>
      <svg viewBox="0 0 352 226" role="img" :aria-label="`${model.name}，${model.bezel}，表冠 ${position} 档${positions[position]}`">
        <g transform="translate(110 113)">
          <g fill="var(--vp-c-bg-soft)" stroke="currentColor" stroke-linejoin="round">
            <path d="M-60 -107H60L71 -54V54L60 107H-60L-71 54V-54Z" />
            <path d="M-44 -107V107M44 -107V107" />
            <g v-if="selected === 3" class="red">
              <g v-for="angle in [-30, 30]" :key="angle" :transform="`rotate(${angle})`">
                <rect x="90" y="-10" width="27" height="20" rx="3" /><path d="M103 -10V10M107 -10V10M111 -10V10" />
              </g>
            </g>
            <g :class="model.tone">
              <path d="M95 0H135" />
              <g class="crown" :style="{ transform: `translateX(${position * 6}px)` }">
                <rect x="95" y="-13" width="20" height="26" rx="4" /><path d="M99 -9h12M99 -3h12M99 3h12M99 9h12" />
              </g>
            </g>
            <circle r="98" /><circle r="77" fill="var(--vp-c-bg)" />
            <g :class="model.tone">
              <path v-for="tick in (selected === 2 ? 24 : 120)" :key="tick" :transform="`rotate(${tick * (selected === 2 ? 15 : 3)})`" :d="selected === 4 ? 'M-2 -96L0 -79L2 -96' : selected === 2 || tick % 10 === 0 ? 'M0 -95v8' : 'M0 -95v3'" />
              <path v-if="selected < 3" d="M-7 -92H7L0 -80Z" fill="currentColor" />
              <circle v-if="selected === 0" cy="-88" r="3" />
            </g>
            <path v-for="tick in 12" :key="tick" :transform="`rotate(${tick * 30})`" d="M0 -71v9" stroke-width="4" />
            <g v-if="selected === 3">
              <g v-for="point in ['-39 0', '39 0', '0 39']" :key="point" :transform="`translate(${point})`">
                <circle r="17" /><circle r="14" stroke-dasharray="1 3" /><path d="M0 2V-11" />
              </g>
            </g>
            <rect v-else x="39" y="-11" width="29" height="22" rx="4" />
            <path v-if="selected === 2" class="blue" d="M0 0L-39 46l-4 -6 -4 16 15 -8 -7 -2" stroke-width="2" />
            <path d="M-35 -21L0 0L52 -30" stroke-width="4" stroke-linecap="round" />
          </g>
          <g v-if="selected !== 4" :class="model.tone" font-size="10" font-weight="600">
            <text v-for="(mark, index) in (selected === 2 ? ['6', '12', '18'] : selected === 3 ? ['240', '120', '80'] : ['15', '30', '45'])" :key="mark" :transform="`rotate(${90 * (index + 1)})`" y="-79">{{ mark }}</text>
          </g>
          <text v-if="selected !== 3" x="53" y="5">28</text>
          <text v-if="selected === 4" y="-43">星期一</text>
          <g v-if="selected === 3" class="red"><text x="151" y="-62">2 点 · 启停</text><text x="158" y="71">4 点 · 停后归零</text></g>
          <text v-else-if="selected < 3" :class="model.tone" y="46" font-size="25">{{ selected ? '⇄' : '↶' }}</text>
          <circle r="5" />
        </g>
        <path d="M245 113H338" stroke="currentColor" opacity=".5" />
        <g v-for="(label, index) in positions" :key="label" :transform="`translate(${254 + index * 27} 113)`" :class="{ accent: position === index }">
          <circle r="11" stroke="currentColor" :fill="position === index ? 'var(--vp-c-brand-soft)' : 'var(--vp-c-bg)'" /><text y="5">{{ index }}</text>
        </g>
      </svg>
      <div class="choices gears">
        <button v-for="(label, index) in positions" :key="label" type="button" :aria-pressed="position === index" @click="position = index">{{ index }} · {{ label }}</button>
      </div>
      <small aria-live="polite">{{ model.code }} · {{ position }} 档｜{{ position === 0 ? '轻压表冠，顺时针旋紧，不要强拧。' : position === 1 ? '逆时针旋开，弹出后顺时针上链。' : positions[position] }}</small>
    </article>
    <article><b class="accent">试机核验 · {{ model.name }}</b><small>{{ model.note }}</small></article>
  </section>
</template>

<style scoped>
.controls, .limits, .inspection { display: grid; gap: 10px; }
.controls .choices { margin: 0; }
.controls .models { grid-template-columns: repeat(auto-fit, minmax(min(100%, 110px), 1fr)); }
.controls .gears { grid-template-columns: repeat(auto-fit, minmax(min(100%, 132px), 1fr)); }
.controls small { margin-top: 4px; }
.controls .blue { color: var(--vp-c-blue-1, var(--vp-c-indigo-1)); }
.inspection svg { max-width: 280px; }
.inspection .choices { grid-template-columns: repeat(3, 1fr); margin-bottom: 8px; }
@container (min-width: 560px) { .inspection { grid-template-columns: 1fr 1fr; } }
@media (prefers-reduced-motion: no-preference) { .crown { transition: transform .2s ease; } }
</style>
