<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ compare?: boolean }>()
const tab = ref(0)
const selected = ref(0)
const summary = ['315→324→26-330 停秒换代', '240 珍珠陀 3Hz 无停秒', '2024 PP 印记 −1/+2 s/d', 'Gyromax ＋ Spiromax']
const codes = ['26-330 S C', '26-330 S C J SE', '240 PS CI J LU', '240 HU C', 'CH 28-520 C FUS', '30-255 PS']
const meanings: Record<string, string> = {
  CH: '计时机芯，这一款支持飞返',
  '26-330': '命名源自 26.6 × 3.30 mm 基础规格（现行 5811 S C 实标 27 × 3.32 mm）的中央自动陀主力芯',
  '240': '超薄珍珠陀家族，数字是家族号',
  '28-520': '中央自动陀计时家族，搭配 CH 前缀识别',
  '30-255': '总径 31 mm（装壳直径 30.4 mm）、厚 2.55 mm 的手动双发条盒机芯',
  S: '中央秒针',
  C: '日期显示',
  J: '星期显示',
  SE: '显示一年中的第几周',
  PS: '独立小秒盘',
  CI: '瞬跳日历，5822P 用双窗显示大日期',
  LU: '月相显示',
  HU: '世界时，可同时读取多个时区的时间',
  FUS: '两地时，分别指示本地和出发地时间',
}
const families = [
  [
    '中央大陀主力',
    '315 / 324 / 26-330',
    '5711 横跨三代，5726 则在 324 基础上加入年历。',
    ['nautilus/5711', 'nautilus/5811', 'aquanaut/5167', 'cubitus/5821', 'nautilus/5726'],
  ],
  [
    '超薄偏心珍珠陀',
    'Cal. 240 家族',
    '从 5810 的双针到 5740 的万年历，都用偏心小摆陀。',
    ['nautilus/5712', 'nautilus/5740', 'nautilus/5810', 'cubitus/5822'],
  ],
  [
    '自动飞返计时',
    'CH 28-520 家族',
    '计时中按下飞返按钮，计时秒针归零并立即重新起跑。',
    ['nautilus/5980', 'nautilus/5990', 'aquanaut/5968'],
  ],
  ['现代双发条盒手动', '30-255 PS', 'Calatrava 6119 配小秒盘，手动上满链可走约 65 小时。', ['movements#pp-calibers']],
  ['复杂 / 标准石英', 'E 23-250 家族', '7010 配日历，5269 则以两根时针显示两地时间。', ['nautilus/7010', 'aquanaut/5067', 'aquanaut/5267', 'aquanaut/5269']],
] as const
const tabs = ['三代换代与印记', '背透摆轮鉴伪', '三种架构剖面']
const generations = [
  ['315 S C', '3 Hz · 21,600 vph', '日内瓦印记', '每秒振动 6 次，拉冠调时，秒针继续走。'],
  ['324 S C', '4 Hz · 28,800 vph', '日内瓦 → PP 印记', '每秒振动增至 8 次。2009 年开始改用 PP 印记，前后两种印记均可见。'],
  ['26-330 S C', '4 Hz · 28,800 vph', 'PP 印记', '2019 年起加入停秒。LIGA 镍磷弹性齿防回差第三轮（过轮）抑制秒针抖动，同时优化上链离合轮。'],
]
const balances = [
  ['Gyromax ＋ Spiromax', '转动轮缘的 C 形开槽砝码，改变摆轮惯量来调速。蓝紫线为 Silinvar 硅游丝，外端有特殊加宽曲线。'],
  ['仿芯示例 · 有卡度快慢针', '沿红色调节臂找到夹住游丝的两根限位针。拨动快慢针改变游丝的有效长度，调节走时。'],
]
const structures = [
  ['21K 金中央大陀', '26-330 S C · 实标厚 3.32 mm', '大陀绕中心轴旋转，扫过夹板上方，须在机芯上方留出一层空间。'],
  ['22K 金偏心珍珠陀', '240 基础机芯 · 厚 2.53 mm', '小陀嵌入夹板，与轮系共用高度。240 无停秒，双针款 5810 整表厚仅 6.9 mm。'],
  ['手动双发条盒', '30-255 PS · 动储 65 h', '省去自动陀，两只发条盒并排放在同一层，由表冠手动上链。'],
]
const spring = Array.from({ length: 241 }, (_, i) => {
  const a = (i * Math.PI) / 24
  const r = 4 + i / 8
  return (i ? 'L' : 'M') + r * Math.cos(a) + ' ' + r * Math.sin(a)
}).join(' ')
</script>

