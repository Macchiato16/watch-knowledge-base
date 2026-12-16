<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { dials, framing } from './patek/dials'
import Quiz from './patek/Quiz.vue'
import Photo from './patek/Photo.vue'
import './patek/reader.css'
import { withBase } from 'vitepress'

type CaseGroupId = 'all' | 'nautilus-men' | 'nautilus-ladies' | 'cubitus' | 'aquanaut'
type DialFeatureId =
  | 'all'
  | 'two-hand'
  | 'three-hand-3'
  | 'three-hand-6'
  | 'three-hand-nodate'
  | 'travel-time'
  | 'chronograph'
  | 'calendar-moonphase'
type BezelSideId = 'all' | 'plain-no-pusher' | 'diamond-bezel' | 'side-pushers'

interface FilterOption<T extends string> {
  id: T
  label: string
  hint?: string
}

interface WatchAnchorCard {
  ref: string
  title: string
  series: string
  caseGroup: Exclude<CaseGroupId, 'all'>
  dialFeatures: Exclude<DialFeatureId, 'all'>[]
  bezelSides: Exclude<BezelSideId, 'all'>[]
  anchor: string
  confusion: string
  href: string
}

const caseOptions: FilterOption<CaseGroupId>[] = [
  { id: 'all', label: '全部（24款）' },
  { id: 'nautilus-men', label: '八角双耳 + 水平横纹（男款鹦鹉螺 8款）' },
  { id: 'nautilus-ladies', label: '八角双耳 + 起伏波浪纹（女款鹦鹉螺 2款）' },
  { id: 'cubitus', label: '圆角方形 + 水平横纹（Cubitus 方形系列 3款）' },
  { id: 'aquanaut', label: '八角无左耳 + 棋盘格纹（男女款手雷 11款）' }
]

const dialOptions: FilterOption<DialFeatureId>[] = [
  { id: 'all', label: '全部' },
  { id: 'two-hand', label: '无秒针无日历（纯粹双针）' },
  { id: 'three-hand-3', label: '大三针 + 3点日历窗' },
  { id: 'three-hand-6', label: '大三针 + 6点日历窗' },
  { id: 'three-hand-nodate', label: '大三针无日历（高珠 / 雪花满钻）' },
  { id: 'travel-time', label: '双时针 + 昼夜窗（两地时）' },
  { id: 'chronograph', label: '带计时副盘（右侧按键）' },
  { id: 'calendar-moonphase', label: '带月相（年历/万年历/大日历/动储）' }
]

const bezelOptions: FilterOption<BezelSideId>[] = [
  { id: 'all', label: '全部' },
  { id: 'plain-no-pusher', label: '素圈无侧键' },
  { id: 'diamond-bezel', label: '原厂钻圈 / 宝石满镶' },
  { id: 'side-pushers', label: '壳侧带凸出计时/快调键' }
]

