<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ loupe?: boolean }>()
const lock = ref(0)
const metal = ref(0)
const active = ref(0)
const marks = [
  [
    ['一横', '126334 白金钢日志型', []],
    ['两点', '228238 黄金星期日历型', [4, 4]],
    ['一点', '228236 铂金星期日历型', [4]],
  ],
  [
    ['三等点', '126610LN 钢款潜航者日历型', [4, 4, 4]],
    ['中大边小', '126711CHNR 玫瑰金钢、126715CHNR 全金', [3, 5.5, 3]],
    ['中小边大', '126506 铂金迪通拿', [5, 3, 5]],
  ],
] as const
const mark = computed(() => marks[lock.value][metal.value])
const names = ['蚝式钢', '18K 金', '950 铂金']
const tips = [
  [
    '内影圈刻字对齐',
    26,
    29,
    '现代常见布局中，左半圈 7–11 点看 X，右半圈 1–5 点看 R，分别与小时刻度对照。12 点看小皇冠，6 点核对 8 位随机序列号。',
    '轻微偏移不能单独判假。图中序列号为占位符。',
  ],
  [
    '6 点激光防伪小皇冠 LEC',
    34,
    85,
    '用 10 倍镜从侧面打斜光，缓慢转动镜面找微点轮廓。通常正视很难看清，图中已放大。',
    '约 152 个微点是表行常见说法，不宜数点定真伪。内含 S 多见于早期售后更换镜面。',
  ],
  [
    '6 点盘面断代标记',
    50,
    64,
    '看盘面印字。旧款多为 SWISS MADE，许多 32xx 和 4131 新款在两词间印有小皇冠。',
    '与镜面上的激光标记分开看。过渡款、售后换盘须另核年份与机芯。',
  ],
  [
    '2.5 倍小窗凸透镜与表耳锐度',
    84,
    33,
    '正视检查日历放大约 2.5 倍的效果。现代小窗采用双面防反光镀膜，留意异常强烈的紫色反光。',
    '再比较同款左右表耳的棱线与厚度。原本对称的壳型若明显失衡，须排查重度翻新。',
  ],
] as const
const crown = 'M-30 -10 L-14 7 -16 -18 -5 5 0 -22 5 5 16 -18 14 7 30 -10 19 20 Q0 28 -19 20 Z'
const beads = [
  [-30, -10],
  [-16, -18],
  [0, -22],
  [16, -18],
  [30, -10],
]
</script>

