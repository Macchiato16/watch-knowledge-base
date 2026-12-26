<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

defineProps<{ compare?: boolean }>()
const tab = ref(0)
const families = [
  [
    '基础日历与无历',
    '3230 / 3235',
    '3230 无日历，3235 带瞬跳日历。下列均为 3235。',
    ['datejust/126334', 'submariner/126610ln', 'submariner/126610lv', 'yacht-master/126655'],
  ],
  [
    '星期日历双瞬跳',
    '3255',
    '午夜前后，弧形星期窗与 3 点日历窗瞬时切换。',
    ['day-date/128238', 'day-date/228238'],
  ],
  [
    '两地时旅行者',
    '3285',
    '本地时针可按小时独立快调，24 小时针保留出发地时间。',
    ['gmt-master-ii/126710blro', 'gmt-master-ii/126720vtnr'],
  ],
  [
    '自产计时与正装',
    '4130 / 4131 / 7140',
    '116500LN 搭载 4130，后两款搭载 4131。1908 正装表的 7140 为小三针，动储约 66 小时。',
    ['daytona/116500ln', 'daytona/126500ln', 'daytona/126506'],
  ],
] as const
const tabs = ['31xx → 32xx · 动储与无卡度鉴伪', '4130 vs 4131 · 迪通拿跨代']
const checks = [
  ['无卡度 · Microstella', '摆轮内缘有四颗微调砝码，改变转动惯量调速。图中蓝线为 Parachrom 游丝。'],
  [
    '对照 · 有卡度快慢针',
    '部分仿芯靠金属快慢针改变游丝有效长度。高仿也能做无卡度结构，不能只凭蓝色或砝码判真。',
  ],
]
const chrono = [
  ['4130 · 44 钻', '实心摆陀，Kif 缓震器。以 116500LN 为例，实心底盖遮住机芯。'],
  [
    '4131 · 47 钻',
    '镂空摆陀、Chronergy 擒纵、Paraflex 缓震器与劳力士日内瓦纹。126506 配 18K 黄金镂空摆陀和蓝宝石透明底盖。',
  ],
]
function spiral(turns: number) {
  return Array.from({ length: turns * 48 + 1 }, (_, i) => {
    const angle = (i * Math.PI) / 24
    const r = 4 + (29 * i) / (turns * 48)
    return (i ? 'L' : 'M') + r * Math.cos(angle) + ' ' + r * Math.sin(angle)
  }).join(' ')
}
const spring = spiral(5)
</script>

