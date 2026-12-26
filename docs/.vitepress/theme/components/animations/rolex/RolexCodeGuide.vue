<script setup lang="ts">
import { computed, ref } from 'vue'
import Photo from '../patek/Photo.vue'
import './diagram.css'

const props = withDefaults(defineProps<{ view?: 'digits' | 'suffixes' | 'generations' }>(), {
  view: 'digits',
})
const digit = ref(0)
const suffix = ref(0)
const group = ref(0)
const front = (id: string) => 'study/' + id + '-front.jpg'
const black = front('126610ln-0001')
const rootBeer = front('126711chnr-0002')
const blue = front('126710blnr-0002')
const metals = [
  ['蚝式钢', black, '126610LN · 黑色陶瓷圈不改变钢壳的末位。'],
  ['玫瑰金钢', rootBeer, '126711CHNR · 看永恒玫瑰金中节与钢质外节的分界。'],
  ['铂金钢', 'training/case.jpg', '126622 · 铂金外圈搭配钢壳和钢带。图为表壳教学示意。'],
  [
    '黄金钢',
    'materials/rolex-gmt-master-ii-126711chnr-everose-rolesor.jpg',
    '黄金钢如 126613LN、126713GRNR。图为玫瑰金钢 126711CHNR，仅示意金钢中节结构。',
  ],
  ['白金钢', front('126334-0028'), '126334 · 狗牙圈为 18K 白金，表壳与链带为钢。'],
  ['永恒玫瑰金', front('126715chnr-0001'), '126715CHNR · 对照末位 1，外节与表耳也呈玫瑰金色。'],
  ['950 铂金', front('126506-0001'), '126506 · 冰蓝盘是识别线索，仍须核对铂金印记。'],
  [
    'RLX 钛金属',
    'materials/rolex-yacht-master-226627-rlx-titanium.jpg',
    '226627 · 现代为 RLX 五级钛，古董 4–5 位老劳曾指 14K 金。',
  ],
  ['18K 黄金', front('228238-0004'), '228238 · 表壳与元首型表带均为黄金。'],
  [
    '18K 白金',
    'daytona-rbow/rolex-daytona-126599rbow-0001-white-gold.webp',
    '126599RBOW · 白金与钢颜色相近，核对 Au750 印记与型号。',
  ],
] as const
const structures = [
  ['0 · 光圈或链带', '同系看配置。126500LN 与 126508 均配链带，前者为陶瓷测速圈。'],
  ['1 · 固定端片或右冠', '胶带迪 126518LN 不能直接换装全金链带。126710 则为右冠 GMT。'],
  ['2 · 左冠 GMT', '126720VTNR 的表冠与日历窗均移至 9 点侧。'],
  ['3 / 4 · 看镶嵌', '126334、228238 的第 5 位为 3，配狗牙圈。部分第 5 位为 4 的款式配原厂钻圈。'],
]
const codes = [
  ['LN', '黑 · Lunette Noire', black, '126610LN · Lunette 指外圈，Noir 指黑色。'],
  ['LV', '绿 · Lunette Verte', front('126610lv-0002'), '126610LV · Vert 指绿色，看圈色，盘面仍是黑色。'],
  ['LB', '蓝 · Lunette Bleue', blue, '蓝圈如 126613LB、126619LB。图为蓝黑 126710BLNR，仅示意蓝色部分。'],
  ['BLRO', '蓝红 · Bleu / Rouge', front('126710blro-0001'), '百事圈 · 蓝色夜间半圈，红色日间半圈。'],
  ['BLNR', '蓝黑 · Bleu / Noir', blue, '国米圈 · 蓝色配黑色，留意五珠带与蚝式带版本。'],
  ['GRNR', '灰黑 · Gris / Noir', front('126710grnr-0003'), '皮蛋圈 · 斜光下看灰黑分界。'],
  ['CHNR', '棕黑 · Chocolat / Noir', rootBeer, '沙士圈 · 棕黑外圈可搭配玫瑰金钢或永恒玫瑰金。'],
  ['VTNR', '绿黑 · Vert / Noir', front('126720vtnr-0001'), '雪碧圈 · 126720VTNR 的表冠在左侧。'],
  ['RBOW', '彩虹 · Rainbow', front('116595rbow-0001'), '116595RBOW · 渐变彩虹蓝宝石镶圈。此码来自英语。'],
  ['RBR', '圆钻 · Brillant', front('116595rbow-0001'), '指圆形明亮式切割钻石镶圈。对照图为 RBOW 彩虹圈。'],
  ['TBR', '梯钻 · Trapèze', front('116595rbow-0001'), '指梯形钻石镶圈。对照图为 RBOW 的梯形蓝宝石。'],
  [
    'SARU',
    '蓝宝石与红宝石 · Saphir / Rubis',
    front('116595rbow-0001'),
    '常见红蓝宝石配钻石。对照图为 RBOW，并非 SARU。',
  ],
  [
    'GV',
    '绿玻璃 · Glace Verte',
    front('126610lv-0002'),
    '指 Milgauss 绿色蓝水晶镜面。对照图为 LV 绿圈，绿色来自外圈。',
  ],
] as const
const groups = [
  [
    '潜航者跨三代',
    [
      ['16610', '5 位 · 铝质圈片，3135 机芯。'],
      ['116610LN', '初代 6 位黑水鬼 · 陶瓷圈、宽厚表耳，沿用 3135。'],
      ['126610LN', '41 mm · 表耳收窄，换装 3235，6 点字样间加小皇冠。'],
    ],
  ],
  [
    '钢迪跨两代',
    [
      ['116500LN', '4130 · 陶瓷圈外缘无金属包边，副盘环较粗。'],
      ['126500LN', '4131 · 黑陶瓷圈外加钢包边，副盘环变细，6 点加小皇冠。'],
    ],
  ],
  [
    '同头异位',
    [
      ['126508', '第 5 位 0 · 全金蚝式链带。'],
      ['126518LN', '第 5 位 1 · Oysterflex 胶带配固定端片，不可直改全金链带。'],
      ['126710BLNR-0002', '纪念型五珠带。'],
      ['126710BLNR-0003', '蚝式三排链带。配置尾码须逐款核对。'],
    ],
  ],
] as const
function splitCode(id: string) {
  if (group.value !== 2) return ['', id, '']
  const pos = id.includes('-') ? id.indexOf('-') : 4
  const end = pos === 4 ? 5 : id.length
  return [id.slice(0, pos), id.slice(pos, end), id.slice(end)]
}
const item = computed(() => (props.view === 'digits' ? metals[digit.value] : codes[suffix.value].slice(1)))
</script>

