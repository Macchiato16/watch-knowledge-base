<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type BezelCaseId =
  | 'all'
  | 'ro-smooth'
  | 'ro-diamond'
  | 'ro-ceramic'
  | 'roo-diver'
  | 'roo-chrono-42'
  | 'roo-diamond-37'

type DialLayoutId =
  | 'all'
  | 'two-hand'
  | 'three-hand'
  | 'openworked-db'
  | 'chrono-369'
  | 'chrono-1296'

type GenerationId =
  | 'all'
  | 'jumbo-ap6'
  | 'legacy-ap12'
  | 'new-galvanic'
  | 'cal3132-db'
  | 'ceramic-rg-screw'
  | 'roo-quick'

interface FilterOption<T extends string> {
  id: T
  label: string
}

interface ApAnchorCard {
  ref: string
  title: string
  series: string
  bezels: Exclude<BezelCaseId, 'all'>[]
  dials: Exclude<DialLayoutId, 'all'>[]
  generations: Exclude<GenerationId, 'all'>[]
  anchor: string
  confusion: string
  href: string
}

interface ComparisonGuide {
  title: string
  note: string
  href: string
}

const bezelOptions: FilterOption<BezelCaseId>[] = [
  { id: 'all', label: '全部' },
  {
    id: 'ro-smooth',
    label: '皇家橡树 · 纤薄八角无钻圈（精钢/贵金属/霜金/钛BMG）'
  },
  {
    id: 'ro-diamond',
    label: '皇家橡树 · 原厂 40 颗美钻表圈（.ZZ. 每边5颗）'
  },
  {
    id: 'ro-ceramic',
    label: '皇家橡树 · 全高科技陶瓷一体壳带（CE黑/CD夜色蓝/CB白）'
  },
  {
    id: 'roo-diver',
    label: '离岸型 · 外露厚胶圈 + 10点位旋入式内影潜水冠（42mm）'
  },
  {
    id: 'roo-chrono-42',
    label: '离岸型 · 外露厚胶圈 + 42mm 大护桥计时（金属/全陶瓷）'
  },
  {
    id: 'roo-diamond-37',
    label: '离岸型 · 外露胶圈 + 原厂 32 颗大钻圈（.ZZ. 每边4颗）+ 胶带'
  }
]

const dialOptions: FilterOption<DialLayoutId>[] = [
  { id: 'all', label: '全部' },
  { id: 'two-hand', label: '极简双针（无中央秒针）+ 3点日历' },
  { id: 'three-hand', label: '中央大三针 + 3点日历' },
  { id: 'openworked-db', label: '无表盘全镂空 + 7–8点位同轴双摆轮横跨桥板' },
  { id: 'chrono-369', label: '3/6/9 横向三眼计时 + 4:30 斜向日历' },
  { id: 'chrono-1296', label: '12/9/6 纵向“左三眼”计时 + 3点位日历' }
]

const generationOptions: FilterOption<GenerationId>[] = [
  { id: 'all', label: '全部' },
  {
    id: 'jumbo-ap6',
    label: '6点位立体 AP 标 · 39×8.1mm 超薄背透（Jumbo 血统）'
  },
  {
    id: 'legacy-ap12',
    label: '12点位带立体 AP 标或长字框（前代 1220 链带 / 密底 / 离岸 AP 标款）'
  },
  {
    id: 'new-galvanic',
    label: '12点位无 AP 标仅 24K 电铸金连体英文 · 2022新世代薄链带'
  },
  { id: 'cal3132-db', label: '正反同轴反相双游丝 Cal. 3132 背透' },
  {
    id: 'ceramic-rg-screw',
    label: '全陶瓷壳带配 8 颗 18K 玫瑰金六角螺丝（34mm）'
  },
  {
    id: 'roo-quick',
    label: '离岸型专属结构（含一键快拆表带；全陶 26238CD/CE 与早期 26231ST 为传统连接）'
  }
]

