<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { data as variants } from '../course/variants.data'
import { dials } from './patek/dials'
import { settingFocus, structureLabel } from './patek/structure'
import { modelExamples } from './patek/referenceModels'
import BuildReference from './patek/BuildReference.vue'
import Photo from './patek/Photo.vue'
import Quiz from './patek/Quiz.vue'
import './patek/reader.css'

type SegmentKind = 'base' | 'slash' | 'material' | 'suffix'

interface ReferenceSegment {
  kind: SegmentKind
  code: string
  label: string
  meaning: string
  isEmptySlash?: boolean
}

interface PatekReferenceCase {
  id: string
  photo: string
  ref: string
  series: string
  tag: string
  subtitle: string
  segments: readonly ReferenceSegment[]
  decodable: string[]
  requiresLookup: string[]
}

const referenceCases: PatekReferenceCase[] = [
  {
    id: '5711-1a-010',
    ref: '5711/1A-010',
    photo: '/images/general/materials/patek-nautilus-5711-steel.jpg',
    series: 'Nautilus 鹦鹉螺',
    tag: '经典钢带运动款',
    subtitle: '蓝黑盘钢王。先看 3 点日期窗，再看表壳下方的精钢链带。',
    segments: [
      {
        kind: 'base',
        code: '5711',
        label: '① 基础型号',
        meaning: '鹦鹉螺大三针日历，盘面带水平横纹。',
      },
      {
        kind: 'slash',
        code: '/1',
        label: '② 结构码',
        meaning: '这只表的 /1 对应一体式金属链带。',
      },
      {
        kind: 'material',
        code: 'A',
        label: '③ 表壳材质',
        meaning: 'Acier 精钢表壳与链带',
      },
      {
        kind: 'suffix',
        code: '-010',
        label: '④ 配置尾码',
        meaning: '5711/1A 的 -010 对应蓝黑渐变横纹盘。',
      },
    ],
    decodable: ['5711 大三针日历', '/1 金属链带，A 精钢', '蓝黑渐变盘配素圈'],
    requiresLookup: [
      '对照盘面署名和原始销售资料，核对客户说的双签盘。',
      '生产时间查档案，首次售出日期看出生纸。',
      '拿机芯刻字和停秒功能对照 324 S C、26-330 S C 两种配置。',
    ],
  },
  {
    id: '5726a-001',
    ref: '5726A-001',
    photo: '/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png',
    series: 'Nautilus 鹦鹉螺',
    tag: '无斜杠 · 皮带款',
    subtitle: '精钢年历配鳄鱼皮带。换到 5726/1A，对照表壳下方的连接处。',
    segments: [
      {
        kind: 'base',
        code: '5726',
        label: '① 基础型号',
        meaning: '鹦鹉螺年历，带月相和 24 小时显示。',
      },
      {
        kind: 'slash',
        code: '(无斜杠)',
        label: '② 结构码',
        meaning: '图中这款配黑色鳄鱼皮带，另附一条黑色复合表带。',
        isEmptySlash: true,
      },
      {
        kind: 'material',
        code: 'A',
        label: '③ 表壳材质',
        meaning: 'Acier 精钢表壳（配精钢折叠扣）',
      },
      {
        kind: 'suffix',
        code: '-001',
        label: '④ 配置尾码',
        meaning: '5726A 的 -001 对应渐变灰盘与黑色鳄鱼皮带。',
      },
    ],
    decodable: ['5726 年历月相', '精钢表壳，原装黑色鳄鱼皮带，另附黑色复合表带'],
    requiresLookup: [
      '对照 5167A，认清皮带与复合胶带的区别。',
      '检查出生纸上的盘面与表带描述，再看现配表带。',
      '从机芯刻字读出实际型号，防水标称查对应时期的资料。',
    ],
  },
  {
    id: '5726-1a-014',
    ref: '5726/1A-014',
    photo: '/images/brands/patek-philippe/study/5726_4.png',
    series: 'Nautilus 鹦鹉螺',
    tag: '带 /1 · 钢带蓝盘',
    subtitle: '钢链年历鹦鹉螺，12 点下方有星期和月份双窗。',
    segments: [
      {
        kind: 'base',
        code: '5726',
        label: '① 基础型号',
        meaning: '5726 年历月相，星期和月份并排。',
      },
      {
        kind: 'slash',
        code: '/1',
        label: '② 结构码',
        meaning: '/1 对应金属链带，A 表示精钢。对照 5726A-001 看带头。',
      },
      {
        kind: 'material',
        code: 'A',
        label: '③ 表壳材质',
        meaning: 'Acier 精钢表壳与一体式精钢链带',
      },
      {
        kind: 'suffix',
        code: '-014',
        label: '④ 配置尾码',
        meaning: '这里的 -014 对应渐变蓝盘，换到 5711/1A-014 是橄榄绿盘。',
      },
    ],
    decodable: ['5726 与皮带款同属年历月相', '/1 配金属链带，A 为精钢', '蓝色渐变盘配素圈'],
    requiresLookup: [
      '与 5711/1A-014 对照，同一尾码对应两种盘色。',
      '核对换盘、补节记录，清点随表余节。',
      '现行配置为 26-330 S QA LU 24H，早期实物另看机芯刻字。',
    ],
  },
  {
    id: '5711-1300a-001',
    ref: '5711/1300A-001',
    photo: '/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg',
    series: 'Nautilus 鹦鹉螺',
    tag: '钢链与长方钻圈',
    subtitle: '同样是橄榄绿盘钢王，沿着八角表圈找一圈长方钻。',
    segments: [
      {
        kind: 'base',
        code: '5711',
        label: '① 基础型号',
        meaning: '5711 大三针日历，3 点位置开日期窗。',
      },
      {
        kind: 'slash',
        code: '/1300',
        label: '② 结构码',
        meaning: '这只 5711 的 /1300 对应长方钻圈和金属链带。',
      },
      {
        kind: 'material',
        code: 'A',
        label: '③ 表壳材质',
        meaning: 'A 是精钢，表壳和链带都是精钢。',
      },
      {
        kind: 'suffix',
        code: '-001',
        label: '④ 配置尾码',
        meaning: '5711/1300A-001 配橄榄绿色日辉纹盘。',
      },
    ],
    decodable: ['5711/1300A-001 配橄榄绿盘、精钢链带与长方钻圈。', '5711/1A-014 也是绿盘钢链，原配素圈。'],
    requiresLookup: [
      '对照原厂资料，图中表圈有 32 颗长方钻。',
      '实物与出生纸配置不同，先核对机芯号、表壳号，再查换圈或镶嵌记录。',
      '看八个转角处的收口与相邻钻石的间距。',
    ],
  },
  {
    id: '5268-200r-010',
    ref: '5268/200R-010',
    photo: '/images/brands/patek-philippe/study/5268_5.png',
    series: 'Aquanaut Luce 手雷',
    tag: '胶带 + /200 圆钻',
    subtitle: '灰褐盘自动上链手雷，玫瑰金表圈上排着一圈圆钻。',
    segments: [
      {
        kind: 'base',
        code: '5268',
        label: '① 基础型号',
        meaning: 'Aquanaut Luce 自动上链机械款壳型（38.8 mm）',
      },
      {
        kind: 'slash',
        code: '/200',
        label: '② 结构码',
        meaning: '这只 5268 的 /200 对应圆钻表圈，搭配同色复合胶带。',
      },
      {
        kind: 'material',
        code: 'R',
        label: '③ 表壳材质',
        meaning: 'Or Rose 18K 玫瑰金表壳',
      },
      {
        kind: 'suffix',
        code: '-010',
        label: '④ 配置尾码',
        meaning: '-010 是灰褐盘配灰褐带。白盘白带款的尾码是 -001。',
      },
    ],
    decodable: ['5268 自动机械手雷', '/200 圆钻表圈，R 为 18K 玫瑰金', '灰褐色表盘配同色复合胶带'],
    requiresLookup: [
      '按原厂 5268/200R-010 的配置，表圈有 48 颗钻石，合计约 1.17 克拉。',
      '用出生纸的宝石栏、服务单与实物镶口相互核对。',
    ],
  },
  {
    id: '5821-1ar-001',
    ref: '5821/1AR-001',
    photo: '/images/brands/patek-philippe/materials/patek-cubitus-5821-1ar-two-tone.jpg',
    series: 'Cubitus 方形运动',
    tag: '双字母间金 AR',
    subtitle: '方壳大三针，表圈和链带中节的玫瑰金与两侧精钢形成对比。',
    segments: [
      {
        kind: 'base',
        code: '5821',
        label: '① 基础型号',
        meaning: 'Cubitus 大三针日历，表壳对角线为 45 mm。',
      },
      {
        kind: 'slash',
        code: '/1',
        label: '② 结构码',
        meaning: '一体式双色金属链带',
      },
      {
        kind: 'material',
        code: 'AR',
        label: '③ 表壳材质',
        meaning: 'AR 连起来读，A 是精钢，R 是 18K 玫瑰金。',
      },
      {
        kind: 'suffix',
        code: '-001',
        label: '④ 配置尾码',
        meaning: '在 5821/1AR 上，-001 对应蓝色日辉横纹盘。',
      },
    ],
    decodable: ['5821 圆角方壳大三针，/1 为金属链带。', 'AR 是精钢与 18K 玫瑰金间金。'],
    requiresLookup: [
      '表圈与链带中节是玫瑰金，表壳主体与外链节是精钢。',
      '同为 -001，精钢 5821/1A 配橄榄绿盘，间金 5821/1AR 配蓝盘。',
    ],
  },
  {
    id: '6119g-001',
    ref: '6119G-001',
    photo: '/images/brands/patek-philippe/reference-guide/patek-6119g-001-calatrava.jpg',
    series: 'Calatrava 古典正装',
    tag: '手动小三针',
    subtitle: '卡拉卓华手动小三针，沿表圈数两排巴黎钉纹。',
    segments: [
      {
        kind: 'base',
        code: '6119',
        label: '① 基础型号',
        meaning: '6119 是卡拉卓华系列，6 点位有走时小秒盘。',
      },
      {
        kind: 'slash',
        code: '(无斜杠)',
        label: '② 结构码',
        meaning: '图中配鳄鱼皮带，基础型号后面直接接材质字母。',
        isEmptySlash: true,
      },
      {
        kind: 'material',
        code: 'G',
        label: '③ 表壳材质',
        meaning: 'Or Gris 18K 白金表壳（配白金针扣）',
      },
      {
        kind: 'suffix',
        code: '-001',
        label: '④ 配置尾码',
        meaning: '6119G-001 配炭灰色竖纹盘和黑色鳄鱼皮带。',
      },
    ],
    decodable: ['6119 手动小三针，配皮带。', 'G 是白金，和 6119R 的玫瑰金对照。'],
    requiresLookup: ['观察两排巴黎钉纹与炭灰色竖纹盘。', '翻到背面确认手动 30-255 PS 机芯与双发条盒结构。'],
  },
  {
    id: '5270-1r-001',
    ref: '5270/1R-001',
    photo: '/images/brands/patek-philippe/reference-guide/patek-5270-1r-001-bracelet.jpg',
    series: '超级复杂功能时计',
    tag: '玫瑰金链带万年历计时',
    subtitle: '万年历计时配玫瑰金链带。沿着表壳下沿看水滴形链节。',
    segments: [
      {
        kind: 'base',
        code: '5270',
        label: '① 基础型号',
        meaning: '5270 把万年历和计时功能装在同一只表上。',
      },
      {
        kind: 'slash',
        code: '/1',
        label: '② 结构码',
        meaning: '这只 5270 的 /1 对应玫瑰金金属链带。',
      },
      {
        kind: 'material',
        code: 'R',
        label: '③ 表壳材质',
        meaning: 'Or Rose 18K 玫瑰金表壳与全玫瑰金表链',
      },
      {
        kind: 'suffix',
        code: '-001',
        label: '④ 配置尾码',
        meaning: '这里的 -001 对应乌木黑色日辉纹盘。',
      },
    ],
    decodable: ['5270 万年历计时，/1 配金属链带。', 'R 代表玫瑰金。'],
    requiresLookup: [
      '查看玫瑰金水滴形链节，分别清点在表链节和余节。',
      '对照手动 CH 29-535 PS Q 机芯与出生纸上的机芯号。',
    ],
  },
]

