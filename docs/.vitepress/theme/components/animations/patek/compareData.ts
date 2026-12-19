import type { ComparisonSet, Observation, Position } from '../../modelCompare'
import { dials } from './dials'
import { series } from './modelStudy'

export const root = '/brands/patek-philippe/'
export const detail = (id: string) => root + series(id).toLowerCase() + '/' + id
export const lab = (id: string) => detail(id) + (id === '5990' ? '#pp-practice' : '#pp-operation')
export const guide = (id: string) => detail(id) + '#pp-dial'
export const path = (slug: string) => root + 'comparisons/' + slug
export interface Topic {
  slug: string
  title: string
  ids: string[]
}
export const topics: Record<string, Topic> = {
  classic: {
    slug: 'nautilus-5711-5811-5810',
    title: '5711 / 5811 / 5810 · 秒针、日期与表扣',
    ids: ['5711', '5811', '5810'],
  },
  calendar: { slug: 'nautilus-5726-5740', title: '5726 / 5740 · 年历与万年历', ids: ['5726', '5740'] },
  chrono: { slug: 'nautilus-5980-5990', title: '5980 / 5990 · 飞返与两地时', ids: ['5980', '5990'] },
  ladies: { slug: 'nautilus-ladies-7010-7118', title: '7010 / 7118 · 日期位置与秒针', ids: ['7010', '7118'] },
  size: { slug: 'aquanaut-5167-5168', title: '5167 / 5168 · 尺寸、表耳与胶带', ids: ['5167', '5168'] },
  luce: {
    slug: 'aquanaut-luce-5067-5068-5069',
    title: '5067 / 5068 / 5069 · 表耳镶嵌',
    ids: ['5067', '5068', '5069'],
  },
  modern: {
    slug: 'aquanaut-luce-5267-5268-5269',
    title: '5267 / 5268 / 5269 · 数字 3 与昼夜窗',
    ids: ['5267', '5268', '5269'],
  },
  square: { slug: 'cubitus-5821-7128', title: '5821 / 7128 · 方壳尺寸与链带', ids: ['5821', '7128'] },
  aqua: {
    slug: 'aquanaut-5164-5261-5968',
    title: '5164 / 5261 / 5968 · 手雷的三种复杂功能',
    ids: ['5164', '5261', '5968'],
  },
  moon: {
    slug: 'nautilus-5712-5726-5740',
    title: '5712 / 5726 / 5740 · 月相与小盘布局',
    ids: ['5712', '5726', '5740'],
  },
  cubitus: {
    slug: 'cubitus-5821-7128-5822',
    title: '5821 / 7128 / 5822 · 瞬跳大日历',
    ids: ['5821', '7128', '5822'],
  },
  travel: {
    slug: 'travel-time-5164-5269-5990',
    title: '5164 / 5269 / 5990 · 跨系列两地时',
    ids: ['5164', '5269', '5990'],
  },
}
export const related = (ids: string[]) =>
  Object.entries(topics)
    .filter(([, g]) => ids.every((id) => g.ids.includes(id)))
    .sort((a, b) => a[1].ids.length - b[1].ids.length)
export const clues: Record<string, string> = {
  '5711': '中央三针，图中 3 点日历没有明显的金属边框。',
  '5811': '中央三针，3 点日期窗有一圈明亮的金属框。',
  '5810': '只有时针与分针，3 点是完整时标。',
  '5726': '12 点下方有并排双窗，6 点有月相和日期。',
  '5740': '左右各一盘，右盘内圈标出闰年周期。',
  '5712': '左上动力储存、左下月相、右下小秒，三处不对称。',
  '5980': '左耳完整，3 点开窗，6 点同轴累计时分。',
  '5990': '左右各有双键，上方读日期，下方读计时分钟。',
  '7010': '波浪纹盘，3 点开窗读日期。',
  '7118': '波浪纹盘，数字 12 和下方日期窗纵向对齐。',
  '5167': '本图为黑盘黑胶带，3 点日期，表径 40.8 mm。',
  '5168': '本图为卡其绿盘配同色胶带，表径 42.2 mm。',
  '5164': '左侧双键，6 点小盘用指针读日期。',
  '5261': '月相在上方，左右分读月份与星期，6 点开窗。',
  '5968': '右侧双键，6 点小盘累计分钟，3 点日期。',
  '5067': '图中是钢壳黑盘，钻石止于表圈。',
  '5068': '图中是玫瑰金壳配白盘，表耳光洁。',
  '5069': '沿表圈向外看，表耳也有铺镶。',
  '5267': '日期窗占据数字 3 的位置。',
  '5268': '日期窗内侧保留数字 3。',
  '5269': '没有日期窗，6 点有家乡昼夜显示。',
  '5821': '图中为橄榄绿横纹盘，3 点日历，标称 45 mm。',
  '7128': '图中为蓝灰色横纹盘，3 点日历，标称 40 mm。',
  '5822': '12 点双位大日历，左下星期与月相，右下小秒。',
}
export const landmark: Record<string, number> = {
  '5711': 2,
  '5811': 0,
  '5810': 1,
  '5726': 0,
  '5740': 1,
  '5712': 0,
  '5980': 2,
  '5990': 1,
  '7010': 1,
  '7118': 1,
  '5167': 2,
  '5168': 0,
  '5164': 0,
  '5261': 0,
  '5968': 2,
  '5067': 1,
  '5068': 2,
  '5069': 0,
  '5267': 1,
  '5268': 1,
  '5269': 3,
  '5821': 1,
  '7128': 3,
  '5822': 0,
}
export function position(id: string, index: number): Position {
  const [x, y] = dials[id].points[index]
  return [x, y]
}
export function dial(id: string, focus?: Position | number, caption?: string): Observation {
  return {
    frame: dials[id],
    point: typeof focus === 'number' ? position(id, focus) : focus,
    caption: caption ?? (typeof focus === 'number' ? dials[id].points[focus][3] : clues[id]),
  }
}
type View = ComparisonSet['views'][number]
export const view = (label: string, photos: View['photos'], zoom = 2.2): View => ({ label, photos, zoom })
const perModel = (ids: string[], get: (id: string) => Observation) =>
  Object.fromEntries(ids.map((id) => [id, get(id)]))
export function collection(ids: string[], topics: View[] = [], title = '自选对比'): ComparisonSet {
  return {
    title,
    models: ids.map((id) => ({ id, code: dials[id].code, guide: guide(id), lab: lab(id) })),
    views: [
      view(
        '正面对比',
        perModel(ids, (id) => dial(id)),
        1,
      ),
      ...(topics.length
        ? topics
        : [
            view(
              '辨认位置',
              perModel(ids, (id) => dial(id, landmark[id])),
            ),
            view(
              '盘面中央',
              perModel(ids, (id) => dial(id, [100, 87])),
            ),
            view(
              '3 点位置',
              perModel(ids, (id) => dial(id, [142, 87])),
            ),
            view(
              '6 点位置',
              perModel(ids, (id) => dial(id, [100, 128])),
            ),
          ]),
    ],
  }
}