const watchCatalog: ApAnchorCard[] = [
  // 皇家橡树（14款）
  {
    ref: '15202',
    title: '39mm“Jumbo”超薄初代复兴经典款',
    series: '皇家橡树 · 39mm Jumbo',
    bezels: ['ro-smooth'],
    dials: ['two-hand'],
    generations: ['jumbo-ap6'],
    anchor:
      '39×8.1mm 极致超薄 + 极简双针（无秒针）+ 6 点位立体 AP 标 + 12 点仅有印刷英文无 AP 标 + 推拉式表冠无停秒，背透搭载 Cal. 2121 整圈环轨镂空摆陀（无独立 1 档快调日历，需 21:00–01:00 摇摆跳历）。',
    confusion:
      '极易与 2022 换代 16202 混淆（同为双针 6 点 AP 标），区分看背透 Cal. 2121 轨环摆陀与无独立 1 档快调日历；950 铂金绿面 15202PT 与玫瑰金款需严查官方电子保卡查档防后改盘。',
    href: '/brands/audemars-piguet/royal-oak/15202'
  },
  {
    ref: '16202',
    title: '39mm“Jumbo”50周年换代超薄旗舰（含 XT 钛金属玻璃）',
    series: '皇家橡树 · 39mm Jumbo',
    bezels: ['ro-smooth'],
    dials: ['two-hand'],
    generations: ['jumbo-ap6'],
    anchor:
      '39×8.1mm 超薄双针 + 6 点位立体 AP 标 + 推拉式表冠无停秒，升级 Cal. 7121（52h 动储、双臂横跨摆轮桥、真 1 档快调日历）与 1240 超薄链带；2022 产 .01 批次独享 50-years 镂空摆陀（特例：2023 年底 16202XT.01 为常规 22K 玫瑰金摆陀非周年款）。',
    confusion:
      '50 周年 .01 纪念摆陀版与 2023+ 常规摆陀 .02 存在独立收藏溢价（注：16202XT.01 为常规摆陀非周年款），现代绿卡正反面均不印四段尾码，收表必翻看背透摆陀并扫码查档；16202XT 勿误当普通钢款低报。',
    href: '/brands/audemars-piguet/royal-oak/16202'
  },
  {
    ref: '15500',
    title: '41mm 上代经典自动大三针（1220 链带）',
    series: '皇家橡树 · 41mm 自动',
    bezels: ['ro-smooth'],
    dials: ['three-hand'],
    generations: ['legacy-ap12'],
    anchor:
      '41×10.5mm + 大三针 + 3 点日历无右侧小短钉 + 12 点位带“立体 AP 标 + 印刷 AUDEMARS PIGUET”+ 平面外环分钟轨 + 较厚实 1220 一体链带（Cal. 4302 透底，旋入式表冠）。',
    confusion:
      '与现行 15510 仅差一代且同为 10.5mm 厚度但行价有别！一眼辨别：15500 的 12 点位有立体 AP 金属标与平面外环；严防老款 15500 蓝盘与黑盘换装及八角棱线过度抛光磨圆。',
    href: '/brands/audemars-piguet/royal-oak/15500'
  },
  {
    ref: '15510',
    title: '41mm 2022 50周年换代自动大三针（1320 薄链带）',
    series: '皇家橡树 · 41mm 自动',
    bezels: ['ro-smooth'],
    dials: ['three-hand'],
    generations: ['new-galvanic'],
    anchor:
      '41×10.5mm 宽倒角壳 + 12 点位彻底取消 AP 金属标，改为 24K 电铸金连体“AUDEMARS PIGUET”英文 + 分钟刻度直印大格纹 + 递减薄化 1320 链带（精钢 2022 周年 .01–.05 批次带 50-years 摆陀）。',
    confusion:
      '必核精钢 2022 周年 .01–.05（如夜色蓝 .01→.06、黑盘 .02→.07）与 2023+ 常规摆陀 .06–.10 的价差；现代绿卡正反面均不印完整四段型号，必扫码核验严防换装夜色蓝盘。',
    href: '/brands/audemars-piguet/royal-oak/15510'
  },
  {
    ref: '15407',
    title: '41mm 金属壳双摆轮全镂空皇家橡树',
    series: '皇家橡树 · 双摆轮镂空',
    bezels: ['ro-smooth'],
    dials: ['openworked-db'],
    generations: ['cal3132-db'],
    anchor:
      '41×9.9mm（ST）/ 10.1mm（OR/BA/BC.GG）无表盘全镂空 + 7–8 点位横跨式双摆轮桥板（ST/OR/BC.GG 为玫瑰金桥，2024 BA 黄金款为深板岩灰桥板配 18K 白金螺丝）固定同轴反相双摆轮（Cal. 3132）。',
    confusion:
      '高仿重灾区！真品 7–8 点同轴双游丝由上下两枚对称摆轮共轴反向呼吸，绝非单摆轮假夹板；贵金属款与霜金款（严禁抛光）及精钢款必查八角棱线锐度。',
    href: '/brands/audemars-piguet/royal-oak/15407'
  },
  {
    ref: '15416',
    title: '41mm 全高科技陶瓷双摆轮全镂空旗舰（CE/CD/CB）',
    series: '皇家橡树 · 陶瓷双摆轮',
    bezels: ['ro-ceramic'],
    dials: ['openworked-db'],
    generations: ['cal3132-db'],
    anchor:
      '41×9.7mm 全高科技陶瓷一体壳带（CE 黑陶 / CD 2025 夜色蓝陶 / CB 2024.11 限量 30 枚纯白陶配银白铑色桥板与蓝砂金石内圈）+ 7–8 点同轴双摆轮 Cal. 3132 + 8 螺丝锁紧钛底盖框（非旋入式）与钛扣芯。',
    confusion:
      '陶瓷表壳与链带极耐刮却怕硬磕暗裂！收表必用 10 倍放大镜逐一排查八角棱边与每节 1225 陶瓷链带边角有无微崩口；区分 CE 黑陶、CD 夜色蓝陶与 CB 限量纯白陶。',
    href: '/brands/audemars-piguet/royal-oak/15416'
  },
  {
    ref: '26331',
    title: '41mm 上代密底“熊猫眼”经典计时',
    series: '皇家橡树 · 41mm 计时',
    bezels: ['ro-smooth'],
    dials: ['chrono-369'],
    generations: ['legacy-ap12'],
    anchor:
      '41×11.0mm + 3/6/9 横向撞色大小眼（3 点 30 分/9 点 12h 大于 6 点无数字小秒盘）+ 4:30 斜向日历 + 12 点带 AP 标与 AUTOMATIC + 直按式六角护肩按把 + 8 螺丝实心密底（Cal. 2385 非飞返）。',
    confusion:
      '与 26239 / 26240 盘面极像，但 26331 为 41mm 皇橡计时三代中唯一实心密底且不支持飞返计时！计时按把为非旋锁直按式严禁强拧护肩，收表勿错报透底新款行情。',
    href: '/brands/audemars-piguet/royal-oak/26331'
  },
  {
    ref: '26239',
    title: '41mm 2021 过渡代透底飞返计时',
    series: '皇家橡树 · 41mm 计时',
    bezels: ['ro-smooth'],
    dials: ['chrono-369'],
    generations: ['legacy-ap12'],
    anchor:
      '首搭自产 Cal. 4401 一体导柱轮飞返计时 + 蓝宝石透底 + 等大三眼（9 点 30 分/3 点 12h/6 点 60-20-40），盘面仍完整保留 12 点位“立体 AP 标 + 印刷 AUDEMARS PIGUET + AUTOMATIC”及 1220 链带（2021 仅产贵金属过渡，无精钢 26239ST）。',
    confusion:
      '极具迷惑性的“混血过渡代”：背面看像 26240（透底 Cal. 4401），正面 12 点像 26331（仍带 AP 标与 AUTOMATIC）！正面切分靠等大三眼与 9 点 30 分，勿当 26331 低收或当 26240 高报。',
    href: '/brands/audemars-piguet/royal-oak/26239'
  },
  {
    ref: '26240',
    title: '41mm 2022 现行主力自产飞返计时（含 CE 全黑陶）',
    series: '皇家橡树 · 41mm 计时',
    bezels: ['ro-smooth', 'ro-ceramic'],
    dials: ['chrono-369'],
    generations: ['new-galvanic'],
    anchor:
      '3/6/9 等大匀称三眼（9 点 30 分/3 点 12h）+ 4:30 日历 + 12 点无 AP 标无 AUTOMATIC 仅 24K 电铸金连体英文 + Cal. 4401 透底飞返 + 1320 薄链带（覆盖精钢、贵金属、霜金及 26240CE 全黑陶）。',
    confusion:
      '三大红线：① 核验 2022 周年 .01–.04（钢/金）与黑陶 .01（配 22K 玫瑰金 50-years 摆陀，非黑色）和常规摆陀价差；② 严防鳄鱼皮带款（DxxxCR）后加副厂金带冒充全金带；③ 26240CE 全黑陶严查暗裂。',
    href: '/brands/audemars-piguet/royal-oak/26240'
  },
  {
    ref: '15550',
    title: '37mm 现行无钻自动上链大三针（含 BA 霜金）',
    series: '皇家橡树 · 37mm 中号',
    bezels: ['ro-smooth'],
    dials: ['three-hand'],
    generations: ['new-galvanic'],
    anchor:
      '37×9.1mm 黄金中性尺寸 + 推拉式表冠 + 素净无钻八角表圈（含 2024 年 3 月 15550BA.GG 黄金霜金）+ 12 点无 AP 标仅 24K 电铸金英文（6 点无 AUTOMATIC）+ Cal. 5900（Vaucher 合作）透底大三针。',
    confusion:
      '奇偶尾位防坑生死线：末位偶数 0 代表原厂无钻圈（.OO. 或 .GG.）！严防拿 15550ST.OO 后打孔镶假钻冒充原厂 15551.ZZ；2022 钢款夜色蓝周年码为 .02→常规 .06。',
    href: '/brands/audemars-piguet/royal-oak/15550'
  },
  {
    ref: '15551',
    title: '37mm 现行原厂 40 颗美钻表圈自动大三针（.ZZ.）',
    series: '皇家橡树 · 37mm 钻圈',
    bezels: ['ro-diamond'],
    dials: ['three-hand'],
    generations: ['new-galvanic'],
    anchor:
      '37×9.1mm + 推拉式表冠 + 第 5 位奇数 1 配 .ZZ. 原厂 40 颗明亮式圆钻表圈（八角每边精确 5 颗，约 0.92 ct）+ 12 点无 AP 标 24K 电铸金英文（6 点无 AUTOMATIC）+ Cal. 5900 透底大三针。',
    confusion:
      '现代绿卡正反面均不印完整四段型号，收表必凭底盖序列号登录官方 AP Account 查档确认第 5 位为 1 且含 .ZZ.！凡系统显示 15550.OO 而实物带钻者 100% 为后加钻。',
    href: '/brands/audemars-piguet/royal-oak/15551'
  },
  {
    ref: '77350',
    title: '34mm 全陶瓷壳带配玫瑰金螺丝自动款（CE/CB）',
    series: '皇家橡树 · 34mm 陶瓷',
    bezels: ['ro-ceramic'],
    dials: ['three-hand'],
    generations: ['ceramic-rg-screw', 'legacy-ap12', 'new-galvanic'],
    anchor:
      '34×8.8mm 全陶瓷一体壳带 + 推拉式表冠 + 8 颗 18K 玫瑰金螺丝 + Cal. 5800 透底：CE 黑陶（2021.07 首发有 AP 标，后期亦换电铸；钛底盖框+钛扣）；CB 白陶（2023.07 无 AP 标电铸长签名；18K 玫瑰金底盖框+黑色抛光精钢扣）。',
    confusion:
      '切忌与 33mm 石英 67650 混淆（77 系为自动大三针透底）；CE/CB 均无玫瑰金表扣；陶瓷最怕跌落暗裂，验表必用放大镜排查表耳与 1266 陶瓷链节边角微崩口。',
    href: '/brands/audemars-piguet/royal-oak/77350'
  },
  {
    ref: '77451',
    title: '34mm 原厂 40 颗美钻表圈自动大三针（.ZZ.）',
    series: '皇家橡树 · 34mm 钻圈',
    bezels: ['ro-diamond'],
    dials: ['three-hand'],
    generations: ['new-galvanic'],
    anchor:
      '34×8.8mm 77 系自动大三针透底（Cal. 5800）+ 推拉式表冠 + 末位奇数 1 配 .ZZ. 原厂 40 颗明亮式美钻圈（每边 5 颗，约 0.71–0.73 ct）+ 12 点无 AP 标 24K 电铸金连体英文。',
    confusion:
      '高危防坑三线：① 防无钻 77450.OO 后镶钻冒充 77451.ZZ；② 勿把 34mm 自动 77451 误报成 33mm 石英钻圈 67651；③ 77451OR.01 仅限 2022 周年摆陀，常规银白盘接替码为 .03。',
    href: '/brands/audemars-piguet/royal-oak/77451'
  },
  {
    ref: '67650',
    title: '33mm 女装石英极简双针密底经典款',
    series: '皇家橡树 · 33mm 石英',
    bezels: ['ro-smooth'],
    dials: ['two-hand'],
    generations: ['legacy-ap12'],
    anchor:
      '67xxx 首两位铁律锁定石英机芯（Cal. 2713，2.3mm 厚）+ 推拉式表冠 + 33×7.0mm 8 螺丝实心密底 + 极简双针（无中央秒针、无 AUTOMATIC）+ 12 点带 AP 标（OR.01 为深巧克力棕盘）。',
    confusion:
      '二手看图极易错价重灾区！常被新人错看成 34mm 自动机械 77350 / 77450 报高价；收表必查盘面无秒针且为实心密底，开盖核查电池仓有无漏液，快调日历避开 20:00–01:00。',
    href: '/brands/audemars-piguet/royal-oak/67650'
  },

  // 皇家橡树离岸型（3款）
  {
    ref: '15720',
    title: '42mm 离岸型 300m 专业潜水表（Diver）',
    series: '离岸型 · 42mm 潜水',
    bezels: ['roo-diver'],
    dials: ['three-hand'],
    generations: ['roo-quick', 'legacy-ap12'],
    anchor:
      '与盘带同色系的外露厚橡胶防水垫圈（卡其绿款为卡其绿垫圈）+ 8 颗精钢表圈螺丝 + 10 点位独立旋入黑陶潜水内圈表冠（冠顶玫瑰金帽）+ 12 点立体 AP 标 + 一键快拆胶带（Cal. 4308 60h 透底）。',
    confusion:
      '全套出厂标配附赠第二条黑色快拆替换胶带，收表少一条即需扣价；重点查 3/10 点两颗黑陶表冠棱角有无崩裂、10 点内影圈啮合顺滑度，日历快调须避开 18:00–01:00。',
    href: '/brands/audemars-piguet/royal-oak-offshore/15720'
  },
  {
    ref: '26238',
    title: '42mm 离岸型大护桥“左三眼”自产飞返计时',
    series: '离岸型 · 42mm 计时',
    bezels: ['roo-chrono-42'],
    dials: ['chrono-1296'],
    generations: ['roo-quick'],
    anchor:
      '42×15.2mm（钢/钛）/ 15.3mm（OR/CD/BA）外露橡胶垫圈 + 大护桥直按计时按把 + 12/9/6 纵向“左三眼”与 3 点日历（OR 凸透镜、CD/BA 平窗）；金属壳款（2000 系）配一键快拆表带附胶带，全陶 26238CD/CE（1300 带）为一体陶瓷带无快拆。',
    confusion:
      '一秒区分皇橡横三眼与离岸左三眼；对比老款密底 26470 看 12/6 副盘互换与透底 Cal. 4404；全陶 26238CD/CE 无快拆且不附副带（严查暗裂）；26238BA 限量 76 枚验摆陀 Nmm 刻字与 6 点移印。',
    href: '/brands/audemars-piguet/royal-oak-offshore/26238'
  },
  {
    ref: '26231',
    title: '37mm 女装离岸型 32 颗大钻圈胶带计时',
    series: '离岸型 · 37mm 钻圈',
    bezels: ['roo-diamond-37'],
    dials: ['chrono-369'],
    generations: ['legacy-ap12', 'roo-quick'],
    anchor:
      '37mm 离岸型外露橡胶垫圈 + 原厂 32 颗大圆钻圈（每边 4 颗，区别于 RO 每边 5 颗）+ 3/6/9 横三眼密底 Cal. 2385；早期 2018 款（26231ST）为 12 点长字框 + 螺丝表耳无快拆，2023 焕新款（26231OR）为立体 AP 标 + 一键快拆胶带配玫瑰金针扣。',
    confusion:
      '高危辨伪点：每边 4 颗大钻（32 颗）+ 外露橡胶圈才是 26231，且 26231 全系均为原厂宝石圈（无素圈 26231ST.OO）！严防老款无钻小离岸后打孔镶钻，Cal. 2385 无飞返禁运行中归零。',
    href: '/brands/audemars-piguet/royal-oak-offshore/26231'
  }
]