for (const ex of modelExamples) {
  if (!referenceCases.some((item) => item.ref === ex.ref)) referenceCases.push(ex)
}
for (const v of variants.filter((v) => v.brand === 'patek-philippe')) {
  const known = referenceCases.find((item) => item.ref === v.code)
  if (known) {
    known.photo = v.image
    continue
  }
  const match = v.code.match(/^(\d{2,4})(\/\d+)?([A-Z]+)(-\d+)?$/)
  const [, base, slash = '', metal = '', suffix = ''] = match ?? ['', v.base, '', '', '']
  referenceCases.push({
    id: v.code,
    ref: v.code,
    series: v.series,
    photo: v.image,
    tag: v.name,
    subtitle: v.name + ' · ' + v.metal + ' · ' + v.strap,
    segments: [
      { kind: 'base', label: '基础型号', code: base, meaning: v.series + ' · ' + v.name },
      {
        kind: 'slash',
        label: '结构码',
        code: slash || '(无斜杠)',
        isEmptySlash: !slash,
        meaning: structureLabel(base, slash, v.strap),
      },
      { kind: 'material', label: '表壳材质', code: metal, meaning: v.metal },
      { kind: 'suffix', label: '配置尾码', code: suffix, meaning: v.name },
    ],
    decodable: [v.metal + ' · ' + v.strap, v.name],
    requiresLookup: ['核对出生纸和表身编号，记录现配表带与原始配置。'],
  })
}
const selectedId = ref<string>(referenceCases[0].id)

