<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { withBase } from 'vitepress'
import './diagram.css'

const props = defineProps<{ view: 'structure' | 'metals' | 'traps' }>()
const structure = ref(0)
const metal = ref(0)
const id = useId()
const structures = [
  [
    '无斜杠',
    '皮带、复合带或胶带',
    '5726A-001、5167A-001、5822P-001',
    '出生纸无 /1 却装钢链，先查表耳和后配链带。',
    'strap',
    'plain',
  ],
  [
    '/1',
    '原厂一体式金属链带',
    '5711/1A-010、5726/1A-014、5270/1R-001',
    '核对头粒、表扣和链节材质，防止拼装。',
    'links',
    'plain',
  ],
  [
    '/60',
    '原厂双表带特殊结构',
    '5980/60G-001 配丹宁小牛皮带及织物纹复合带。',
    '两条带分别验，留意缺件或后配替代品。',
    'dual',
    'plain',
  ],
  [
    '/200',
    '非金属带＋原厂圆钻圈',
    '5268/200R-010、5267/200A-001（48 颗圆钻）',
    '查镶口和钻数，再与原厂规格逐项比对。',
    'strap',
    'round',
  ],
  [
    '/1200',
    '金属链带＋原厂圆钻圈',
    '7118/1200A-001（56 颗圆钻）',
    '同时核对钻圈和链带，防止换圈或改带。',
    'links',
    'round',
  ],
  [
    '/300 · /1300',
    '原厂长方宝石圈',
    '5711/1300A-001 镶 32 颗方钻，7118/1300R-001 镶渐变锰铝榴石。',
    '5711 出生纸无 /1300 却戴方钻圈，必查后镶。',
    'links',
    'baguette',
  ],
  [
    '/1450 · /1460 · /461',
    '雪花满钻与高珠彩宝',
    '7118/1450R、5811/1460G、5268/461G',
    '按完整型号核对宝石种类、镶嵌部位和表带。',
    'links',
    'snow',
  ],
] as const
const gold = 'Au750 · 圣伯纳犬头 · PPCo'
const metals = [
  [
    'A',
    '精钢 · Acier 316L',
    '#a3b4c5',
    '无贵金属印记',
    [
      ['5711/1A-010', 'nautilus/5711'],
      ['5167A-001', 'aquanaut/5167'],
    ],
  ],
  ['J', '18K 黄金 · Or Jaune', '#e6b549', gold, [['5711J-001', 'nautilus/5711']]],
  ['R', '18K 玫瑰金 · Or Rose', '#db916d', gold, [['5712R-001', 'nautilus/5712']]],
  ['G', '18K 白金 · Or Gris', '#cac6bd', gold, [['5811/1G-001', 'nautilus/5811']]],
  ['P', '950 铂金 · Platine', '#d4e2eb', 'Pt950 · 留意表壳暗钻', [['5822P-001', 'cubitus/5822']]],
  [
    'AR',
    '精钢间玫瑰金',
    '#a3b4c5',
    '钢壳与外节，玫瑰金圈、表冠及中节。金件查 Au750。',
    [
      ['5980/1AR-001', 'nautilus/5980'],
      ['5821/1AR-001', 'cubitus/5821'],
    ],
  ],
  [
    'T',
    '钛金属 · Titane',
    '#737f8a',
    '无贵金属印记。极罕见，见于特别版或 Only Watch 拍品。',
    [['5524T', '']],
  ],
] as const
const traps = [
  [
    '同尾码，不同盘色',
    [
      ['橄榄绿', ['', '5711', '/1A-014']],
      ['蓝黑渐变', ['', '5726', '/1A-014']],
      ['橄榄绿', ['5821/1', 'A', '-001']],
      ['蓝盘', ['5821/1', 'AR', '-001']],
    ],
    '先看主型号和材质，绝不凭尾码猜盘色。',
  ],
  [
    '无 /200，原配钻圈',
    [
      ['原配 46 颗钻石', ['', '5067A-001', '']],
      ['原配 46 颗钻石', ['', '7010/1R-013', '']],
    ],
    '两款立项时已配钻圈，切勿自行补写 /200。',
  ],
  [
    '无 /1、无 /300，原配方钻时标',
    [
      ['白金链带＋棒标，限量 2,000 枚', ['5810', '/1', 'G-001']],
      ['复合带＋13 颗方钻时标，限量 1,000 枚', ['5810', '', 'G-001']],
    ],
    '尾码同为 -001，漏看 /1 容易错价。方钻在时标上。',
  ],
  [
    '同为 /1300，未必是白钻',
    [
      ['32 颗长方白钻', ['', '5711', '/1300', 'A', '-001']],
      ['68 颗渐变长方锰铝榴石', ['', '7118', '/1300', 'R', '-001']],
    ],
    '逐项核实实表与出生纸上的材质和宝石描述。',
  ],
] as const
const selected = computed(() => structures[structure.value])
const material = computed(() => metals[metal.value])
const isMetal = computed(() => props.view === 'metals')
const band = computed(() => (isMetal.value ? 'links' : selected.value[4]))
const gems = computed(() => (isMetal.value ? 'plain' : selected.value[5]))
const tint = computed(() => (isMetal.value ? material.value[2] : metals[0][2]))
const trim = computed(() => (isMetal.value && material.value[0] === 'AR' ? metals[2][2] : tint.value))
const bezel =
  'M-24-81 H24 Q33-81 39-75 L75-39 Q81-33 81-24 V24 Q81 33 75 39 L39 75 Q33 81 24 81 H-24 Q-33 81-39 75 L-75 39 Q-81 33-81 24 V-24 Q-81-33-75-39 L-39-75 Q-33-81-24-81Z'