const selectedBezel = ref<BezelCaseId>('all')
const selectedDial = ref<DialLayoutId>('all')
const selectedGeneration = ref<GenerationId>('all')

function matchesFilter(
  watch: ApAnchorCard,
  bezel: BezelCaseId,
  dial: DialLayoutId,
  generation: GenerationId
): boolean {
  const bezelMatch = bezel === 'all' || watch.bezels.includes(bezel)
  const dialMatch = dial === 'all' || watch.dials.includes(dial)
  const genMatch =
    generation === 'all' || watch.generations.includes(generation)
  return bezelMatch && dialMatch && genMatch
}

const filteredWatches = computed(() =>
  watchCatalog.filter((watch) =>
    matchesFilter(
      watch,
      selectedBezel.value,
      selectedDial.value,
      selectedGeneration.value
    )
  )
)

const bezelCounts = computed<Record<BezelCaseId, number>>(() => {
  const counts = {} as Record<BezelCaseId, number>
  for (const opt of bezelOptions) {
    counts[opt.id] = watchCatalog.filter((watch) =>
      matchesFilter(watch, opt.id, selectedDial.value, selectedGeneration.value)
    ).length
  }
  return counts
})

const dialCounts = computed<Record<DialLayoutId, number>>(() => {
  const counts = {} as Record<DialLayoutId, number>
  for (const opt of dialOptions) {
    counts[opt.id] = watchCatalog.filter((watch) =>
      matchesFilter(
        watch,
        selectedBezel.value,
        opt.id,
        selectedGeneration.value
      )
    ).length
  }
  return counts
})