<template>
  <section v-if="loupe" class="rlx-visual">
    <strong>10 倍镜 · 四处防伪与工艺细节</strong>
    <div class="tiles">
      <div class="face">
        <svg viewBox="-160 -160 320 320" aria-hidden="true">
          <path
            d="M-116 -147H-85V-95H85V-147H116L144 0 116 147H85V95H-85V147H-116L-144 0Z"
            fill="var(--vp-c-divider)"
            stroke="var(--vp-c-text-2)"
          />
          <circle r="149" fill="var(--vp-c-bg)" stroke="var(--vp-c-text-2)" stroke-width="6" />
          <circle r="124" fill="var(--vp-c-bg-soft)" stroke="var(--vp-c-divider)" />
          <g v-for="i in 12" :key="i" :transform="'rotate(' + i * 30 + ')'">
            <text v-if="i !== 6 && i !== 12" :x="i < 6 ? 15 : -15" y="-130" font-size="11" letter-spacing="1">
              ROLEX
            </text>
            <rect v-if="i !== 3" x="-3" y="-114" width="6" height="17" rx="1" />
          </g>
          <path :d="crown" transform="translate(0 -135) scale(.29)" />
          <text y="139" font-size="10" letter-spacing="2">••••••••</text>
          <path
            :d="['M-77 -67L-112 -65', 'M-51 112H-17', 'M0 45V74', 'M109 -54L101 -22'][active]"
            stroke="var(--vp-c-brand-1)"
            stroke-width="2"
            fill="none"
          />
          <path
            d="M-56 -32L0 0 74 -43"
            stroke="currentColor"
            stroke-width="6"
            fill="none"
            stroke-linecap="round"
          />
          <circle r="6" class="accent" />
          <rect
            x="74"
            y="-19"
            width="54"
            height="38"
            rx="13"
            fill="var(--vp-c-bg)"
            stroke="var(--vp-c-text-2)"
            stroke-width="2"
          />
          <text x="101" y="8" font-size="23" font-weight="bold">28</text>
          <text y="87" font-size="10">SWISS　　 MADE</text>
          <path :d="crown" transform="translate(0 83) scale(.2)" />
          <path
            :d="crown"
            transform="translate(0 111) scale(.45)"
            stroke="var(--vp-c-brand-1)"
            stroke-width="4"
            stroke-dasharray="2 5"
            fill="none"
          />
        </svg>
        <button
          v-for="([name, x, y], i) in tips"
          :key="name"
          :style="{ left: x + '%', top: y + '%' }"
          :aria-label="i + 1 + ' ' + name"
          :aria-pressed="active === i"
          @click="active = i"
        >
          {{ i + 1 }}
        </button>
      </div>
      <article aria-live="polite">
        <b class="accent">{{ active + 1 }} · {{ tips[active][0] }}</b>
        <div>{{ tips[active][3] }}</div>
        <small>{{ tips[active][4] }}</small>
      </article>
    </div>
  </section>
  <section v-else class="rlx-visual">
    <div class="choices">
      <button
        v-for="(name, i) in ['Twinlock 双扣锁（100 m）', 'Triplock 三扣锁（100–300 m）']"
        :key="name"
        :aria-pressed="lock === i"
        @click="lock = i"
      >
        {{ name }}
      </button>
    </div>
    <div class="choices">
      <button v-for="(name, i) in names" :key="name" :aria-pressed="metal === i" @click="metal = i">
        {{ name }}
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <svg viewBox="0 0 320 208" role="img" :aria-label="names[metal] + '表冠，' + mark[0]">
        <g transform="translate(82 91)">
          <circle
            r="68"
            fill="var(--vp-c-bg)"
            stroke="var(--vp-c-text-2)"
            stroke-width="10"
            stroke-dasharray="4 3.12"
          />
          <circle r="60" fill="none" stroke="var(--vp-c-divider)" stroke-width="3" />
          <g transform="translate(0 -11) scale(1.23)" :class="['', 'warning', 'accent'][metal]">
            <path :d="crown" />
            <circle v-for="[x, y] in beads" :key="x" :cx="x" :cy="y" r="3.6" />
            <ellipse cy="17" rx="15" ry="3.5" fill="var(--vp-c-bg)" />
          </g>
          <rect v-if="!mark[2].length" x="-19" y="29" width="38" height="6" rx="3" />
          <circle
            v-for="(r, i) in mark[2]"
            :key="i"
            :cx="(i - (mark[2].length - 1) / 2) * 17"
            cy="32"
            :r="r"
          />
        </g>
        <g transform="translate(170 91)">
          <path d="M0 -55H30V55H0 M40 -33H98V33H40Z" fill="var(--vp-c-divider)" />
          <path
            d="M36 -19H-2V19H36 M45 -19H100V19H45"
            stroke="var(--vp-c-text-2)"
            stroke-width="9"
            fill="none"
          />
          <path d="M0 0H135" stroke="currentColor" stroke-width="14" />
          <path
            d="M106 -44H136V44H106"
            fill="none"
            stroke="var(--vp-c-text-2)"
            stroke-width="11"
            stroke-linejoin="round"
          />
          <g v-for="s in [-1, 1]" :key="s" :transform="'scale(1 ' + s + ')'">
            <rect x="111" y="8" width="18" height="27" rx="4" />
            <circle v-for="x in lock ? [48, 69] : [48]" :key="x" :cx="x" cy="11" r="5" />
            <circle
              v-if="lock"
              cx="41"
              cy="30"
              r="7"
              fill="var(--vp-c-black)"
              stroke="var(--vp-c-brand-1)"
              stroke-width="2"
            />
          </g>
          <path v-if="lock" d="M41 -39V-56H100" fill="none" stroke="var(--vp-c-brand-1)" />
          <text v-if="lock" x="76" y="-64" class="accent">外置 O 形圈</text>
        </g>
        <text x="82" y="193">{{ mark[0] }}</text>
        <text x="240" y="193">把管剖面示意</text>
      </svg>
      <article>
        <b class="accent">{{ names[metal] }}表冠 · {{ lock ? '三重' : '双重' }}防水系统</b>
        <div>{{ mark[1] }}</div>
        <small>{{
          lock ? '旋松后观察把管外侧额外的黑色 O 形圈。' : '一横常见于现代钢冠。古董表与更换过的表冠须另核。'
        }}</small>
        <strong class="warning">间金沙士 126711CHNR 也用中大边小的实心 18K 金冠，不能据此判全金。</strong>
        <small>上列深度仅指示例表款。整表防水须看具体型号，二手表下水前应做防水测试。</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
.face {
  position: relative;
  width: 100%;
  max-width: 380px;
  margin: auto;
}
.face button {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 44px;
  border-radius: 50%;
  box-shadow: 0 2px 8px var(--vp-c-divider);
}
.face button[aria-pressed='true'] {
  color: var(--vp-c-bg);
  background: var(--vp-c-brand-1);
}
article > * {
  display: block;
  margin: 6px 0;
}
@container (max-width:540px) {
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
