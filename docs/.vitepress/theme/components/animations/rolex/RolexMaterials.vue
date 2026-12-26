<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import './diagram.css'

defineProps<{ cards?: boolean }>()
const rows = [
  ['904L 蚝式钢', '末位 0', '对光看拉丝方向和镜面分界，深磕处勿磨平棱线。'],
  ['18K 黄金 / 白金 / 永恒玫瑰金', '末位 8 / 9 / 5', '先看表耳厚度与贵金属印记，反复抛光会损失金属。'],
  ['950 铂金', '末位 6', '检查镜面波纹与边缘圆钝，交由熟悉铂金的技师处理。'],
  ['RLX 五级钛', '末位 7', '核对原厂缎面纹理，局部亮斑需专业评估，避免自行打磨。'],
  ['金钢与铂金钢', '末位 1 / 2 / 3 / 4', '异材质需分区处理。保留狗牙尖角与铂金圈喷砂底纹。'],
  ['Cerachrom 陶瓷外圈', '先查外沿', '崩边与裂纹无法抛补，按更换圈片的成本评估。'],
  ['天然石与陨石表盘', '斜光看盘', '区分天然纹理与裂隙、氧化斑，勿用抛光剂清洁。'],
]
const filter = ref(0)
const filters = ['全部材质', '浅痕可专业修整', '不可抛补']
const modes = [
  [
    '白金钢',
    '4',
    '126334',
    '18K 白金',
    'text-1',
    'Rolesor · 这五处仅狗牙圈是白金，表冠、中壳和整条链带都是钢。',
  ],
  [
    '玫瑰金钢',
    '1',
    '126711CHNR',
    '18K 永恒玫瑰金',
    'red-2',
    'Rolesor · 与全金款同样采用实心 18K 金 Triplock 表冠。绝不能单凭表冠判全金！',
  ],
  [
    '黄金钢',
    '3',
    '126613LN',
    '18K 黄金',
    'yellow-1',
    'Rolesor · 沿链带中线看黄金中节，两侧外节与表耳仍为钢。',
  ],
  [
    '铂金钢',
    '2',
    '126622',
    '950 铂金',
    'indigo-2',
    'Rolesium · 铂金外圈的凸字经过抛光，与喷砂底面形成反差。',
  ],
  [
    '全贵金属',
    '5 / 8 / 9',
    '228238',
    '18K 黄金',
    'yellow-1',
    '以末位 8 的黄金链带款为例。5 为永恒玫瑰金，9 为白金。另有配 Oysterflex 的贵金属表款。',
  ],
] as const
const selected = ref(0)
const mode = computed(() => modes[selected.value])
const uid = useId()
const parts = ['外圈', '表冠', '中壳与表耳', '链带中节', '链带外节']
const pins = [
  [218, 94],
  [261, 160],
  [102, 59],
  [160, 290],
  [196, 282],
]
const precious = (i: number) =>
  i === 0 || selected.value === 4 || ([1, 2].includes(selected.value) && [1, 3].includes(i))
const paint = (i: number) => 'url(#' + uid + (precious(i) ? 'gold' : 'steel') + ')'
const ceramic = computed(() => [1, 2].includes(selected.value))
</script>