const generationCounts = computed<Record<GenerationId, number>>(() => {
  const counts = {} as Record<GenerationId, number>
  for (const opt of generationOptions) {
    counts[opt.id] = watchCatalog.filter((watch) =>
      matchesFilter(watch, selectedBezel.value, selectedDial.value, opt.id)
    ).length
  }
  return counts
})

const hasActiveFilter = computed(
  () =>
    selectedBezel.value !== 'all' ||
    selectedDial.value !== 'all' ||
    selectedGeneration.value !== 'all'
)

function isBezelDisabled(id: BezelCaseId): boolean {
  return id !== 'all' && bezelCounts.value[id] === 0 && selectedBezel.value !== id
}

function isDialDisabled(id: DialLayoutId): boolean {
  return id !== 'all' && dialCounts.value[id] === 0 && selectedDial.value !== id
}

function isGenerationDisabled(id: GenerationId): boolean {
  return (
    id !== 'all' &&
    generationCounts.value[id] === 0 &&
    selectedGeneration.value !== id
  )
}

function selectBezel(id: BezelCaseId) {
  if (id !== 'all' && selectedBezel.value === id) {
    selectedBezel.value = 'all'
    return
  }
  if (isBezelDisabled(id)) return
  selectedBezel.value = id
}

function selectDial(id: DialLayoutId) {
  if (id !== 'all' && selectedDial.value === id) {
    selectedDial.value = 'all'
    return
  }
  if (isDialDisabled(id)) return
  selectedDial.value = id
}