<template>
  <section v-if="!compare" class="pp-visual">
    <strong>百达翡丽机芯编码解码 ＋ 五大主力谱系图</strong>
    <div class="strip">
      <span v-for="label in summary" :key="label">{{ label }}</span>
    </div>
    <div class="choices codes" role="group" aria-label="选择机芯型号">
      <button v-for="(code, i) in codes" :key="code" :aria-pressed="selected === i" @click="selected = i">
        {{ code }}
      </button>
    </div>
    <article aria-live="polite" aria-atomic="true">
      <div v-for="token in codes[selected].split(' ')" :key="token" class="token">
        <b>{{ token }}</b>
        <small>{{ token === 'CH' ? '前缀' : /^\d/.test(token) ? '尺寸 / 家族号' : '功能后缀' }}</small>
        <span>{{ meanings[token] }}</span>
      </div>
    </article>
    <article class="alert">
      <b class="warning">26-330 S C J SE 是 Calatrava 5212A 周历机芯，不属于 Cubitus。</b>
      <small>2024 年推出的 Cubitus 系列中，5821 和后续的 7128 搭载 26-330 S C，自动陀饰水平横纹。5822P 搭载 240 PS CI J LU，大日历、星期和月相在 18 ms 内同步瞬跳。</small>
    </article>
    <div class="tiles families">
      <article v-for="[name, calibre, note, links] in families" :key="name">
        <b>{{ name }}</b>
        <div class="accent">{{ calibre }}</div>
        <small>{{ note }}</small>
        <nav :aria-label="name + '相关章节'">
          <a v-for="path in links" :key="path" :href="withBase('/brands/patek-philippe/' + path)">
            {{ path.split('/')[1] || 'Calatrava 6119' }}
          </a>
        </nav>
      </article>
    </div>
  </section>
  <section v-else class="pp-visual">
    <strong>三代换代、背透摆轮鉴伪与结构剖面对比</strong>
    <div class="choices" role="group" aria-label="选择对比主题">
      <button v-for="(name, i) in tabs" :key="name" :aria-pressed="tab === i" @click="tab = i">
        {{ name }}
      </button>
    </div>
    <div aria-live="polite">
      <template v-if="!tab">
        <b>315 → 324 → 26-330 换代与印记断代</b>
        <div class="tiles">
          <article v-for="([name, rate, seal, note], i) in generations" :key="name">
            <b>{{ name }}</b>
            <svg viewBox="-80 -48 160 118" role="img" :aria-label="name + ' 拉冠' + (i === 2 ? '停秒' : '不停秒')">
              <circle r="40" fill="none" stroke="var(--vp-c-text-2)" stroke-width="2" />
              <path v-for="j in 12" :key="j" :transform="'rotate(' + j * 30 + ')'" d="M0 -37V-32" stroke="currentColor" />
              <path d="M40 0H54M54 -8H63V8H54Z" stroke="currentColor" />
              <path d="M0 8V-31" stroke="currentColor" stroke-width="2" class="accent" />
              <circle r="3" />
              <g v-if="i === 2" class="red">
                <path d="M13 -7H17V7H13ZM21 -7H25V7H21Z" />
              </g>
              <path v-else d="M6 -25A26 26 0 0 1 26 0M20 -5L26 1L30 -7" fill="none" stroke="currentColor" stroke-width="2" class="accent" />
              <text y="61">{{ i === 2 ? '拉冠停秒' : '拉冠不停秒' }}</text>
            </svg>
            <div class="accent">{{ rate }}</div>
            <b>{{ seal }}</b>
            <small>{{ note }}</small>
          </article>
        </div>
        <small>2024 年起，搭载 Spiromax 游丝的 PP 印记机芯日差标准为 −1/+2 s/d。</small>
      </template>
      <template v-else-if="tab === 1">
        <b>背透摆轮鉴伪 · Gyromax + Spiromax vs 仿芯快慢针</b>
        <div class="tiles pair">
          <article v-for="([title, note], i) in balances" :key="title">
            <svg viewBox="-74 -74 148 148" role="img" :aria-label="title">
              <circle r="59" fill="none" stroke="var(--vp-c-warning-1)" stroke-width="5" />
              <path d="M-58 0H58M0 -58V58" stroke="var(--vp-c-warning-1)" stroke-width="3" />
              <path :d="spring" fill="none" :stroke="i ? 'var(--vp-c-text-2)' : 'var(--vp-c-indigo-1)'" stroke-width="1.6" />
              <g v-if="!i">
                <path d="M33 0C33 18 18 34 0 35Q-12 35 -21 29Q-10 41 3 40C24 39 36 18 35 0Z" class="blue" />
                <g v-for="j in 8" :key="j" :transform="'rotate(' + (22.5 + j * 45) + ')'">
                  <circle cy="-53" r="9" fill="var(--vp-c-bg)" />
                  <path d="M-3 -59A7 7 0 1 0 3 -59L1 -55A2.5 2.5 0 1 1 -1 -55Z" class="warning" />
                </g>
              </g>
              <g v-else>
                <path d="M34 0Q35 7 32 13M0 0L-34 -34" fill="none" stroke="currentColor" stroke-width="5" />
                <path d="M0 0L43 -26M27 -16L34 0" fill="none" stroke="currentColor" stroke-width="6" class="red" />
                <circle v-for="x in [31, 37]" :key="x" :cx="x" r="2.5" class="red" />
                <text x="32" y="-36">＋</text>
                <text x="48" y="-10">−</text>
              </g>
              <circle r="6" class="red" stroke="var(--vp-c-bg)" stroke-width="2" />
            </svg>
            <b :class="i ? 'red' : 'accent'">{{ title }}</b>
            <small>{{ note }}</small>
          </article>
        </div>
        <article class="alert">见到快慢针必高度警惕；顶级高仿也能仿无卡度砝码，必须叠加核查倒角锐度、PP 印记与机芯独立号。</article>
      </template>
      <template v-else>
        <b>三种经典架构剖面 · 中央大陀 vs 240 珍珠陀 vs 30-255 手动双发条盒</b>
        <small>上图看转轴位置，下图看侧面层次。金色表示自动陀，示意图未按比例绘制。</small>
        <div class="tiles">
          <article v-for="([title, spec, note], i) in structures" :key="title">
            <b>{{ title }}</b>
            <svg viewBox="-72 -63 144 162" role="img" :aria-label="title + '俯视与侧面剖面'">
              <circle r="56" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-text-2)" stroke-width="2" />
              <g v-if="i < 2" :transform="i ? 'translate(-25 13) scale(.47)' : ''">
                <circle r="53" fill="none" stroke="var(--vp-c-divider)" stroke-width="3" />
                <path d="M-52 0A52 52 0 0 0 52 0L8 -6H-8Z" class="warning" />
                <circle r="8" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="3" />
              </g>
              <g v-else class="accent">
                <g v-for="x in [-25, 25]" :key="x" :transform="'translate(' + x + ' 0)'">
                  <circle r="23" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="3 1" />
                  <path :d="spring" transform="scale(.56)" fill="none" stroke="currentColor" stroke-width="2" />
                  <circle r="3" />
                </g>
              </g>
              <path d="M-56 90H56" stroke="currentColor" stroke-width="4" />
              <path :d="i === 1 ? 'M-56 74H-52V88H-56ZM2 74H56V88H2Z' : 'M-56 74H56V88H-56Z'" fill="var(--vp-c-divider)" />
              <g v-if="i < 2" :transform="i ? 'translate(-25 11) scale(.47 1)' : ''">
                <path d="M-52 63H52V72H-52Z" class="warning" />
                <path d="M0 62V77" stroke="currentColor" stroke-width="4" />
              </g>
              <path v-else d="M-48 75H-2V87H-48ZM2 75H48V87H2Z" class="accent" />
            </svg>
            <div class="accent">{{ spec }}</div>
            <small>{{ note }}</small>
          </article>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.strip,
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 8px;
}
.strip span,
nav a,
.token b {
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 0.88em;
}
nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.choices,
.tiles,
.alert {
  margin-top: 10px;
}
.pp-visual .codes {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 175px), 1fr));
}
.codes button,
.token b {
  font-family: var(--vp-font-family-mono);
}
.token {
  display: grid;
  grid-template-columns: 5em 1fr;
  align-items: center;
  gap: 4px 10px;
}
.token b {
  text-align: center;
}
.token span {
  grid-column: 1 / -1;
}
.token + .token {
  margin-top: 8px;
}
.tiles svg {
  max-width: 210px;
  margin: 8px auto;
}
.alert {
  border: 1px solid var(--vp-c-warning-1);
}
@container (min-width: 480px) {
  .token {
    grid-template-columns: 5em 7em 1fr;
  }
  .token span {
    grid-column: auto;
  }
  .pp-visual .pair,
  .pp-visual .families {
    grid-template-columns: 1fr 1fr;
  }
}
@container (min-width: 540px) {
  .pp-visual .tiles:not(.pair, .families) {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