<template>
  <section class="rlx-visual">
    <template v-if="view === 'generations'">
      <strong>一处改动，编号怎么变？</strong>
      <div class="choices">
        <button v-for="([name], i) in groups" :key="name" :aria-pressed="group === i" @click="group = i">
          {{ name }}
        </button>
      </div>
      <div class="tiles" aria-live="polite">
        <article v-for="([id, note], i) in groups[group][1]" :key="id">
          <small>{{ group === 2 ? (i < 2 ? '壳带结构' : '链带配置') : '对照 ' + (i + 1) }}</small>
          <b
            ><span v-for="(part, j) in splitCode(id)" :key="j" :class="{ accent: j === 1 }">{{
              part
            }}</span></b
          >
          <div>{{ note }}</div>
        </article>
      </div>
    </template>
    <template v-else>
      <template v-if="view === 'digits'">
        <strong>末位材质码 · 数字部分最后一位</strong>
        <div class="choices metals">
          <button v-for="([name], i) in metals" :key="name" :aria-pressed="digit === i" @click="digit = i">
            {{ i }} <small>{{ name }}</small>
          </button>
        </div>
      </template>
      <template v-else>
        <strong>法语外圈字母后缀速查</strong>
        <template v-for="(label, k) in ['常规陶瓷圈', '彩宝 / 特种']" :key="label">
          <small>{{ label }}</small>
          <div class="choices">
            <button
              v-for="([code], i) in codes.slice(k * 8, k * 8 + 8)"
              :key="code"
              :aria-pressed="suffix === k * 8 + i"
              @click="suffix = k * 8 + i"
            >
              {{ code }}
            </button>
          </div>
        </template>
      </template>
      <article class="result" aria-live="polite">
        <Photo :src="'/images/brands/rolex/' + item[1]" :label="item[2]" />
        <div>
          <strong class="accent">{{ view === 'digits' ? digit : codes[suffix][0] }} · {{ item[0] }}</strong>
          <div>{{ item[2] }}</div>
        </div>
      </article>
      <template v-if="view === 'digits'">
        <strong>第 5 位结构密码</strong>
        <small>限下列六位型号。同一数字在不同系列中含义会变。</small>
        <div class="tiles">
          <article v-for="[name, note] in structures" :key="name">
            <b class="accent">{{ name }}</b
            ><small>{{ note }}</small>
          </article>
        </div>
      </template>
    </template>
  </section>
</template>

<style scoped>
.result {
  display: grid;
  grid-template-columns: minmax(110px, 38%) 1fr;
  gap: 14px;
  align-items: center;
  margin-bottom: 14px;
}
.choices.metals {
  grid-template-columns: repeat(5, 1fr);
}
.choices {
  margin-top: 6px;
}
@container (max-width: 490px) {
  .choices.metals {
    grid-template-columns: repeat(2, 1fr);
  }
  .metals small {
    display: inline;
  }
}
@container (max-width: 340px) {
  .result {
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