function selectGeneration(id: GenerationId) {
  if (id !== 'all' && selectedGeneration.value === id) {
    selectedGeneration.value = 'all'
    return
  }
  if (isGenerationDisabled(id)) return
  selectedGeneration.value = id
}

function resetFilters() {
  selectedBezel.value = 'all'
  selectedDial.value = 'all'
  selectedGeneration.value = 'all'
}

const comparisonGuides = computed<ComparisonGuide[]>(() => {
  if (!hasActiveFilter.value || filteredWatches.value.length < 2) {
    return []
  }

  const refs = new Set(filteredWatches.value.map((w) => w.ref))
  const guides: ComparisonGuide[] = []
  const seen = new Set<string>()

  const pushGuide = (guide: ComparisonGuide) => {
    if (seen.has(guide.href)) return
    seen.add(guide.href)
    guides.push(guide)
  }

  // 桶 1：39mm Jumbo 两代双胞胎
  if (refs.has('15202') && refs.has('16202')) {
    pushGuide({
      title: '15202 vs 16202：Cal. 2121 轨环摆陀与 Cal. 7121 快调日历全拆解 →',
      note: '同为 39×8.1mm 双针 6 点 AP 标，翻背区分导轨摆陀 vs 双臂桥与 1 档快调日历。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-jumbo-15202-vs-16202'
    })
  }

  // 桶 2：41mm 计时前代/过渡撞脸
  const roChronoCount = ['26331', '26239', '26240'].filter((r) =>
    refs.has(r)
  ).length
  if (roChronoCount >= 2) {
    pushGuide({
      title: '26331 vs 26239 vs 26240：密底大小眼、一年过渡款与现行飞返三代拆解 →',
      note: '三代均采用直按按把，按密底/透底、大小眼与 3/9 点功能位置、12 点 AP 标一秒切分。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-chrono-26331-vs-26239-vs-26240'
    })
  }

  // 桶 3：41mm vs 37mm 2022 无标大三针（或 15500 vs 15510）
  if (
    (refs.has('15510') && refs.has('15550')) ||
    (refs.has('15500') && refs.has('15510'))
  ) {
    pushGuide({
      title: '15500 vs 15510：12 点 AP 标去留、格纹直印分钟轨与 1220/1320 链带断代 →',
      note:
        refs.has('15510') && refs.has('15550')
          ? '41mm 15510（1320 链带/旋入冠）vs 37mm 15550（1356 链带/推拉冠）请结合表径与表冠类型切分。'
          : '12 点 AP 标去留、分钟轨位置与 1220/1320 链带厚度一秒断代。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-41-selfwinding-15500-vs-15510'
    })
  }

  // 桶 4：37mm vs 34mm 原厂 40 钻圈 & 中小女装矩阵（含 15510 vs 15550 双直达）
  const midLadiesCount = ['15550', '15551', '77350', '77451', '67650'].filter(
    (r) => refs.has(r)
  ).length
  if (
    (refs.has('15551') && refs.has('77451')) ||
    (refs.has('15510') && refs.has('15550')) ||
    midLadiesCount >= 2
  ) {
    pushGuide({
      title:
        '33/34/37mm 中小号与女装防错价矩阵（67 石英 vs 77 自动 & 奇偶钻圈码） →',
      note: '按表径比例、有无大秒针、推拉表冠与奇偶末位（0 无钻 / 1 原厂 40 钻）一秒防错价。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-mid-ladies-15550-15551-77350-77451-67650'
    })
  }

  // 辅助组 1：双摆轮金属 vs 全陶瓷
  if (refs.has('15407') && refs.has('15416')) {
    pushGuide({
      title: '15407 vs 15416：金属霜金 vs 全陶瓷厚度与双摆轮鉴伪铁律 →',
      note: '同搭 Cal. 3132（15416 厚 9.7mm / 15407ST 9.9mm / 贵金属 10.1mm），鉴伪盯紧 7–8 点反相双游丝。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-openworked-15407-vs-15416'
    })
  }

  // 辅助组 2：离岸型三主力 / 37mm 钻圈跨系
  const rooCount = ['15720', '26238', '26231'].filter((r) => refs.has(r)).length
  if (rooCount >= 2 || (refs.has('26231') && refs.has('15551'))) {
    pushGuide({
      title: '皇家橡树 vs 离岸型跨系切分（15720 / 26238 / 26231） →',
      note: '按外露胶圈、10 点潜水冠、12/9/6 纵三眼与 32 颗 vs 40 颗钻圈切分跨系与快拆例外。',
      href: '/brands/audemars-piguet/comparisons/royal-oak-vs-offshore-15720-26238-26231'
    })
  }

  return guides
})
</script>