const watchCatalog: WatchAnchorCard[] = [
  // 1. 男款鹦鹉螺 (8款)
  {
    ref: 'Ref. 5711',
    title: 'Nautilus 经典大三针日历',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher', 'diamond-bezel'],
    anchor:
      '40mm 经典三件式旋入表壳 + 3点日历窗（黑蓝盘与早期皮带款无框，白盘/玫瑰金/绿盘等带金属框），链带款全周期沿用传统外置翻盖安全锁扣（Flip-Lock，无免工具微调延伸），覆盖精钢 / 玫瑰金 / 早期白金与黄金皮带（5711G / 5711J）/ 铂金。',
    confusion:
      '易混 5811（41mm 常规仅白金蓝盘、两件式一体底壳、标配白金立体日历框与每侧 2mm 可锁微调扣）与 5810（无秒针无日历）。',
    href: '/brands/patek-philippe/nautilus/5711'
  },
  {
    ref: 'Ref. 5811',
    title: 'Nautilus 新一代 41mm 白金大三针',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher', 'diamond-bezel'],
    anchor:
      '41mm 两件式一体底壳（无传统底盖接缝），常规量产仅出 18K 白金蓝盘（5811/1G-001，另有 2025 满钻高珠白金版 5811/1460G-001），标配白金立体日历框与每侧 2mm（合计 2 或 4mm）可锁定微调表扣。',
    confusion:
      '易混 5711/1A（40mm 精钢或金款、三件式结构、底壳可见明显接缝，且链带款全周期为传统 Flip-Lock 无免工具微调）。',
    href: '/brands/patek-philippe/nautilus/5811'
  },
  {
    ref: 'Ref. 5810',
    title: 'Nautilus 50周年超薄双针',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['two-hand'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '41mm 现代白金鹦鹉螺唯一“无秒针、无日历窗”纯粹双针盘面，厚仅 6.9mm（链带棒标 5810/1G-001 / 织物纹复合带·素圈配 13 颗长方钻时标 5810G-001）；翻看背透可见 240 珍珠陀刻有“50 1976 - 2026”。',
    confusion:
      '易混 5711 / 5811（均有中置大秒针与 3 点日历窗）；另须区分 2026 W&W 同场发布的 38mm 铂金双针 5610/1P-001（9 点壳侧嵌钻，限量 2,000 枚）。',
    href: '/brands/patek-philippe/nautilus/5810'
  },
  {
    ref: 'Ref. 5712',
    title: 'Nautilus 动储月相指针日历',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['calendar-moonphase'],
    bezelSides: ['plain-no-pusher'],
    anchor: '圆八角表壳配标志性“不对称三小盘”布局：10点动储扇区、7点月相与指针日历同轴、4点偏心小秒盘。',
    confusion:
      '鹦鹉螺唯一不对称盘面（一眼区隔对称月相 5726）；重点区分带 /1 链带款与无 /1 皮带款（固定端粒不可互改）。',
    href: '/brands/patek-philippe/nautilus/5712'
  },
  {
    ref: 'Ref. 5726',
    title: 'Nautilus 年历月相 24 小时',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['calendar-moonphase'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '盘面完全左右对称：12点并排“星期/月份”双矩形窗 + 6点竖向矩形日历窗与 24 小时/月相圈，壳侧无凸出按键（后期/现行已换装支持停秒的 Cal. 26-330 S QA LU 24H）。',
    confusion:
      '易混 5740（万年历无 12 点双矩形窗，改为 3/6/9 三圆盘且表壳极薄仅 8.42mm）与 5712（不对称盘面）。',
    href: '/brands/patek-philippe/nautilus/5726'
  },
  {
    ref: 'Ref. 5980',
    title: 'Nautilus 单体飞返计时',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['chronograph'],
    bezelSides: ['side-pushers', 'diamond-bezel'],
    anchor:
      '仅表壳右侧有两枚计时按键（左耳完整无按键），6点位单个“同轴盘中盘”双圈累计器 + 3点位矩形日历窗；2024 白金丹宁带 5980/60G-001（Cal. CH 28-520 C/522）仍在产，另有满钻高珠 5980/1400。',
    confusion:
      '易混 5990（左耳裂开变成上 +1h / 下 -1h 两枚按键、共四按键，且 12 点为指针日历、左右有 LOCAL/HOME 窗）。',
    href: '/brands/patek-philippe/nautilus/5980'
  },
  {
    ref: 'Ref. 5990',
    title: 'Nautilus 双时区飞返计时',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['travel-time', 'chronograph'],
    bezelSides: ['side-pushers', 'diamond-bezel'],
    anchor:
      '左耳集成上 +1h / 下 -1h 两枚时区快调键、右侧两枚计时键（全系唯一四侧键），12点指针日历 + 9/3点 LOCAL/HOME 昼夜窗；另有高珠钻圈版 5990/1422G。',
    confusion: '易混 5980（左耳完好无按键、仅有右侧双计时键、3点位方窗日历与 6 点双圈盘中盘）。',
    href: '/brands/patek-philippe/nautilus/5990'
  },
  {
    ref: 'Ref. 5740',
    title: 'Nautilus 超薄万年历',
    series: '男款鹦鹉螺',
    caseGroup: 'nautilus-men',
    dialFeatures: ['calendar-moonphase'],
    bezelSides: ['plain-no-pusher'],
    anchor: '仅出 18K 白金蓝盘，12点无矩形窗而是 3/6/9 三枚对称万年历圆盘，厚度仅 8.42mm（最薄复杂鹦鹉螺）。',
    confusion: '易混 5726（12点有并排星期月份矩形窗、表壳明显更厚达 11.3mm）。',
    href: '/brands/patek-philippe/nautilus/5740'
  },

  // 2. 女款鹦鹉螺 (2款)
  {
    ref: 'Ref. 7010',
    title: 'Nautilus 女款石英钻圈',
    series: '女款鹦鹉螺',
    caseGroup: 'nautilus-ladies',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['diamond-bezel'],
    anchor:
      '32mm 仅 18K 贵金属小表径（含 2025 白金蔚蓝盘 7010G-013）+ 水平起伏波浪纹，日历窗位于 3 点位，全系标配 46 颗圆钻表圈（现行官标约 0.8 ct）且均为密底石英跳秒。',
    confusion:
      '易混 7118（35.2mm、常规日历窗在 6 点位、背透自动机械扫秒，分素圈、56 钻 /1200、锰铝榴石圈 /1300R 及雪花满钻高珠）。',
    href: '/brands/patek-philippe/nautilus/7010'
  },
  {
    ref: 'Ref. 7118',
    title: 'Nautilus 女款自动机械',
    series: '女款鹦鹉螺',
    caseGroup: 'nautilus-ladies',
    dialFeatures: ['three-hand-6', 'three-hand-nodate'],
    bezelSides: ['plain-no-pusher', 'diamond-bezel'],
    anchor:
      '35.2mm 表径 + 水平起伏波浪纹，常规款日历窗位于 6 点位，背透自动机械扫秒（分 /1 素圈、/1200 56颗钻圈约 0.71 ct、/1300R 锰铝榴石圈；高珠雪花满钻 /1450–1453 为大三针无日历）。',
    confusion: '易混 7010（32mm 仅贵金属、日历窗在 3 点位、46 钻密底石英机芯）。',
    href: '/brands/patek-philippe/nautilus/7118'
  },

  // 3. Cubitus 方形运动系列 (3款)
  {
    ref: 'Ref. 5821',
    title: 'Cubitus 45mm 方形大三针',
    series: 'Cubitus 方形',
    caseGroup: 'cubitus',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '45mm 大号圆角方形 + 横条纹 + 3点 18K 金框日历（钢款白金框 / 间金款玫瑰金框），材质与盘面完全专属：仅精钢橄榄绿盘（/1A）与间金蓝盘（/1AR），配每侧 2mm（合计 2 或 4mm）微调扣。',
    confusion: '易混 7128（40mm 缩小版，仅全白金蓝灰盘或全玫瑰金棕盘，材质配色与 5821 零重叠）。',
    href: '/brands/patek-philippe/cubitus/5821'
  },
  {
    ref: 'Ref. 5822',
    title: 'Cubitus 铂金瞬跳大日历月相',
    series: 'Cubitus 方形',
    caseGroup: 'cubitus',
    dialFeatures: ['calendar-moonphase'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '45mm 铂金方形（6点表圈镶长方钻），12点位并排双窗瞬跳大日历 + 7点星期与月相同轴 + 4点半偏心小秒盘。',
    confusion:
      'Cubitus 2024 首发瞬跳大日历复杂旗舰（2026 W&W 另新增 45mm 铂金镂空万年历 5840P-001），一眼区隔大三针 5821 / 7128；重点核查 6 点位长方钻铂金暗记。',
    href: '/brands/patek-philippe/cubitus/5822'
  },
  {
    ref: 'Ref. 7128',
    title: 'Cubitus 40mm 中性方形大三针',
    series: 'Cubitus 方形',
    caseGroup: 'cubitus',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '40mm 黄金比例圆角方形 + 3点 18K 金框日历（白金款白金框 / 玫瑰金款玫瑰金框），仅出全 18K 白金蓝灰盘（/1G）与全 18K 玫瑰金棕盘（/1R），配每侧 2mm（合计 2 或 4mm）微调扣。',
    confusion: '易混 5821（45mm 尺寸大一圈，且 5821 仅有精钢绿盘与间金蓝盘）。',
    href: '/brands/patek-philippe/cubitus/7128'
  },

  // 4. 男款 / 中性热卖手雷 Aquanaut (5款)
  {
    ref: 'Ref. 5167',
    title: 'Aquanaut 经典 40.8mm 大三针',
    series: '男款手雷',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '40.8mm 经典手雷比例，常规量产仅精钢黑盘（胶带 5167A 在产 / 钢链 5167/1A 已于 2025.2 停产）与玫瑰金棕盘（5167R），另有大展红针限量钢款（新加坡黑盘 -012 / 米兰蓝盘 -014），3点日历取代数字 3。',
    confusion:
      '易混 5168G（42.2mm Jumbo 白金独占纯白刻度午夜蓝或卡其绿盘；遇蓝盘时红针红刻度为米兰限量钢款 5167A-014）。',
    href: '/brands/patek-philippe/aquanaut/5167'
  },
  {
    ref: 'Ref. 5168',
    title: 'Aquanaut 42.2mm 白金 Jumbo',
    series: '男款手雷',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '42.2mm 大号手雷表壳，18K 白金独占材质，盘面与胶带仅见纯白刻度渐变午夜蓝（-001）与卡其绿（-010）。',
    confusion:
      '易混 5167（40.8mm 常规精钢黑盘或玫瑰金棕盘，无白金版；另须区隔 2026 米兰限量红针蓝盘钢款 5167A-014）。',
    href: '/brands/patek-philippe/aquanaut/5168'
  },
  {
    ref: 'Ref. 5164',
    title: 'Aquanaut Travel Time 两地时',
    series: '男款手雷',
    caseGroup: 'aquanaut',
    dialFeatures: ['travel-time'],
    bezelSides: ['side-pushers'],
    anchor:
      '表壳左侧带两枚醒目的弧形时区加减凸键（上 -1h / 下 +1h），6点位配“地球经纬线格纹”指针日历盘 + 圆角方形 LOCAL/HOME 昼夜窗；覆盖已停产精钢 5164A、现役玫瑰金 5164R 与 2024 白金蓝灰盘 5164G。',
    confusion:
      '易混 5968（计时按键在右侧而非左侧，6点位是八角形计时分盘）与 5269（女款无左侧凸键）；切忌将 2024 白金 5164G 误报为停产钢款 5164A。',
    href: '/brands/patek-philippe/aquanaut/5164'
  },
  {
    ref: 'Ref. 5261',
    title: 'Aquanaut Luce 玫瑰金年历月相',
    series: '中性手雷（官网归属 Luce）',
    caseGroup: 'aquanaut',
    dialFeatures: ['calendar-moonphase'],
    bezelSides: ['plain-no-pusher'],
    anchor:
      '手雷系列首款年历腕表（官网归类 Aquanaut Luce，39.9mm 无钻中性热卖）：18K 玫瑰金配蓝灰棋盘格盘，12点正上方为大型扇形月相窗，对称分布 9点月份 + 3点星期 + 6点日历窗。',
    confusion:
      '易混 5164R（无 12 点月相，左侧有双凸键）与 5968（右侧有双计时按键）；因官网归属 Luce 系列，二手收售须重点核查胶带是否按女表主手腕剪短。',
    href: '/brands/patek-philippe/aquanaut/5261'
  },
  {
    ref: 'Ref. 5968',
    title: 'Aquanaut 飞返计时',
    series: '男款手雷',
    caseGroup: 'aquanaut',
    dialFeatures: ['chronograph'],
    bezelSides: ['side-pushers'],
    anchor:
      '42.2mm 壳体右侧带两枚扁平泵式矩形计时按键，6点位为圆角八角形 60 分钟计时盘 + 3点日历窗（精钢橙针 / 白金蓝绿 / 玫瑰金棕，含 5968A-001 均现役在产）。',
    confusion:
      '易混 5164（双按键在表壳左侧、6点是指针日历圆盘）；另注意 5968 表冠仅两档，日历由左侧 8 点隐藏孔快调。',
    href: '/brands/patek-philippe/aquanaut/5968'
  },

  // 5. 女款手雷 Aquanaut Luce (6款)
  {
    ref: 'Ref. 5067',
    title: 'Aquanaut Luce 老代精钢石英钻圈',
    series: '女款手雷（老三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['diamond-bezel'],
    anchor: '35.6mm 外露传统生耳 + 46 颗钻圈（光壳无耳钻）；3点位无数字 3 直接开日历窗，精钢密底石英跳秒。',
    confusion:
      '防误混 5069G（18K 白金全壳满密镶 474–552 钻高珠款、背透机械且保留数字 3，防把原厂满钻 5069G 误判为精钢 5067A 后期改满钻）与 5267（38.8mm 一体胶带）。',
    href: '/brands/patek-philippe/aquanaut/5067'
  },
  {
    ref: 'Ref. 5068',
    title: 'Aquanaut Luce 老代玫瑰金自动钻圈',
    series: '女款手雷（老三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['diamond-bezel'],
    anchor:
      '35.6mm 外露生耳 + 46 颗钻圈（光壳无耳钻）+ 18K 玫瑰金，3点日历窗左侧完整保留数字 3，背透自动机械（Cal. 324 S C）。',
    confusion:
      '易混 5268/200R（同样保留数字 3，需看 38.8mm 一体顺滑包覆胶带、48 颗钻圈、四独立锁扣与停秒 Cal. 26-330 S C 断代）与全壳满钻 5069R。',
    href: '/brands/patek-philippe/aquanaut/5068'
  },
  {
    ref: 'Ref. 5069',
    title: 'Aquanaut Luce 老代全壳满密镶高珠自动款',
    series: '女款手雷（老三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['diamond-bezel'],
    anchor:
      '35.6mm 外露生耳高珠全壳满密镶自动机械款（含白金 5069G 与玫瑰金 5069R）：表圈/表壳/表耳/护肩/表冠及表扣原厂密镶 474–552 颗圆钻（约 3.82–4.33 ct），3点保留数字 3 且背透机械扫秒。',
    confusion:
      '生死防错价：5067A 为光壳 46 钻无数字 3 密底精钢石英；切忌将原厂全壳密镶 5069G 误判为精钢 5067A 后期改满钻，或漏认玫瑰金高珠 5069R！',
    href: '/brands/patek-philippe/aquanaut/5069'
  },
  {
    ref: 'Ref. 5267',
    title: 'Aquanaut Luce 新代精钢石英钻圈',
    series: '女款手雷（新三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3'],
    bezelSides: ['diamond-bezel'],
    anchor:
      '38.8mm 一体顺滑包覆胶带（无外露生耳）+ 48 颗钻圈（/200A，现行官标约 1.17 ct），精钢密底石英跳秒，3点无数字 3（日历窗外侧保留方形夜光标，白盘 -010 配黑底白字日历）。',
    confusion:
      '易混 5067A（35.6mm 外露生耳、46 钻、老压扣）与 5268/200R（玫瑰金背透机械且 3 点保留数字 3）。',
    href: '/brands/patek-philippe/aquanaut/5267'
  },
  {
    ref: 'Ref. 5268',
    title: 'Aquanaut Luce 新代自动机械（钻圈 / 高珠）',
    series: '女款手雷（新三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['three-hand-3', 'three-hand-nodate'],
    bezelSides: ['diamond-bezel'],
    anchor:
      '38.8mm 一体顺滑胶带 + 背透自动机械扫秒（Cal. 26-330 S C/S）：玫瑰金 48 钻 /200R 在 3 点日历窗左侧完整保留立体数字 3（白盘 -001 已于 2024.2 停产）；另有白金渐变蓝宝石无日历高珠 5268/461G-001。',
    confusion: '易混 5068R（35.6mm 外露生耳、46 钻且不停秒）与 5269（无日历、6 点设家乡昼夜窗且密底石英）。',
    href: '/brands/patek-philippe/aquanaut/5268'
  },
  {
    ref: 'Ref. 5269',
    title: 'Aquanaut 新代玫瑰金石英两地时',
    series: '女款手雷（新三代）',
    caseGroup: 'aquanaut',
    dialFeatures: ['travel-time'],
    bezelSides: ['plain-no-pusher', 'diamond-bezel'],
    anchor:
      '38.8mm 一体胶带玫瑰金（厚 8.77mm），全盘无日历窗（3点保留数字 3）+ 中央双时针 + 6点家乡昼夜窗（仅 2024 素圈 5269R-001 印有 HOME 且官名去 Luce；2021 48 钻白盘 5269/200R-001 无 HOME 字样且已于 2024.2 停产），表壳左侧无凸键。',
    confusion: '易混 5268/200R（3点有日历、无 6 点昼夜窗、背透机械）与 5164（左侧有两枚突出按键）。',
    href: '/brands/patek-philippe/aquanaut/5269'
  }
]

const selectedCase = ref<CaseGroupId>('all')
const selectedDial = ref<DialFeatureId>('all')
const selectedBezel = ref<BezelSideId>('all')

const filteredWatches = computed(() => {
  return watchCatalog.filter((item) => {
    const matchCase = selectedCase.value === 'all' || item.caseGroup === selectedCase.value
    const matchDial = selectedDial.value === 'all' || item.dialFeatures.includes(selectedDial.value)
    const matchBezel = selectedBezel.value === 'all' || item.bezelSides.includes(selectedBezel.value)
    return matchCase && matchDial && matchBezel
  })
})

const mode = ref(0)
const step = ref(0)
const limit = ref(6)
const selected = ref<WatchAnchorCard[]>([])
const dialOf = (item: WatchAnchorCard) => dials[item.ref.slice(-4)]
const quiz = watchCatalog.map((item) => ({ name: item.ref, src: dialOf(item).src, why: item.anchor }))
const groups = [
  { name: '表壳', value: selectedCase, items: caseOptions, examples: ['', '5711', '7118', '5821', '5167'] },
  {
    name: '表盘',
    value: selectedDial,
    items: dialOptions,
    examples: ['', '5810', '5711', '7118', '5268', '5164', '5980', '5726']
  },
  { name: '表圈与按键', value: selectedBezel, items: bezelOptions, examples: ['', '5168', '5067', '5990'] }
]
const group = computed(() => groups[step.value])
function sample(i: number) {
  const id = group.value.examples[i]
  if (step.value === 1 && i === 4)
    return {
      src: '/images/brands/patek-philippe/aquanaut-luce-modern/patek-5268-461g-001-high-jewelry.jpg',
      crop: [50, 50, 1.2]
    }
  return dials[id]
}
function selectFilter(i: number) {
  const id = group.value.items[i].id
  if (step.value === 0) selectedCase.value = id as CaseGroupId
  if (step.value === 1) selectedDial.value = id as DialFeatureId
  if (step.value === 2) selectedBezel.value = id as BezelSideId
}
watch(filteredWatches, () => (limit.value = 6))
function resetFilters() {
  selectedCase.value = 'all'
  selectedDial.value = 'all'
  selectedBezel.value = 'all'
  step.value = 0
}
function toggle(item: WatchAnchorCard) {
  const n = selected.value.indexOf(item)
  if (n >= 0) selected.value.splice(n, 1)
  else if (selected.value.length < 2) selected.value.push(item)
}
</script>
<template>
  <section id="pp-finder" class="pp-lab">
    <div class="pp-nav">
      <button
        v-for="(name, i) in ['看图筛选', '两款对照', '猜型号']"
        :key="name"
        :aria-pressed="mode === i"
        @click="mode = i"
      >
        {{ name }}{{ i === 1 ? ' ' + selected.length + '/2' : '' }}
      </button>
    </div>
    <Quiz v-if="mode === 2" :items="quiz" />
    <div v-else class="pp-stack">
      <template v-if="mode === 0">
        <div class="pp-row">
          <button v-for="(g, i) in groups" :key="g.name" :aria-pressed="step === i" @click="step = i">
            {{ i + 1 }} {{ g.name }}{{ g.value.value === 'all' ? '' : ' ✓' }}
          </button>
        </div>
        <div class="pp-options">
          <button
            v-for="(opt, i) in group.items"
            :key="opt.id"
            :aria-pressed="group.value.value === opt.id"
            :title="opt.label"
            @click="selectFilter(i)"
          >
            <span class="sample" v-if="i"
              ><img :src="withBase(sample(i).src)" :style="framing(sample(i).crop)" data-no-zoom alt=""
            /></span>
            {{ i ? opt.label.split('（')[0] : '不限' }}
          </button>
        </div>
        <small
          >{{
            groups
              .map((g) => g.items.find((o) => o.id === g.value.value)?.label)
              .filter((x) => x && !x.startsWith('全部'))
              .join(' · ') || '任选已知特征，其余保留不限。'
          }}
          同一型号可能有多种配置，配图为其中一款。</small
        >
        <div class="pp-between">
          <strong aria-live="polite">{{ filteredWatches.length }} 款符合</strong>
          <button @click="resetFilters">重置筛选</button>
          <button v-if="selected.length" @click="mode = 1">对照 {{ selected.length }} / 2</button>
        </div>
        <div v-if="!filteredWatches.length" class="pp-note">
          没有匹配的型号。试着把不确定的特征改为「不限」。
        </div>
      </template>
      <template v-else>
        <div class="pp-between">
          <button @click="mode = 0">返回选款</button
          ><button
            @click="selected = []; mode = 0"
          >
            清空对照
          </button>
        </div>
        <div v-if="selected.length < 2">请从筛选结果中选择两款，跨系列也可以对照。</div>
      </template>
      <div :class="mode ? 'pp-pair' : 'pp-grid'">
        <article v-for="item in mode ? selected : filteredWatches.slice(0, limit)" :key="item.ref">
          <Photo :src="dialOf(item).src" :focus="dialOf(item).crop" :label="dialOf(item).code" />
          <a :href="withBase(item.href)">{{ dialOf(item).code }} ↗</a>
          <small>{{ item.title }}</small>
          <button
            :disabled="selected.length === 2 && !selected.includes(item)"
            :aria-pressed="selected.includes(item)"
            @click="toggle(item)"
          >
            {{ selected.includes(item) ? '移出对照' : '加入对照' }}
          </button>
          <details :open="mode === 1">
            <summary>识别与易混点</summary>
            {{ item.anchor }}
            <hr />
            {{ item.confusion }}
          </details>
        </article>
      </div>
      <button v-if="!mode && limit < filteredWatches.length" @click="limit += 6">
        继续查看 · 还剩 {{ filteredWatches.length - limit }} 款
      </button>
    </div>
  </section>
</template>
<style scoped>
.pp-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(96px, 100%), 1fr));
  gap: 6px;
}
.sample {
  display: block;
  aspect-ratio: 200/174;
  overflow: hidden;
  margin: 0 auto 5px;
  pointer-events: none;
}
.pp-options img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
  border-radius: 0;
  pointer-events: none;
  box-shadow: none;
}
article {
  font-size: 0.94em;
}
article small {
  min-height: 3.5em;
}
article > button {
  width: 100%;
  margin: 6px 0;
}
</style>
