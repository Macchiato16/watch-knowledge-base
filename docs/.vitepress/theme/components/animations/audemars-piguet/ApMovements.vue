<script setup lang="ts">
import { ref, useId } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ compare?: boolean }>()
const uid = useId()
const tab = ref(0)
const anniversary = ref(false)
const crown = ref(0)
const summary = ['2121→7121 超薄双针换代', '3120→4302 70h 主力', '2385→4401/4404 飞返', '2025 7138 全表冠万年历']
const families = [
  ['超薄双针 Jumbo', '2121 → 7121', '7121 提升至 4 Hz / 现行标称 52h，新增 1 档快调日历；双针无独立秒针。', ['royal-oak/15202', 'royal-oak/16202']],
  [
    '41/42mm 自动主力', '3120 → 4302 / 4308', '4302 动储 70h，离岸型 4308 动储 60h，配黑化摆陀。',
    ['royal-oak/15500', 'royal-oak/15510', 'royal-oak-offshore/15720'],
  ],
  [
    '一体式自动计时', '2385 → 4401 / 4404', '2385 密底、非飞返、40h；4401 / 4404 透底、飞返、70h。',
    ['royal-oak/26331', 'royal-oak/26239', 'royal-oak/26240', 'royal-oak-offshore/26238'],
  ],
  ['同轴双摆轮镂空', 'Cal. 3132', '3 Hz / 45h。单轴装两枚摆轮，双游丝反相布置。', ['royal-oak/15407', 'royal-oak/15416']],
  [
    '37/34/33mm 阶梯芯', '5900 / 5800 / 2713', '37mm 用 5900（60h），34mm 用 5800（50h），33mm 用 2713（石英密底）。',
    ['royal-oak/15550', 'royal-oak/77350', 'royal-oak/67650'],
  ],
  ['2025 · 150 周年创新', 'Cal. 7138', '基于 7121，厚 4.1mm，4 Hz / 55h。取消壳侧隐藏孔，但仍须避开 21:00–03:00 红色非调校区。', ['movements#lab']],
] as const
const tabs = ['2121 vs 7121 · Jumbo 换代与 50 周年陀', '2385 vs 4401 vs 4404 · 计时三代与副盘换位', '3132 同轴双摆轮 ＋ 7138 全表冠万年历']
const jumbo = [
  ['2121', '2.75 Hz / 40h', '外缘红宝石滚轮支承导轨滑环，单臂夹板固定摆轮。', '无独立快调，无停秒。'],
  ['7121', '4 Hz / 52h', '中置滚珠轴承支承双向摆陀，双臂桥横跨无卡度摆轮。', '拉出 1 档独立快调日期；双针无独立秒针，勿凭秒针停摆误判故障。'],
]
const chronos = [
  ['2385', '密底 · 非飞返 · 40h', '大小眼：3 点计分，9 点计时。', [[36, 0, 20, '分'], [-36, 0, 20, '时'], [0, 38, 14, '秒']]],
  ['4401', '透底 · 导柱轮飞返 · 70h', '等大眼：9 点计分，3 点计时。', [[-36, 0, 18, '分'], [36, 0, 18, '时'], [0, 36, 18, '秒']]],
  ['4404', '透底 · 飞返 · 70h', '离岸纵三眼：12 点计时，9 点计分，6 点走秒。', [[0, -36, 18, '时'], [-36, 0, 18, '分'], [0, 36, 18, '秒']]],
] as const
const positions = [
  ['1 / A', '上链', 0],
  ['2 / B', '避开 21:00–03:00 红区：顺转调日期，逆转调月份与闰年。', 18],
  ['3 / C', '调时（建议先调至中午附近再校历）', 36],
  ["2' / B'", '从 3 档推回半格：顺转先定周历再定星期，逆转调月相。', 18],
] as const
const spring = Array.from({ length: 161 }, (_, index) => {
  const angle = index * Math.PI / 20
  const radius = 3 + index / 5
  return (index ? 'L' : 'M') + radius * Math.cos(angle) + ' ' + radius * Math.sin(angle)
}).join(' ')
</script>

