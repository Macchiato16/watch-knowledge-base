<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from '../FocusPhoto.vue'
import type { Position } from '../modelCompare'
import { data } from './audemars-piguet/references.data'
import { profiles, dials, link, offshore } from './audemars-piguet/catalog'
import { variants } from './audemars-piguet/photos'
import './patek/reader.css'

type SegmentKind = 'model' | 'caseMat' | 'bezel' | 'strap' | 'iteration'
type CategoryKey = 'all' | 'ro-core' | 'ro-special' | 'offshore-ladies'

interface ReferenceSegment {
  kind: SegmentKind
  code: string
  label: string
  meaning: string
}

interface ApReferenceCase {
  id: string
  ref: string
  category: Exclude<CategoryKey, 'all'>
  series: string
  segments: ReferenceSegment[]
  decodable: string[]
  redLines: string[]
}

const categoryTabs: { id: CategoryKey; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'ro-core', label: '经典皇橡' },
  { id: 'ro-special', label: '特殊材质与霜金' },
  { id: 'offshore-ladies', label: '离岸型与中小号' },
]

const referenceCases: ApReferenceCase[] = [
  {
    id: '15510st-01',
    ref: '15510ST.OO.1320ST.01',
    category: 'ro-core',
    series: '皇家橡树 41mm 自动上链 · 50周年纪念款',
    segments: [
      {
        kind: 'model',
        code: '15510',
        label: '① 5位表款码',
        meaning: '2022 皇家橡树 50 周年换代 41mm 自动大三针（搭载 Cal. 4302，取代前代 15500）',
      },
      {
        kind: 'caseMat',
        code: 'ST',
        label: '② 表壳材质',
        meaning: 'ST = 精钢（Stainless Steel），正面八角圈配 8 颗 18K 白金六角螺栓',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 标准无宝石八角表圈（纵向缎面拉丝配宽大镜面抛光倒角）',
      },
      {
        kind: 'strap',
        code: '1320ST',
        label: '④ 表带结构与材质',
        meaning: '1320 = 2022 升级款递减薄化一体式链带（前代为 1220）+ ST 精钢',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning:
          '锁定 2022 周年限定版“夜色蓝，云 50”格纹盘（配专属 50 YEARS 镂空摆陀；2023+ 常规摆陀同盘色顺延为 .06）',
      },
    ],
    decodable: [
      '100% 锁定为 41mm 自动上链皇家橡树（Cal. 4302 机芯，70 小时动储）',
      '1320ST 证明配备 2022 年起改良的更纤薄贴腕新一代一体式精钢链带',
      '尾码 .01 精确锁定为 2022 年产出的 50 周年“夜色蓝”版本，背透必带镂空 50 YEARS 纪念摆陀',
    ],
    redLines: [
      '表背底盖不镌刻 .01 / .06 尾码！严防普通黑/灰盘换装代用蓝盘，须通过电子保卡激活记录核对完整四段码',
      '50 周年 .01 与 2023 年后常规摆陀 .06 二级市场存在独立收藏价差，收表必翻看背透摆陀造型与保卡年份',
    ],
  },
  {
    id: '16202xt-01',
    ref: '16202XT.OO.1240XT.01',
    category: 'ro-special',
    series: '皇家橡树 39mm “Jumbo” 超薄旗舰',
    segments: [
      {
        kind: 'model',
        code: '16202',
        label: '① 5位表款码',
        meaning: '2022 换代 39mm “Jumbo” 超薄双针日历旗舰（升级 Cal. 7121 快调日历超薄机芯）',
      },
      {
        kind: 'caseMat',
        code: 'XT',
        label: '② 表壳材质',
        meaning: 'XT = 五级钛金属中壳 + 钯基块状金属玻璃（BMG, Bulk Metallic Glass）镜面八角表圈与底盖框',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 无宝石表圈（此处 BMG 表圈采用全镜面高光抛光，与拉丝钛中壳形成强烈反差）',
      },
      {
        kind: 'strap',
        code: '1240XT',
        label: '④ 表带结构与材质',
        meaning: '1240 = Jumbo 专属超薄一体链带；XT = 拉丝钛金属主链节 + 镜面抛光 BMG 连接粒（Studs）',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning: '锁定无格纹烟熏酒红色（Smoked Burgundy）太阳放射纹渐变表盘与玫瑰金指针时标',
      },
    ],
    decodable: [
      '一眼识别无中央秒针的 39mm 正统 Jumbo 血统（8.1mm 极致纤薄）',
      'XT 双材质代码锁定表背必有 BMG 与 Pd500（钯含量超 50% 贵金属合金）官方印记',
      '整表拿在手中远轻于精钢与铂金款，而表圈与连接粒却呈现如液态铂金般的超高抗刮镜面光泽',
    ],
    redLines: [
      '切忌因银灰外观误判为普通精钢款！16202XT 属于顶级藏家配额款，二级市场行价远超常规钢款',
      'BMG 非晶态金属玻璃工艺极特殊，严禁交由非官方普通抛光坊打磨表圈或连接粒',
    ],
  },
  {
    id: '15550ba-gg-01',
    ref: '15550BA.GG.1356BA.01',
    category: 'ro-special',
    series: '皇家橡树 37mm 霜金自动上链腕表',
    segments: [
      {
        kind: 'model',
        code: '15550',
        label: '① 5位表款码',
        meaning: '现行 37mm 自动上链皇家橡树（尾位偶数 0 代表表圈无镶嵌宝石，搭载 Cal. 5900）',
      },
      {
        kind: 'caseMat',
        code: 'BA',
        label: '② 表壳材质',
        meaning: 'BA = 18K 黄金（法语 Or Jaune 传统贵金属代码，区别于玫瑰金 OR 与白金 BC）',
      },
      {
        kind: 'bezel',
        code: '.GG.',
        label: '③ 表圈工艺',
        meaning: 'GG = 原厂佛罗伦萨霜金工艺（Frosted Gold），金刚石微锤击出星尘漫反射肌理，侧面保留镜面倒角',
      },
      {
        kind: 'strap',
        code: '1356BA',
        label: '④ 表带结构与材质',
        meaning: '1356 = 37mm 新一代一体式递减链带 + BA 18K 黄金（链节正面同步施以霜金锤击）',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning: '锁定烟熏黄金色（Smoked Yellow-Gold）太阳放射纹渐变表盘（无格纹设计突出霜金火彩）',
      },
    ],
    decodable: [
      'BA + .GG. 100% 锁定原厂 18K 黄金霜金工艺，绝非后期喷砂改装',
      '尾数 0（15550）配合 .GG. 证明其闪耀效果来自贵金属微锤击而非镶嵌钻石（镶钻款为 15551 + .ZZ.）',
    ],
    redLines: [
      '霜金生死铁律：锤击微凹面一旦遭遇深磕碰或被外行上布轮抛光，星尘质感永久毁灭且本地无法修复！',
      '收售全金链带必数清总链节数，少一节原厂霜金 18K 金节补配周期极长且价值高昂',
    ],
  },
  {
    id: '15551or-zz-05',
    ref: '15551OR.ZZ.1356OR.05',
    category: 'offshore-ladies',
    series: '皇家橡树 37mm 原厂镶钻自动腕表',
    segments: [
      {
        kind: 'model',
        code: '15551',
        label: '① 5位表款码',
        meaning: '37mm 自动上链原厂镶钻表圈分支（注意第 5 位奇数 1 专属于镶钻圈款，素圈款为 15550）',
      },
      {
        kind: 'caseMat',
        code: 'OR',
        label: '② 表壳材质',
        meaning: 'OR = 18K 玫瑰金（Or Rose），呈现温润浓郁的粉铜金光泽',
      },
      {
        kind: 'bezel',
        code: '.ZZ.',
        label: '③ 表圈工艺',
        meaning: 'ZZ = 原厂明亮式切割圆钻表圈（37mm 款精密镶嵌 40 颗顶级净度圆钻，总重约 0.92 克拉）',
      },
      {
        kind: 'strap',
        code: '1356OR',
        label: '④ 表带结构与材质',
        meaning: '1356 = 37mm 新一代一体式递减链带 + OR 全 18K 玫瑰金',
      },
      {
        kind: 'iteration',
        code: '.05',
        label: '⑤ 盘面与批次尾码',
        meaning: '锁定经典“夜色蓝，云 50” Grande Tapisserie 大型格纹表盘（.04 为银白盘，.06 为卡其绿盘）',
      },
    ],
    decodable: [
      '15551（奇数尾位）+ .ZZ. 双重锁定原厂钻石表圈身份',
      'OR 壳配 1356OR 链带确认为全 18K 玫瑰金重金链带配置（区别于鳄鱼皮或胶带款）',
    ],
    redLines: [
      '二级市场头号雷区：拿无钻款 15550OR.OO 或 15550ST.OO 在外坊打孔后镶钻石冒充 15551.ZZ！',
      '核验电子保卡激活型号必须是 15551 + .ZZ.；但凡系统显示 15550.OO 而实物带钻，100% 判定为后镶钻（爱彼官方售后直接拒保）',
    ],
  },
  {
    id: '15416cd-01',
    ref: '15416CD.OO.1225CD.01',
    category: 'ro-special',
    series: '皇家橡树 41mm 双摆轮镂空全陶瓷旗舰',
    segments: [
      {
        kind: 'model',
        code: '15416',
        label: '① 5位表款码',
        meaning: '41mm 专利同轴双摆轮镂空（Cal. 3132）的高科技陶瓷表壳专属编号（金属壳族为 15407）',
      },
      {
        kind: 'caseMat',
        code: 'CD',
        label: '② 表壳材质',
        meaning: 'CD = 2025 全新“夜色蓝，云 50”（Bleu Nuit, Nuage 50）深蓝陶瓷（区别于黑陶 CE 与白陶 CB）',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 无宝石陶瓷八角圈，手工钻石砂轮拉丝配镜面抛光斜面',
      },
      {
        kind: 'strap',
        code: '1225CD',
        label: '④ 表带结构与材质',
        meaning: '1225 = 41mm 全陶瓷一体式链带（配钛金属折叠扣芯防断裂）+ CD 夜色蓝陶瓷',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning: '锁定银灰铑色调镂空桥板、深蓝内影圈配玫瑰金指针时标与正反可见的金色同轴双摆轮夹板',
      },
    ],
    decodable: [
      '一眼区分爱彼三大彩色陶瓷代码：CE 黑陶瓷、CB 白陶瓷、CD 夜色蓝陶瓷',
      '搭载 Cal. 3132 专利同轴双摆轮镂空机芯，7–8 点位正反面清晰可见上下双游丝同频呼吸',
    ],
    redLines: [
      '全陶瓷壳带虽极耐日常划痕，但抗冲击韧性不及金属——收表必用 10 倍放大镜逐一排查八角折棱与每一节陶瓷链带边角有无微崩口！',
    ],
  },
  {
    id: '26240or-cr-02',
    ref: '26240OR.OO.D315CR.02',
    category: 'ro-core',
    series: '皇家橡树 41mm 自产飞返计时腕表',
    segments: [
      {
        kind: 'model',
        code: '26240',
        label: '① 5位表款码',
        meaning: '2022 换代 41mm 皇家橡树自动上链飞返计时（搭载自产一体式导柱轮飞返 Cal. 4401，蓝宝石透底）',
      },
      {
        kind: 'caseMat',
        code: 'OR',
        label: '② 表壳材质',
        meaning: 'OR = 18K 玫瑰金表壳与旋入式表冠（计时按把为固定护肩非旋锁直按式）',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 标准 18K 玫瑰金拉丝抛光八角表圈',
      },
      {
        kind: 'strap',
        code: 'D315CR',
        label: '④ 表带结构与材质',
        meaning:
          'D315 = 深蓝色表带色号 + CR = 方形大竹节鳄鱼皮表带（Crocodile，配 18K 玫瑰金 AP 字样折叠扣；D002CR 则为黑色鳄鱼皮）',
      },
      {
        kind: 'iteration',
        code: '.02',
        label: '⑤ 盘面与批次尾码',
        meaning: '2023+ 常规摆陀批次“夜色蓝” Grande Tapisserie 格纹盘（.01 为 2022 50 周年纪念摆陀版）',
      },
    ],
    decodable: [
      '厘清 41mm 皇橡计时三代演进：26331（密底非飞返 Cal. 2385）→ 26239（2021 过渡透底飞返）→ 26240（现行主力透底飞返）',
      '第 3 段字母代码 CR 明确出厂原配为鳄鱼皮带而非全金链带（全金链带款为 1320OR，两者公价与金重相差十余万元！）',
    ],
    redLines: [
      '严防将原配皮带款 26240OR.OO.D315CR 后配副厂代用金带冒充原装全金链带款 26240OR.OO.1320OR！',
      '实测飞返（Flyback）功能：计时运行中直接按下 4 点归零键，秒针应瞬间归零并立即重新起跑，手感清脆无卡滞',
    ],
  },
  {
    id: '15720st-ca-01',
    ref: '15720ST.OO.A052CA.01',
    category: 'offshore-ladies',
    series: '皇家橡树离岸型 42mm 专业潜水表（Diver）',
    segments: [
      {
        kind: 'model',
        code: '15720',
        label: '① 5位表款码',
        meaning:
          '2021 换代 42mm 皇家橡树离岸型专业潜水表（搭载 Cal. 4308 透底机芯 + 专利一键快拆表带系统，取代前代 15710）',
      },
      {
        kind: 'caseMat',
        code: 'ST',
        label: '② 表壳材质',
        meaning: 'ST = 精钢表壳，3 点与 10 点位均配备黑色陶瓷旋入式表冠（更高抗刮耐蚀）',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 精钢拉丝八角表圈，下方可见与表盘/胶带同色系的卡其绿（军绿）色橡胶防水垫圈',
      },
      {
        kind: 'strap',
        code: 'A052CA',
        label: '④ 表带结构与材质',
        meaning:
          'A052 = 卡其绿色一键快拆接口规格 + CA = 橡胶表带（Caoutchouc，全套随表附赠第二条黑色快拆橡胶带）',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning: '锁定卡其绿 Méga Tapisserie 特大格纹盘配玫瑰金立体 AP 标志与米黑双色旋转潜水内圈',
      },
    ],
    decodable: [
      '一眼区分皇家橡树与离岸型潜水表：外露同色系厚橡胶防水垫圈（卡其绿款为卡其绿）+ Méga 特大格纹 + 10 点位独立旋入式潜水内圈调节冠',
      'AxxxCA（A 字头）在现代离岸型中代表支持无需工具按压生耳卡扣秒换表带的快拆系统',
    ],
    redLines: [
      '清点大全套附件时：15720ST 原厂出厂标配附赠第二条替换黑色快拆橡胶带，收表务必核对副带与快拆针扣是否齐全',
      '重点检查 3 点与 10 点位两颗黑色陶瓷表冠棱角有无跌落崩裂，以及 10 点位旋转内影圈啮合齿是否顺畅无滑牙',
    ],
  },
  {
    id: '67650or-01',
    ref: '67650OR.OO.1261OR.01',
    category: 'offshore-ladies',
    series: '皇家橡树 33mm 女装石英腕表',
    segments: [
      {
        kind: 'model',
        code: '67650',
        label: '① 5位表款码',
        meaning:
          '爱彼铁律 67xxx 开头 = 33mm 皇家橡树石英腕表（搭载 Cal. 2713 石英机芯，双针无秒针，实心密底）',
      },
      {
        kind: 'caseMat',
        code: 'OR',
        label: '② 表壳材质',
        meaning: 'OR = 18K 玫瑰金表壳（另有精钢款 67650ST 与钻圈款 67651ST.ZZ / 67651OR.ZZ）',
      },
      {
        kind: 'bezel',
        code: '.OO.',
        label: '③ 表圈工艺',
        meaning: 'OO = 无钻拉丝抛光 18K 玫瑰金八角表圈（若带 40 颗原厂钻圈则型号变为 67651OR.ZZ）',
      },
      {
        kind: 'strap',
        code: '1261OR',
        label: '④ 表带结构与材质',
        meaning: '1261 = 33mm 纤薄一体式金属链带 + OR 18K 玫瑰金',
      },
      {
        kind: 'iteration',
        code: '.01',
        label: '⑤ 盘面与批次尾码',
        meaning: '深巧克力棕色 Grande Tapisserie 格纹表盘（3 点日历，盘面无 AUTOMATIC 字样）',
      },
    ],
    decodable: [
      '一秒切分中小号女表机芯：67650 / 67651（33mm 双针无 AUTOMATIC 字样 + 密底）= 石英；77350 / 77450 / 77451（34mm 大三针扫秒 + 透底 Cal. 5800）= 自动机械！',
    ],
    redLines: [
      '高危错价防线：看照片时极易将 33mm 石英 67650 / 67651 误看成 34mm 自动机械 77350 / 77451 报高价！认准盘面有无中央大秒针及 67 vs 77 首两位编码',
      '石英款收表务必开盖（或由技师核查）电池仓有无旧电池漏液腐蚀电路板隐患',
    ],
  },
]