<template>
  <div class="ap-vi-shell">
    <div class="ap-vi-header">
      <div class="ap-vi-header-main">
        <div class="ap-vi-badge-row">
          <span class="ap-vi-badge">看图识表 · 视觉锚点定位器</span>
          <span class="ap-vi-count">
            当前匹配 {{ filteredWatches.length }} / {{ watchCatalog.length }} 款
          </span>
        </div>
        <h3 class="ap-vi-title">爱彼 17 款热门基础型号三步视觉漏斗</h3>
        <p class="ap-vi-subtitle">
          收到无型号腕表照片时，按「壳型体量与表圈形态 → 盘面针数与计时布局 →
          12点/6点标与新老断代生死线」任意顺序点选；实时显示各选项匹配数并自动置灰零匹配组合，再次点击已选项即可取消当前维度。
        </p>
      </div>
      <button
        type="button"
        class="ap-vi-reset"
        :disabled="!hasActiveFilter"
        @click="resetFilters"
      >
        重置筛选
      </button>
    </div>

    <div class="ap-vi-steps">
      <section class="ap-vi-step">
        <div class="ap-vi-step-head">
          <span class="ap-vi-step-num">第 1 步</span>
          <span class="ap-vi-step-name">壳型体量与表圈形态（先切分 RO 与离岸型阵营）</span>
        </div>
        <div class="ap-vi-chips">
          <button
            v-for="opt in bezelOptions"
            :key="opt.id"
            type="button"
            class="ap-vi-chip"
            :class="{
              active: selectedBezel === opt.id,
              'is-disabled': isBezelDisabled(opt.id)
            }"
            :disabled="isBezelDisabled(opt.id)"
            :aria-pressed="selectedBezel === opt.id"
            @click="selectBezel(opt.id)"
          >
            <span class="ap-vi-chip-label">{{ opt.label }}</span>
            <span class="ap-vi-chip-count">{{ bezelCounts[opt.id] }}</span>
          </button>
        </div>
      </section>

      <section class="ap-vi-step">
        <div class="ap-vi-step-head">
          <span class="ap-vi-step-num">第 2 步</span>
          <span class="ap-vi-step-name">盘面针数、镂空与计时布局</span>
        </div>
        <div class="ap-vi-chips">
          <button
            v-for="opt in dialOptions"
            :key="opt.id"
            type="button"
            class="ap-vi-chip"
            :class="{
              active: selectedDial === opt.id,
              'is-disabled': isDialDisabled(opt.id)
            }"
            :disabled="isDialDisabled(opt.id)"
            :aria-pressed="selectedDial === opt.id"
            @click="selectDial(opt.id)"
          >
            <span class="ap-vi-chip-label">{{ opt.label }}</span>
            <span class="ap-vi-chip-count">{{ dialCounts[opt.id] }}</span>
          </button>
        </div>
      </section>

      <section class="ap-vi-step">
        <div class="ap-vi-step-head">
          <span class="ap-vi-step-num">第 3 步</span>
          <span class="ap-vi-step-name">12点/6点标、底盖与新老断代生死线</span>
        </div>
        <div class="ap-vi-chips">
          <button
            v-for="opt in generationOptions"
            :key="opt.id"
            type="button"
            class="ap-vi-chip"
            :class="{
              active: selectedGeneration === opt.id,
              'is-disabled': isGenerationDisabled(opt.id)
            }"
            :disabled="isGenerationDisabled(opt.id)"
            :aria-pressed="selectedGeneration === opt.id"
            @click="selectGeneration(opt.id)"
          >
            <span class="ap-vi-chip-label">{{ opt.label }}</span>
            <span class="ap-vi-chip-count">{{ generationCounts[opt.id] }}</span>
          </button>
        </div>
      </section>
    </div>

    <div v-if="comparisonGuides.length > 0" class="ap-vi-guides">
      <div class="ap-vi-guides-head">
        <span class="ap-vi-guides-badge">高危易混直达对比</span>
        <span class="ap-vi-guides-hint">
          当前候选含外观高度相似型号，建议直接查看对应精悍对比专章完成最终切分：
        </span>
      </div>
      <div class="ap-vi-guides-list">
        <a
          v-for="guide in comparisonGuides"
          :key="guide.href"
          :href="withBase(guide.href)"
          class="ap-vi-guide-link"
        >
          <span class="ap-vi-guide-title">{{ guide.title }}</span>
          <span class="ap-vi-guide-note">{{ guide.note }}</span>
        </a>
      </div>
    </div>

    <div v-if="filteredWatches.length > 0" class="ap-vi-grid">
      <article
        v-for="item in filteredWatches"
        :key="item.ref"
        class="ap-vi-card"
      >
        <div class="ap-vi-card-top">
          <span class="ap-vi-card-ref">Ref. {{ item.ref }}</span>
          <span class="ap-vi-card-series">{{ item.series }}</span>
        </div>
        <h4 class="ap-vi-card-title">{{ item.title }}</h4>
        <div class="ap-vi-card-block">
          <span class="ap-vi-label">一句话必杀视觉锚点</span>
          <p class="ap-vi-text">{{ item.anchor }}</p>
        </div>
        <div class="ap-vi-card-block is-warn">
          <span class="ap-vi-label is-warn">高危易混 / 二手防坑红线</span>
          <p class="ap-vi-text">{{ item.confusion }}</p>
        </div>
        <div class="ap-vi-card-foot">
          <a :href="withBase(item.href)" class="ap-vi-link">进入单表专章 →</a>
        </div>
      </article>
    </div>

    <div v-else class="ap-vi-empty">
      <p class="ap-vi-empty-title">当前特征组合在爱彼 17 款核心型号中无匹配</p>
      <p class="ap-vi-empty-desc">
        请点击下方按钮重置筛选，即可恢复全部 17 款爱彼核心型号。
      </p>
      <button type="button" class="ap-vi-empty-btn" @click="resetFilters">
        查看全部 17 款型号
      </button>
    </div>
  </div>