</script>

<template>
  <section class="pp-visual">
    <template v-if="view === 'traps'">
      <strong>二手收表四大反直觉编码特例</strong>
      <div class="tiles">
        <article v-for="[title, rows, note] in traps" :key="title">
          <strong>{{ title }}</strong>
          <div v-for="[label, parts] in rows" :key="parts.join('')" class="row">
            <b
              ><span v-for="(part, i) in parts" :key="i" :class="{ accent: i % 2 === 1 }">{{ part }}</span></b
            >
            <small>{{ label }}</small>
          </div>
          <div class="warning">{{ note }}</div>
        </article>
      </div>
    </template>
    <template v-else>
      <strong>{{
        isMetal ? '材质字母全谱速查 · A / J / R / G / P / AR / T' : '结构码与原厂镶嵌矩阵'
      }}</strong>
      <div v-if="isMetal" class="choices metals">
        <button v-for="([code], i) in metals" :key="code" :aria-pressed="metal === i" @click="metal = i">
          {{ code }}
        </button>
      </div>
      <div v-else class="choices structures">
        <button
          v-for="([code], i) in structures"
          :key="code"
          :aria-pressed="structure === i"
          @click="structure = i"
        >
          {{ code }}
        </button>
      </div>
      <article class="result" aria-live="polite" aria-atomic="true">
        <svg
          viewBox="-128 -124 256 248"
          role="img"
          :aria-label="isMetal ? material[1] + ' 配色示意' : selected[1] + ' 结构示意'"
        >
          <defs>
            <linearGradient
              v-for="(color, key) in { body: tint, trim }"
              :id="id + key"
              :key="key"
              x2="100%"
              y2="30%"
            >
              <stop :stop-color="color" />
              <stop offset=".34" stop-color="#fff" />
              <stop offset=".55" :stop-color="color" />
              <stop offset="1" stop-color="#445263" />
            </linearGradient>
            <pattern :id="id + 'snow'" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#a0afbf" />
              <circle cx="4" cy="4" r="3.7" fill="white" />
              <circle cx="9" cy="9" r="2.6" fill="#e3f7ff" />
              <circle cx="3" cy="10" r="1.6" fill="white" />
              <circle cx="10" cy="3" r="1.5" fill="white" />
            </pattern>
          </defs>
          <g stroke="#526171" :fill="'url(#' + id + 'body)'">
            <g v-for="side in [0, 180]" :key="side" :transform="'rotate(' + side + ')'">
              <g v-if="band === 'links'">
                <g v-for="y in [76, 92, 108]" :key="y">
                  <rect x="-42" :y="y" width="84" height="16" rx="4" />
                  <rect x="-20" :y="y" width="40" height="16" rx="3" :fill="'url(#' + id + 'trim)'" />
                </g>
              </g>
              <g v-else>
                <path d="M-42 76H42L38 124H-38Z" :fill="band === 'dual' ? '#45648a' : '#243444'" />
                <path d="M-34 88L-31 124 M34 88L31 124" stroke="#d0d9df" stroke-dasharray="4 3" />
                <rect x="-22" y="73" width="44" height="15" rx="4" />
              </g>
            </g>
            <rect x="-99" y="-22" width="198" height="44" rx="7" />
            <path :d="bezel" transform="scale(1.09)" />
            <g :fill="'url(#' + id + 'trim)'">
              <rect x="98" y="-12" width="13" height="24" rx="4" />
              <path :d="bezel" />
            </g>
            <path v-if="gems === 'snow'" :d="bezel" :fill="'url(#' + id + 'snow)'" />
            <g v-if="gems === 'round' || gems === 'baguette'" fill="#f5fcff" stroke="#738da5">
              <g v-for="i in 8" :key="i" :transform="'rotate(' + i * 45 + ')'">
                <g v-if="gems === 'round'">
                  <circle v-for="x in [-25, -15, -5, 5, 15, 25]" :key="x" :cx="x" cy="-73" r="4.2" />
                </g>
                <g v-else>
                  <rect
                    v-for="(x, j) in [-21, -7, 7, 21]"
                    :key="x"
                    :x="x - 6"
                    y="-78"
                    width="12"
                    height="10"
                    :fill="['#fff6cd', '#ffc26e', '#ec9046', '#be5438'][j]"
                  />
                </g>
              </g>
            </g>
            <path
              :d="bezel"
              transform="scale(.8)"
              :fill="gems === 'snow' ? 'url(#' + id + 'snow)' : '#173650'"
              stroke-width="3"
            />
          </g>
          <g :stroke="gems === 'snow' ? '#20364c' : '#f4f8fb'" stroke-linecap="round">
            <path
              v-for="i in 12"
              :key="i"
              :transform="'rotate(' + i * 30 + ')'"
              d="M0-56V-48"
              stroke-width="3"
            />
            <path d="M-25-15L0 0L35-21" stroke-width="5" fill="none" />
            <circle r="4" fill="#b99052" />
          </g>
          <g v-if="band === 'dual'">
            <rect x="55" y="92" width="62" height="24" rx="12" fill="var(--vp-c-brand-soft)" />
            <text x="86" y="109" class="accent">双表带</text>
          </g>
        </svg>
        <div v-if="isMetal">
          <strong class="accent">{{ material[0] }} · {{ material[1] }}</strong>
          <div>{{ material[3] }}</div>
          <div class="examples">
            <template v-for="[code, path] in material[4]" :key="code">
              <a v-if="path" :href="withBase('/brands/patek-philippe/' + path)">{{ code }}</a>
              <b v-else>{{ code }}</b>
            </template>
          </div>
          <small>示意图只看配色，表带与印记以具体型号和年份为准。</small>
        </div>
        <div v-else>
          <strong class="accent">{{ selected[0] }} · {{ selected[1] }}</strong>
          <div>{{ selected[2] }}</div>
          <div class="warning">{{ selected[3] }}</div>
          <small>图示镶嵌方式，宝石数量以实款为准。</small>
        </div>
      </article>
    </template>
  </section>
</template>

<style scoped>
.choices,
.tiles,
.warning {
  margin-top: 8px;
}
.choices.metals {
  grid-template-columns: repeat(4, 1fr);
}
.choices.structures {
  grid-template-columns: repeat(2, 1fr);
}
.structures button:last-child {
  grid-column: 1 / -1;
}
.result {
  display: grid;
  align-items: center;
  gap: 12px;
}
.result svg {
  max-width: 250px;
}
.examples {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 12px;
}
.examples a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.row {
  margin-top: 8px;
}
.row b,
.examples {
  font-family: var(--vp-font-family-mono);
}
.row b {
  display: inline-block;
  padding: 2px 9px;
  background: var(--vp-c-bg-soft);
  border-radius: 20px;
}
.row .accent {
  background: var(--vp-c-brand-soft);
}
@container (min-width: 370px) {
  .choices.metals {
    grid-template-columns: repeat(7, 1fr);
  }
}
@container (min-width: 490px) {
  .result {
    grid-template-columns: 42% 1fr;
  }
  .choices.structures {
    grid-template-columns: repeat(5, 1fr);
  }
  .structures button:last-child {
    grid-column: span 3;
  }
  .structures button:nth-child(6) {
    grid-column: span 2;
  }
}
</style>