<template>
  <section v-if="!compare" class="rlx-visual">
    <strong>现代主力机芯 · 编号解码</strong>
    <div class="strip">
      <span
        v-for="label in [
          '31xx 老代约 48 h',
          '32xx 新代约 70 h',
          '4130 / 4131 计时约 72 h',
          '6 点小皇冠 · 新代线索',
        ]"
        :key="label"
        >{{ label }}</span
      >
    </div>
    <small>动储以 3135、3235 等代表机芯为例。盘面标记须结合具体型号断代。</small>
    <div class="tiles">
      <article v-for="[name, calibre, note, links] in families" :key="name">
        <b>{{ name }}</b>
        <div class="accent">{{ calibre }}</div>
        <small>{{ note }}</small>
        <nav :aria-label="name + '单表专章'">
          <a v-for="path in links" :key="path" :href="withBase('/brands/rolex/' + path)">{{
            path.split('/')[1].toUpperCase()
          }}</a>
        </nav>
      </article>
    </div>
  </section>
  <section v-else class="rlx-visual">
    <div class="choices">
      <button v-for="(name, i) in tabs" :key="name" :aria-pressed="tab === i" @click="tab = i">
        {{ name }}
      </button>
    </div>
    <div aria-live="polite">
      <article v-if="!tab">
        <b>同样空间，如何延长动储？</b>
        <svg viewBox="0 0 320 159" role="img" aria-label="3135 厚壁发条盒与 3235 薄壁发条盒及镂空擒纵轮对比">
          <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + (50 + i * 164) + ' 61)'">
            <circle r="40" fill="none" stroke="var(--vp-c-text-2)" :stroke-width="i ? 3 : 9" />
            <path
              :d="spiral(i ? 7 : 5)"
              :transform="i ? 'scale(1.15)' : ''"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
            />
            <circle r="5" />
            <g transform="translate(70 0)" class="accent">
              <path
                v-for="j in 15"
                :key="j"
                :transform="'rotate(' + j * 24 + ')'"
                d="M-2 -20L-1 -28 5 -28 2 -26 2 -20Z"
              />
              <circle r="20" stroke="currentColor" stroke-width="3" :fill="i ? 'none' : 'currentColor'" />
              <path
                v-for="j in 5"
                :key="j"
                :transform="'rotate(' + j * 72 + ')'"
                d="M0 0V-20"
                stroke="currentColor"
                stroke-width="3"
              />
              <circle r="5" fill="var(--vp-c-bg)" stroke="currentColor" />
            </g>
            <text x="26" y="65" font-weight="bold">{{ i ? '3235 · 约 70 h' : '3135 · 约 48 h' }}</text>
            <text x="26" y="87">{{ i ? '薄壁盒 · 镂空擒纵轮' : '常规盒壁 · 传统擒纵' }}</text>
          </g>
        </svg>
        <small
          >薄壁发条盒容纳更长的发条。Chronergy 采用镂空镍磷擒纵轮并优化几何结构，擒纵效率提高约
          15%。两者共同延长动储。</small
        >
      </article>
      <div v-else class="accent">两代均为导柱轮与垂直离合计时，动储约 72 小时。</div>
      <div class="tiles">
        <article v-for="([title, note], i) in tab ? chrono : checks" :key="title">
          <svg viewBox="-82 -72 164 144" role="img" :aria-label="title">
            <template v-if="tab">
              <circle r="66" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-text-2)" stroke-width="3" />
              <path
                v-for="j in 13"
                :key="j"
                :transform="'translate(' + (j - 7) * 9 + ' 0)'"
                :d="'M0 -' + Math.sqrt(3900 - ((j - 7) * 9) ** 2) + 'V28'"
                :stroke-width="i ? 6 : 1"
                stroke="var(--vp-c-divider)"
              />
              <g
                v-for="(x, k) in [-31, 4, 33]"
                :key="x"
                :transform="'translate(' + x + ' ' + (k === 1 ? -36 : -17) + ')'"
              >
                <circle
                  :r="k === 1 ? 18 : 14"
                  fill="var(--vp-c-bg)"
                  stroke="var(--vp-c-text-2)"
                  stroke-width="3"
                  stroke-dasharray="3 1"
                />
                <circle r="4" class="red" />
              </g>
              <path
                fill-rule="evenodd"
                :class="i ? 'warning' : ''"
                :d="
                  'M-61 0A61 61 0 0 0 61 0L10 -6H-10Z' +
                  (i ? 'M-48 8A49 49 0 0 0 -6 48L-6 15Z M48 8A49 49 0 0 1 6 48L6 15Z' : '')
                "
              />
              <circle r="11" stroke="var(--vp-c-text-2)" fill="var(--vp-c-bg)" stroke-width="4" />
              <circle r="4" />
            </template>
            <template v-else>
              <circle r="56" fill="none" stroke="var(--vp-c-yellow-1)" stroke-width="6" />
              <path d="M-54 0H54M0 -54V54" stroke="var(--vp-c-yellow-1)" stroke-width="3" />
              <path
                :d="spring"
                fill="none"
                :stroke="i ? 'var(--vp-c-text-2)' : 'var(--vp-c-indigo-1)'"
                stroke-width="1.8"
              />
              <g v-if="!i">
                <g v-for="j in 4" :key="j" :transform="'rotate(' + (45 + j * 90) + ')'" class="accent">
                  <path d="M-2 -54H2V-45H-2Z" />
                  <path d="M-6 -48H6V-41H-6Z" />
                </g>
              </g>
              <g v-else>
                <path d="M0 0L33 -42" stroke="currentColor" stroke-width="7" />
                <path d="M18 -26L23 -20M23 -32L29 -26" stroke="var(--vp-c-danger-1)" stroke-width="3" />
                <text x="49" y="-48" class="red" font-size="10">＋ / −</text>
              </g>
              <circle r="7" class="red" stroke="currentColor" stroke-width="3" />
            </template>
          </svg>
          <b :class="!tab && i ? 'red' : 'accent'">{{ title }}</b
          ><small>{{ note }}</small>
        </article>
      </div>
      <article v-if="!tab" class="alert">
        <b class="warning">二手 32xx 必上校表仪 · 排查低摆幅</b>
        <div>
          部分机芯有低摆幅反馈。满链后按机芯设定升角，多方位记录摆幅、日差与偏振，次日复测。持续偏低应送检，不能只凭日差判断机况。
        </div>
      </article>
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
.tiles {
  grid-template-columns: 1fr 1fr;
  margin-top: 10px;
}
.tiles svg {
  max-width: 235px;
}
.alert {
  margin-top: 8px;
  border: 1px solid var(--vp-c-warning-1);
}
@container (max-width:475px) {
  .tiles {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .rlx-visual button,
  .rlx-visual a {
    transition: none;
  }
}
</style>