</template>

<style scoped>
.ap-vi-shell {
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  margin: 20px 0;
  padding: 18px;
  border-radius: 16px;
  background: linear-gradient(155deg, #0b1324 0%, #101d35 55%, #0f172a 100%);
  border: 1px solid #23385d;
  color: #e2e8f0;
  overflow-x: hidden;
}

.ap-vi-shell *,
.ap-vi-shell *::before,
.ap-vi-shell *::after {
  box-sizing: border-box;
}

.ap-vi-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.22);
}

.ap-vi-header-main {
  flex: 1 1 240px;
  min-width: 0;
}

.ap-vi-badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.ap-vi-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.03em;
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #7dd3fc;
}

.ap-vi-count {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(232, 168, 124, 0.16);
  border: 1px solid rgba(232, 168, 124, 0.45);
  color: #f3c4a3;
}

.ap-vi-title {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1.35;
}

.ap-vi-subtitle {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: #94a3b8;
}

.ap-vi-reset {
  appearance: none;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0d172c;
  color: #e2e8f0;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.ap-vi-reset:hover:not(:disabled) {
  border-color: #e8a87c;
  color: #fde6d2;
  background: rgba(232, 168, 124, 0.16);
}

.ap-vi-reset:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ap-vi-steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.ap-vi-step {
  padding: 12px;
  border-radius: 12px;
  background: rgba(11, 19, 36, 0.78);
  border: 1px solid #1e2d4a;
}

