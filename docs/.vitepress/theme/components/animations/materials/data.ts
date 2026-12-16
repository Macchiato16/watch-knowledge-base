import { comparisons } from '../../comparisons'

export const ids = ['steel', 'ceramic', 'yellow-gold', 'rose-gold', 'white-gold', 'platinum'] as const
export type Id = (typeof ids)[number]
export const metrics = ['density', 'hardness', 'thermal', 'impact', 'corrosion'] as const
export type Metric = (typeof metrics)[number]
export const axes: Record<Metric, { label: string; unit: string; description: string }> = {
  density: {
    label: '密度',
    unit: 'g/cm³',
    description: '同体积下，密度越高，材料越重。整表还要考虑尺寸、机芯和表带。'
  },
  hardness: {
    label: '硬度',
    unit: 'HV',
    description: '维氏硬度反映抗压入能力。它可以帮助理解耐刮性，无法单独预测跌落损伤。'
  },
  thermal: {
    label: '导热',
    unit: 'W/(m·K)',
    description: '导热率描述传热能力。触感还受环境温度、接触面积等因素影响。陶瓷取氧化锆示例。'
  },
  impact: {
    label: '抗冲击',
    unit: '',
    description: '比较磕碰后的典型损伤。具体结果还取决于零件形状、冲击位置与力度。'
  },
  corrosion: {
    label: '耐蚀性',
    unit: '',
    description: '比较常见环境中的表面变化。合金配方和镀层都会影响表现。'
  }
}
type Range = [number, number]
interface Spec {
  name: string
  color: string
  mark: string
  identification: string
  feature: string
  density: Range
  hardness: Range
  thermal: Range
  impact: string
  corrosion: string
  care: string
  preference: string
  impactLevel: 1 | 2 | 3
  corrosionLevel: 1 | 2 | 3
}
// Reference intervals from the physical properties table on this page.
// Ceramic hardness has an open upper bound. Use 1500 only as the plotting reference.
const specs: Record<Id, Spec> = {
  steel: {
    name: '精钢',
    color: '#a0adba',
    mark: '316L / 904L',
    identification: '看钢号、STEEL 或 ACIER 字样，再核对品牌型号。',
    feature: '银灰色，留意拉丝与抛光交界。',
    density: [7.9, 8],
    hardness: [170, 230],
    thermal: [12, 16],
    impact: '韧性高，可能凹陷',
    corrosion: '耐蚀，缝隙可能点蚀',
    care: '留意表扣细纹及链节缝隙的汗盐积聚。',
    preference: '适合先讨论日常佩戴和维护便利性。',
    impactLevel: 3,
    corrosionLevel: 2
  },
  ceramic: {
    name: '陶瓷',
    color: '#394451',
    mark: 'ZrO₂ / Al₂O₃',
    identification: '核对 CERAMIC、TZP 等标识，分清陶瓷表壳与陶瓷圈片。',
    feature: '颜色鲜明，重点看边角。',
    density: [3.9, 6],
    hardness: [1200, 1500],
    thermal: [2.5, 2.5],
    impact: '偏脆，边缘可能崩裂',
    corrosion: '耐蚀性强，颜色稳定',
    care: '检查表耳、表圈边缘有无崩口或裂纹。',
    preference: '在意表面划痕时，也要说明硬碰撞的风险。',
    impactLevel: 1,
    corrosionLevel: 3
  },
  'yellow-gold': {
    name: '黄金',
    color: '#d7ab54',
    mark: '18K · Au750',
    identification: 'Au750 表示含金量 75%，单看印记无法判断金色。',
    feature: '暖黄色，留意抛光链节。',
    density: [15.2, 15.6],
    hardness: [130, 160],
    thermal: [70, 130],
    impact: '有延展性，易留凹痕',
    corrosion: '较稳定，偶见氧化斑',
    care: '注意镜面细纹、棱角磨损与缝隙斑点。',
    preference: '喜欢鲜明金色时，先确认是否接受明显的分量感。',
    impactLevel: 2,
    corrosionLevel: 2
  },
  'rose-gold': {
    name: '玫瑰金',
    color: '#ce8e76',
    mark: '18K · Au750',
    identification: '与其他 18K 金共用含金量印记，需结合品牌配色及型号。',
    feature: '带粉铜色调，受光线影响。',
    density: [15.1, 15.4],
    hardness: [140, 180],
    thermal: [70, 130],
    impact: '有延展性，可能凹陷',
    corrosion: '含铜配方可能变色',
    care: '注意长期接触氯水、汗液后的色泽变化。',
    preference: '偏好暖色时，可在相同光线下与黄金对照。',
    impactLevel: 2,
    corrosionLevel: 2
  },
  'white-gold': {
    name: '白金',
    color: '#c7bfb1',
    mark: '18K · Au750',
    identification: '白色 K 金属于金合金。结合 Au750、型号及是否镀铑判断。',
    feature: '银白色，可能带微暖底色。',
    density: [15.5, 16.5],
    hardness: [145, 190],
    thermal: [30, 55],
    impact: '有延展性，可能凹陷',
    corrosion: '较稳定，注意镀层磨损',
    care: '先分清镀铑与免镀铑款，再讨论翻新。',
    preference: '喜欢银白外观又在意分量时，可与精钢、铂金比较。',
    impactLevel: 2,
    corrosionLevel: 2
  },
  platinum: {
    name: '铂金',
    color: '#b4c5cf',
    mark: 'Pt950',
    identification: 'Pt950 表示含铂量 95%。再核对型号、印记位置与实物。',
    feature: '天然银白，照片难体现重量。',
    density: [20, 20.8],
    hardness: [120, 160],
    thermal: [31, 38],
    impact: '韧性高，可能变形',
    corrosion: '耐蚀性强，色泽稳定',
    care: '留意表面位移纹，评估专业翻新对原有棱线的影响。',
    preference: '先让佩戴者感受重量，再讨论稀有性与收藏偏好。',
    impactLevel: 3,
    corrosionLevel: 3
  }
}
export const materials = ids.map((id) => {
  const spec = specs[id]
  const photo = comparisons.materials.items.find((item) => item[0] === spec.name)!
  return {
    id,
    ...spec,
    photo,
    src: '/images/general/materials/' + photo[2],
    href: '/general/materials/' + id
  }
})
export type Material = (typeof materials)[number]
export const byId = Object.fromEntries(materials.map((m) => [m.id, m])) as Record<Id, Material>
export function interval(m: Material, key: Metric): Range {
  if (key === 'impact' || key === 'corrosion') {
    const level = key === 'impact' ? m.impactLevel : m.corrosionLevel
    return [level, level]
  }
  return m[key]
}
export function mid(m: Material, key: Metric) {
  const [lo, hi] = interval(m, key)
  return (lo + hi) / 2
}
export function value(m: Material, key: Metric) {
  if (key === 'impact' || key === 'corrosion') return m[key]
  const [lo, hi] = m[key]
  return (lo === hi ? '≈' + lo : lo + '–' + hi) + (m.id === 'ceramic' && key === 'hardness' ? '+' : '')
}
export function maximum(key: Metric) {
  return Math.max(...materials.map((m) => interval(m, key)[1]))
}
export const presets: [Id, Id][] = [
  ['white-gold', 'platinum'],
  ['steel', 'ceramic'],
  ['yellow-gold', 'rose-gold'],
  ['steel', 'white-gold']
]
export function takeaway(a: Material, b: Material) {
  const pair = [a.id, b.id]
  if (pair.includes('ceramic')) return '陶瓷硬度较高，边缘受冲击时仍可能崩裂。把耐刮和抗冲击分开看。'
  if (a.mark === b.mark) return '两者都是 18K 金。Au750 说明含金量，判断颜色还要看配方和型号。'
  if (pair.includes('platinum') && pair.includes('white-gold'))
    return '同体积下铂金更重。看印记时，先分清白金的 Au750 和铂金的 Pt950。'
  if (pair.includes('steel') && (pair.includes('white-gold') || pair.includes('platinum')))
    return '银白色外观容易混淆。先查型号和印记，再比较同尺寸、同配置的重量。'
  const heavy = mid(a, 'density') > mid(b, 'density') ? a : b
  return '同体积下' + heavy.name + '较重。比较外观时，先看表壳和表带，避免盘面颜色干扰。'
}