const materials: Record<string, string> = {
  ST: '精钢',
  OR: '玫瑰金',
  BA: '黄金',
  BC: '白金',
  CE: '黑陶瓷',
  CB: '白陶瓷',
  CD: '蓝陶瓷',
  PT: '铂金',
  XT: '钛金属与块状金属玻璃',
  CA: '橡胶',
  CR: '鳄鱼皮',
}
const finishes: Record<string, string> = { OO: '标准无宝石圈', ZZ: '镶钻表圈', GG: '霜金工艺' }
const selectedCategory = ref<CategoryKey>('all')
const query = ref('')
const selected = ref(referenceCases[0].ref)
const index = ref(0)
const normal = (s: string) => s.toUpperCase().replace(/[.\s-]/g, '')
function category(code: string): CategoryKey {
  const id = code.slice(0, 5)
  const preset = referenceCases.find((c) => c.ref === code)
  if (preset) return preset.category
  if (offshore(id) || profiles[id].size <= 37) return 'offshore-ladies'
  return /XT|CE|CB|CD|GG|PT/.test(code) ? 'ro-special' : 'ro-core'
}
const choices = computed(() =>
  data.filter(
    (row) =>
      (selectedCategory.value === 'all' || category(row.ref) === selectedCategory.value) &&
      (normal(row.ref).includes(normal(query.value)) || row.name.includes(query.value.trim())),
  ),
)
const current = computed(() => choices.value.find((c) => c.ref === selected.value) ?? choices.value[0])
const id = computed(() => current.value.ref.slice(0, 5))
const example = computed(() => referenceCases.find((r) => r.ref === current.value.ref))
const segments = computed(() => {
  if (example.value) return example.value.segments
  const { ref: code, name } = current.value
  const [head, bezel, strap, tail] = code.split('.')
  const material = head.slice(5)
  const p = profiles[id.value]
  return [
    {
      code: id.value,
      label: '基础型号',
      meaning: (offshore(id.value) ? '皇家橡树离岸型' : '皇家橡树') + ' · ' + p.size + ' mm · Cal. ' + p.cal,
    },
    {
      code: material,
      label: '表壳材质',
      meaning: materials[material] + '。首段末两位表示壳体材质，表带另读第三段。',
    },
    { code: bezel, label: '表圈工艺', meaning: finishes[bezel] + '。还需将实物与原始出厂资料比对。' },
    {
      code: strap,
      label: '表带',
      meaning:
        strap.slice(0, -2) +
        ' 表示这组表带的款式，' +
        strap.slice(-2) +
        ' 对应' +
        materials[strap.slice(-2)] +
        '。',
    },
    { code: '.' + tail, label: '配置尾码', meaning: name + '。尾码要与前三段合读，不能跨型号推算盘色。' },
  ]
})
const targets: (Position | undefined)[] = [undefined, [149, 47], [76, 34], [100, 152], [96, 89]]
const target = computed(() => targets[index.value])
const photo = computed(() => {
  const { image, ref: code } = current.value
  // Leave enough of the strap in view to distinguish leather, rubber and bracelet links.
  if (index.value === 3) return { src: image, crop: image.endsWith('.png') ? [50, 50, 1.18] : [48, 50, 1.09] }
  if (dials[id.value].code === code) return dials[id.value]
  if (variants[id.value]?.code === code) return variants[id.value]
  return { src: image, crop: image.endsWith('.png') ? [49, 45, 1.52] : [48, 43.5, 1.54] }
})
watch(current, () => {
  index.value = 0
})
function reset() {
  selectedCategory.value = 'all'
  query.value = ''
  selected.value = referenceCases[0].ref
  index.value = 0
}
</script>
<template>
  <section class="pp-lab pp-stack decoder" aria-label="爱彼四段式型号拆解">
    <div class="pp-between">
      <b>查配置 · {{ choices.length }} / {{ data.length }}</b
      ><button @click="reset">重置</button>
    </div>
    <input
      v-model="query"
      type="search"
      placeholder="试试 15510、ZZ、D315CR 或蓝盘"
      aria-label="按型号、材质和盘色检索"
    />
    <div class="pp-row">
      <button
        v-for="tab in categoryTabs"
        :key="tab.id"
        :aria-pressed="selectedCategory === tab.id"
        @click="selectedCategory = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    <template v-if="current">
      <select
        aria-label="选择完整型号"
        :value="current.ref"
        @change="selected = ($event.target as HTMLSelectElement).value"
      >
        <option v-for="row in choices" :value="row.ref" :key="row.ref">{{ row.ref }} · {{ row.name }}</option>
      </select>
      <div class="pp-split">
        <FocusPhoto :frame="photo" :target="target" :zoom="index ? 1.64 : 1" :alt="current.name" />
        <div class="pp-stack">
          <div>
            <strong>{{ current.ref }}</strong><small>{{ current.name }}</small>
          </div>
          <div class="pp-row">
            <button v-for="(s, i) in segments" :key="i" :aria-pressed="index === i" @click="index = i">
              {{ s.code }}
            </button>
          </div>
          <div class="pp-note" aria-live="polite">
            <b>{{ segments[index].label }}</b><br />{{ segments[index].meaning }}
          </div>
          <div class="pp-between">
            <button @click="index = (index + 1) % segments.length">
              {{ index === 4 ? '回到首段' : '下一段 →' }}</button><a :href="withBase(link(id))"
              >看 {{ id }} 图鉴</a
            >
          </div>
        </div>
      </div>
      <details v-if="example" :key="example.id">
        <summary>本款核对要点</summary>
        <b>{{ example.series }}</b>
        <ul>
          <li v-for="v in [...example.decodable, ...example.redLines]" :key="v">{{ v }}</li>
        </ul>
      </details>
      <small>编号描述出厂配置。实物是否换件、后镶或翻修，还需结合表背、原始资料及专业检查。</small>
    </template>
    <div v-else class="pp-note">本库没有匹配项。可清空筛选，再输入前五位基础型号。</div>
  </section>
</template>
<style scoped>
.decoder :is(input, select) {
  width: 100%;
  text-overflow: ellipsis;
}
.decoder .focus-frame {
  max-width: 360px;
  margin: auto;
}
.decoder strong {
  font-variant-numeric: tabular-nums;
}
.decoder .pp-row button {
  overflow-wrap: anywhere;
}
</style>