.ap-vi-step-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
}

.ap-vi-step-num {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(232, 168, 124, 0.18);
  border: 1px solid rgba(232, 168, 124, 0.35);
  color: #f3c4a3;
}

.ap-vi-step-name {
  font-size: 13px;
  font-weight: 700;
  color: #f1f5f9;
}

.ap-vi-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ap-vi-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #2b3d5f;
  background: #0b1220;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  transition: all 0.15s ease;
  overflow-wrap: anywhere;
}

.ap-vi-chip:hover:not(:disabled) {
  border-color: #64748b;
  background: #132038;
}

.ap-vi-chip.active {
  border-color: #e8a87c;
  background: rgba(232, 168, 124, 0.18);
  color: #fde6d2;
  font-weight: 600;
  box-shadow: 0 0 0 1px rgba(232, 168, 124, 0.25);
}

.ap-vi-chip.is-disabled,
.ap-vi-chip:disabled {
  opacity: 0.36;
  cursor: not-allowed;
  border-color: #1e293b;
  background: rgba(11, 18, 32, 0.55);
  color: #64748b;
}

.ap-vi-chip-label {
  min-width: 0;
}

.ap-vi-chip-count {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  font-weight: 700;
  background: rgba(148, 163, 184, 0.16);
  color: #94a3b8;
}

.ap-vi-chip.active .ap-vi-chip-count {
  background: rgba(232, 168, 124, 0.28);
  color: #fde6d2;
}

.ap-vi-chip.is-disabled .ap-vi-chip-count,
.ap-vi-chip:disabled .ap-vi-chip-count {
  background: rgba(51, 65, 85, 0.35);
  color: #64748b;
}

.ap-vi-guides {
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    rgba(232, 168, 124, 0.12) 0%,
    rgba(56, 189, 248, 0.08) 100%
  );
  border: 1px solid rgba(232, 168, 124, 0.42);
}

.ap-vi-guides-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.ap-vi-guides-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(232, 168, 124, 0.24);
  border: 1px solid rgba(232, 168, 124, 0.55);
  color: #fde6d2;
}

.ap-vi-guides-hint {
  font-size: 12px;
  color: #cbd5e1;
  line-height: 1.45;
}

.ap-vi-guides-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ap-vi-guide-link {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 11px;
  border-radius: 9px;
  background: rgba(9, 15, 28, 0.84);
  border: 1px solid rgba(232, 168, 124, 0.28);
  text-decoration: none;
  transition: all 0.15s ease;
}

.ap-vi-guide-link:hover {
  border-color: #e8a87c;
  background: rgba(232, 168, 124, 0.12);
}

.ap-vi-guide-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #f3c4a3;
  line-height: 1.4;
}

.ap-vi-guide-link:hover .ap-vi-guide-title {
  color: #fde6d2;
  text-decoration: underline;
}

.ap-vi-guide-note {
  font-size: 11.5px;
  color: #94a3b8;
  line-height: 1.45;
}

.ap-vi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.ap-vi-card {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
  padding: 14px;
  border-radius: 12px;
  background: rgba(9, 15, 28, 0.92);
  border: 1px solid #1e2d4a;
  transition: border-color 0.15s ease;
}

.ap-vi-card:hover {
  border-color: #e8a87c;
}

.ap-vi-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ap-vi-card-ref {
  font-family: var(--vp-font-family-mono);
  font-size: 15px;
  font-weight: 800;
  color: #f3c4a3;
}

.ap-vi-card-series {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.35);
  color: #7dd3fc;
}

.ap-vi-card-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  color: #f8fafc;
  line-height: 1.35;
}

.ap-vi-card-block {
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid #1e293b;
}

.ap-vi-card-block.is-warn {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.28);
}

.ap-vi-label {
  display: block;
  margin-bottom: 3px;
  font-size: 11px;
  font-weight: 700;
  color: #7dd3fc;
}

.ap-vi-label.is-warn {
  color: #fbbf24;
}

.ap-vi-text {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: #cbd5e1;
  overflow-wrap: anywhere;
}

.ap-vi-card-foot {
  margin-top: auto;
  padding-top: 4px;
  display: flex;
  justify-content: flex-end;
}

.ap-vi-link {
  display: inline-flex;
  align-items: center;
  font-size: 12.5px;
  font-weight: 700;
  color: #f3c4a3;
  text-decoration: none;
}

.ap-vi-link:hover {
  text-decoration: underline;
  color: #fde6d2;
}

.ap-vi-empty {
  padding: 24px 16px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px dashed #334155;
  text-align: center;
}

.ap-vi-empty-title {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 700;
  color: #f8fafc;
}

.ap-vi-empty-desc {
  margin: 0 0 14px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.5;
}

.ap-vi-empty-btn {
  appearance: none;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid #e8a87c;
  background: rgba(232, 168, 124, 0.16);
  color: #fde6d2;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 720px) {
  .ap-vi-shell {
    padding: 14px 12px;
    border-radius: 12px;
  }

  .ap-vi-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .ap-vi-chip {
    font-size: 11.5px;
    padding: 6px 9px;
  }
}
</style>