<template>
  <section v-if="cards" class="rlx-visual">
    <div class="choices">
      <button v-for="(label, i) in filters" :key="label" :aria-pressed="filter === i" @click="filter = i">
        {{ label }}
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <template v-for="([name, code, note], i) in rows" :key="name">
        <article v-if="!filter || filter === (i < 5 ? 1 : 2)">
          <small>{{ code }}</small
          ><b>{{ name }}</b>
          <div :class="i < 5 ? 'green' : 'red'">{{ filters[i < 5 ? 1 : 2] }}</div>
          <small>{{ note }}</small>
        </article>
      </template>
    </div>
  </section>
  <section v-else class="rlx-visual">
    <strong>Rolesor 金钢、Rolesium 铂金钢与全贵金属</strong>
    <div class="choices">
      <button
        v-for="([name, code], i) in modes"
        :key="name"
        :aria-pressed="selected === i"
        @click="selected = i"
      >
        {{ name }}<small>末位 {{ code }}</small>
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <svg viewBox="0 0 320 320" role="img" :aria-label="mode[0] + '五处用料分区示意'">
        <defs>
          <linearGradient
            v-for="(tone, i) in ['text-2', mode[4]]"
            :key="tone"
            :id="uid + (i ? 'gold' : 'steel')"
          >
            <stop
              v-for="(opacity, j) in [0.85, 0.24, 0.64, 0.35, 0.95]"
              :key="j"
              :offset="j / 4"
              :stop-color="'var(--vp-c-' + tone + ')'"
              :stop-opacity="opacity"
            />
          </linearGradient>
        </defs>
        <g stroke="var(--vp-c-text-2)" stroke-width=".8">
          <g v-for="side in [1, -1]" :key="side" :transform="'translate(160 160) scale(1 ' + side + ')'">
            <g v-for="i in 4" :key="i" :transform="'translate(0 ' + (80 + i * 18) + ')'">
              <rect
                v-for="x in [-48, 19]"
                :key="x"
                :x="x"
                y="-10"
                width="29"
                height="20"
                rx="4"
                :fill="paint(4)"
              />
              <rect x="-19" y="-15" width="38" height="19" rx="3" :fill="paint(3)" />
            </g>
            <path d="M-88 0 Q-77 48 -67 114 L-49 111 V77 H49 V111 L67 114 Q77 48 88 0" :fill="paint(2)" />
          </g>
          <rect x="247" y="145" width="23" height="30" rx="5" :fill="paint(1)" />
          <path v-for="i in 6" :key="i" :d="'M252 ' + (142 + i * 5) + 'h16'" />
          <circle cx="160" cy="160" r="94" fill="var(--vp-c-bg)" />
          <circle cx="160" cy="160" r="94" :fill="paint(0)" />
          <circle
            v-if="ceramic"
            cx="160"
            cy="160"
            r="85"
            fill="none"
            stroke="var(--vp-c-text-1)"
            stroke-width="12"
          />
          <circle
            v-else
            cx="160"
            cy="160"
            r="85"
            fill="none"
            :stroke-dasharray="selected === 3 ? '4 18.25' : '1 3.45'"
            stroke-width="12"
          />
          <circle cx="160" cy="160" r="76" fill="var(--vp-c-bg-alt)" />
        </g>
        <g transform="translate(160 160)">
          <path
            v-for="i in 60"
            :key="i"
            :transform="'rotate(' + i * 6 + ')'"
            :d="i % 5 ? 'M0 -71v3' : 'M0 -69v12'"
            :stroke-width="i % 5 ? 1 : 5"
            stroke="currentColor"
          />
          <text y="-28" class="accent" font-weight="bold">{{ mode[1] }}</text>
          <path
            d="M-31 -19L0 0 44 -26"
            fill="none"
            stroke="currentColor"
            stroke-width="5"
            stroke-linecap="round"
          />
          <path d="M-6 -12L23 45" stroke="var(--vp-c-brand-1)" stroke-width="2" />
          <circle r="5" class="accent" />
        </g>
        <g v-for="([x, y], i) in pins" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
          <circle r="12" :class="precious(i) ? 'accent' : ''" />
          <text y="5" fill="var(--vp-c-bg)" font-weight="bold">{{ i + 1 }}</text>
        </g>
      </svg>
      <article>
        <b>{{ mode[0] }} · {{ mode[2] }}</b>
        <small>示意色用于区分用料，链节形状简化。</small>
        <div v-for="(name, i) in parts" :key="name" class="part" :class="{ accent: precious(i) }">
          <span>{{ i + 1 }} {{ name }}</span
          ><b>{{ precious(i) ? mode[3] : '蚝式钢' }}{{ !i && ceramic ? '圈座＋陶瓷圈片' : '' }}</b>
        </div>
        <strong :class="selected === 1 ? 'warning' : 'accent'">{{ mode[5] }}</strong>
      </article>
    </div>
  </section>
</template>

<style scoped>
.part {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.part span {
  flex-shrink: 0;
}
.part b {
  text-align: right;
}
.choices {
  margin-top: 8px;
}
@container (max-width: 530px) {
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