const currentCase = computed(() => {
  return referenceCases.find((item) => item.id === selectedId.value) ?? referenceCases[0]
})

const mode = ref(0)
const search = ref('')
const segment = ref(0)
const results = computed(() => {
  const alias: Record<string, string> = { nautilus: '鹦鹉螺', aquanaut: '手雷', calatrava: '卡拉卓华' }
  const term = search.value
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/^ref\.?\s*/i, '')
    .replaceAll('双时区', '两地时')
  if (!term) return referenceCases
  const compact = term.replace(/[\s/-]/g, '')
  if (/^\d{4}[a-z0-9]*$/.test(compact) && !/\s/.test(term)) {
    return referenceCases.filter((x) => x.ref.toLowerCase().replace(/[/-]/g, '').startsWith(compact))
  }
  const tokens = term.split(/\s+/).map((t) => alias[t] || t)
  return referenceCases.filter((x) => {
    const hay = [x.ref, x.series, x.subtitle, x.tag, ...x.segments.map((s) => s.meaning)].join(' ').toLowerCase()
    return tokens.every((t) => hay.includes(t))
  })
})
watch(results, (list) => {
  if (list.length && !list.includes(currentCase.value)) selectedId.value = list[0].id
})
const active = computed(() => currentCase.value.segments[segment.value])
const quiz = referenceCases.map((item) => {
  const dial = dials[item.segments[0].code]
  return {
    name: item.ref,
    src: item.photo,
    why: item.subtitle,
    focus: dial?.code === item.ref ? dial.crop : undefined,
  }
})
const focus = computed(() => {
  const item = currentCase.value
  const model = dials[item.segments[0].code]
  if (!segment.value) return model?.code === item.ref ? model.crop : undefined
  if (segment.value === 1) {
    const setting = settingFocus(item.ref)
    if (setting) return setting
  }
  if (model?.code === item.ref) {
    if (segment.value === 1) return item.ref.includes('/200') ? [50, 34, 3] : [50, 73, 2.7]
    return segment.value === 2 ? [65, 50, 3] : [50, 50, 2.7]
  }
  if (segment.value === 3) return [50, 47, 2]
  if (segment.value === 2) return [64, 48, 2.2]
  if (item.ref.includes('/200')) return [36, 44, 3]
  if (item.ref.startsWith('5270')) return [50, 74, 2.5]
  return [50, 72, 2.5]
})
</script>
<template>
  <section id="pp-explorer" class="pp-lab">
    <div class="pp-nav">
      <button :aria-pressed="!mode" @click="mode = 0">拆解型号</button>
      <button :aria-pressed="mode === 1" @click="mode = 1">看图选编号</button>
      <button :aria-pressed="mode === 2" @click="mode = 2">反向拼写</button>
    </div>
    <BuildReference v-if="mode === 2" :examples="referenceCases" />
    <Quiz v-else-if="mode === 1" :items="quiz" />
    <div v-else class="pp-stack">
      <input
        v-model="search"
        type="search"
        aria-label="搜索百达翡丽型号、系列与功能"
        placeholder="输入 5726、手雷或 Cubitus"
        @input="segment = 0"
      />
      <select v-if="results.length" v-model="selectedId" aria-label="选择表款" @change="segment = 0">
        <option v-for="r in results" :key="r.id" :value="r.id">{{ r.ref }} · {{ r.series }}</option>
      </select>
      <small v-if="!results.length">没有找到这个编号，试着输入系列名或前四位数字。</small>
      <small v-else>共 {{ results.length }} 个配置，点上方型号切换。</small>
      <template v-if="results.includes(currentCase)">
        <div class="pp-split">
          <Photo :src="currentCase.photo" :label="currentCase.ref" :focus="focus" />
          <div class="pp-stack">
            <strong>{{ currentCase.ref }} · {{ currentCase.series }}</strong>
            <div class="pp-row">
              <button
                v-for="(s, i) in currentCase.segments"
                :key="s.kind"
                :aria-pressed="segment === i"
                @click="segment = i"
              >
                {{ s.code }}
              </button>
            </div>
            <div class="pp-note" aria-live="polite">
              <strong>{{ active.label }}</strong>
              <div>{{ active.meaning }}</div>
            </div>
            <small>点上方四段编号，对照表壳、表带与盘面。</small>
          </div>
        </div>
        <div>{{ currentCase.subtitle }}</div>
        <details v-for="(list, i) in [currentCase.decodable, currentCase.requiresLookup]" :key="i">
          <summary>{{ i ? '再对照实物与资料' : '这款表的配置' }}</summary>
          <ul>
            <li v-for="line in list" :key="line">{{ line }}</li>
          </ul>
        </details>
      </template>
    </div>
  </section>
</template>