<template>
  <section v-if="!compare" class="ap-visual">
    <strong>爱彼主力机芯六大谱系总图</strong>
    <div class="strip">
      <span v-for="label in summary" :key="label">{{ label }}</span>
    </div>
    <div class="tiles pair">
      <article v-for="[name, code, note, paths] in families" :key="name">
        <b>{{ name }}</b>
        <div class="accent">{{ code }}</div>
        <small>{{ note }}</small>
        <nav :aria-label="name">
          <a v-for="path in paths" :key="path" :href="withBase('/brands/audemars-piguet/' + path)">
            {{ path.split('/')[1] || '对照实表与机芯' }}
          </a>
        </nav>
      </article>
    </div>
  </section>
  <section v-else class="ap-visual">
    <strong>三大跨代结构透视与 2025 全表冠万年历对比</strong>
    <div class="choices topics" role="group" aria-label="选择机芯对比">
      <button v-for="(label, index) in tabs" :key="label" :aria-pressed="tab === index" @click="tab = index">
        {{ label }}
      </button>
    </div>
    <div aria-live="polite">
      <div v-if="tab === 0" class="tiles pair">
        <article v-for="([code, spec, note, setting], index) in jumbo" :key="code">
          <b>Cal. {{ code }}</b> · {{ spec }}
          <svg viewBox="-90 -90 180 180" role="img" :aria-label="code + ' 背面：' + note">
            <circle r="82" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-text-2)" stroke-width="2" />
            <g v-if="!index">
              <circle r="74" fill="none" stroke="var(--vp-c-text-2)" stroke-width="4" />
              <circle v-for="angle in [45, 135, 225, 315]" :key="angle" :transform="`rotate(${angle})`" cy="-74" r="5" class="red" stroke="var(--vp-c-bg)" />
            </g>
            <g transform="translate(-23 -36)">
              <circle r="22" fill="none" stroke="var(--vp-c-warning-1)" stroke-width="3" />
              <path :d="spring" transform="scale(.49)" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="2" />
              <path :d="index ? 'M-29 0H29' : 'M0 0H29'" stroke="var(--vp-c-text-2)" stroke-width="7" stroke-linecap="round" />
              <circle r="4" class="red" />
            </g>
            <g class="warning" stroke="currentColor" fill="none">
              <path d="M-64 8L0 0L64 8" stroke-width="5" />
              <path :d="index && anniversary ? 'M-59 29L0 0L59 29' : 'M-52 38L0 0L52 38'" stroke-width="5" />
              <path d="M-64 6A64 64 0 0 0 64 6" stroke-width="10" />
            </g>
            <circle r="12" fill="var(--vp-c-bg)" stroke="var(--vp-c-text-2)" stroke-width="2" />
            <g v-if="index">
              <circle v-for="ball in 8" :key="ball" :transform="`rotate(${ball * 45})`" cy="-8" r="2" />
            </g>
            <circle r="4" />
            <text y="42" class="warning" font-weight="bold" :font-size="index && anniversary ? 12 : 21">{{ index && anniversary ? '50 YEARS' : 'AP' }}</text>
          </svg>
          <small>{{ note }}</small>
          <b class="accent">{{ setting }}</b>
          <button v-if="index" class="rotor" :aria-pressed="anniversary" aria-label="切换 7121 五十周年摆陀" @click="anniversary = !anniversary">
            {{ anniversary ? '2022 限定 50 YEARS 镂空陀' : '常规 AP 镂空金陀' }} ⇄
          </button>
        </article>
      </div>
      <div v-else-if="tab === 1" class="tiles trio">
        <article v-for="([code, spec, note, counters], index) in chronos" :key="code">
          <b>Cal. {{ code }}</b>
          <svg viewBox="-72 -72 144 144" role="img" :aria-label="code + ' ' + note">
            <circle r="66" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-text-2)" stroke-width="2" />
            <path v-for="hour in 12" :key="hour" :transform="`rotate(${hour * 30})`" d="M0 -63V-58" stroke="currentColor" stroke-width="3" />
            <g v-for="[x, y, radius, label] in counters" :key="label" :transform="`translate(${x} ${y})`" :class="label === '分' ? 'accent' : label === '时' ? 'warning' : ''">
              <circle :r="radius" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2" />
              <text y="5" fill="currentColor">{{ label }}</text>
            </g>
            <path d="M-23 -15L0 0L30 -23" fill="none" stroke="currentColor" stroke-width="3" />
            <circle r="4" class="red" />
            <text v-if="index === 2" x="36" y="5">AP</text>
          </svg>
          <b class="accent">{{ spec }}</b>
          <small>{{ note }}</small>
        </article>
      </div>
      <div v-else class="tiles pair">
        <article>
          <b>Cal. 3132 · 同轴双摆轮</b>
          <svg viewBox="-110 -94 220 188" role="img" aria-label="金色桥板下，两枚摆轮共用一根轴，红点标出相差 180° 的游丝外端">
            <defs>
              <g :id="uid + '-wheel'" fill="none">
                <circle r="51" stroke="var(--vp-c-warning-1)" stroke-width="5" />
                <path d="M-51 0H51M0 -51V51" stroke="var(--vp-c-divider)" stroke-width="4" />
                <path :d="spring" stroke="var(--vp-c-brand-1)" stroke-width="2" />
                <circle cx="35" r="5" fill="var(--vp-c-danger-1)" />
              </g>
            </defs>
            <path d="M0 -69V47" stroke="var(--vp-c-text-2)" stroke-width="5" />
            <use :href="'#' + uid + '-wheel'" transform="translate(0 47) scale(1.45 .65) rotate(180)" />
            <use :href="'#' + uid + '-wheel'" transform="translate(0 -27) scale(1.45 .65)" />
            <path d="M-91 -63L-65 -79H65L91 -63H65L51 -69H-51L-65 -63Z" class="warning" />
            <circle v-for="height in [-74, -27, 47]" :key="height" :cy="height" r="5" />
          </svg>
          <small>金桥下的上下摆轮共用一根轴。红点标出两根游丝的外端，彼此相差 180°。</small>
        </article>
        <article>
          <b>Cal. 7138 · 全表冠万年历</b>
          <svg viewBox="0 0 220 188" role="img" :aria-label="'取消四个侧面调校孔，表冠位于 ' + positions[crown][0] + ' 档'">
            <path d="M47 20H107L142 55V119L107 154H47L12 119V55Z" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-text-2)" stroke-width="3" />
            <circle cx="77" cy="87" r="57" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)" stroke-width="2" />
            <g v-for="angle in [45, 135, 225, 315]" :key="angle" :transform="`translate(77 87) rotate(${angle}) translate(0 -68)`" fill="none" stroke="var(--vp-c-danger-1)" stroke-width="2">
              <circle r="6" />
              <path d="M0 -8V8" />
            </g>
            <text x="77" y="81">All-in-One</text>
            <text x="77" y="101">Crown</text>
            <path :d="`M142 87H${156 + positions[crown][2]}`" stroke="var(--vp-c-text-2)" stroke-width="4" />
            <g :transform="`translate(${156 + positions[crown][2]} 87)`">
              <rect x="-9" y="-18" width="18" height="36" rx="4" class="accent" />
              <path d="M-6 -10H6M-6 0H6M-6 10H6" stroke="var(--vp-c-bg)" stroke-width="2" />
              <text y="-26">{{ positions[crown][0] }}</text>
            </g>
            <text x="110" y="180">取消 4 个表壳侧面调校孔</text>
          </svg>
          <div class="choices crown" role="group" aria-label="选择表冠档位">
            <button v-for="([label], index) in positions" :key="label" :aria-pressed="crown === index" @click="crown = index">{{ label }}</button>
          </div>
          <small>{{ positions[crown][0] }} 档 · {{ positions[crown][1] }}</small>
        </article>
      </div>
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
nav a {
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
.rotor {
  margin-top: 10px;
}
.ap-visual .topics,
.ap-visual .pair,
.ap-visual .trio {
  grid-template-columns: 1fr;
}
.ap-visual .crown {
  grid-template-columns: repeat(auto-fit, minmax(44px, 1fr));
}
.tiles svg {
  max-width: 220px;
  margin: 8px auto;
}
.rotor {
  width: 100%;
}
@container (min-width: 480px) {
  .ap-visual .pair {
    grid-template-columns: 1fr 1fr;
  }
}
@container (min-width: 540px) {
  .ap-visual .topics,
  .ap-visual .trio {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
