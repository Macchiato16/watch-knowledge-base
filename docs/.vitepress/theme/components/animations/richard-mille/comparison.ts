import { richardMille } from './study'

// The two RM 035 variants are distinct rows so a single watch must match every observation.
export const filters = [
  { name: '螺丝', question: '只数正面表圈，能看到几颗螺丝？', options: ['8 颗', '12 颗'] },
  {
    name: '侧键',
    question: '表冠以外，哪里有按键？',
    options: ['只有表冠', '右下单键', '左下和右上', '右侧双键', '右双键＋左单键', '左右各两键'],
  },
  {
    name: '盘面',
    question: '看中央指针和日期窗，哪种最接近？',
    options: [
      '双针 · 无日期',
      '双针 · 右下日期',
      '三针 · 无日期',
      '顶部大日历',
      '左下日期＋副盘',
      '左上日期＋副盘',
    ],
  },
  {
    name: '表背',
    question: '从表背能看到什么？',
    options: ['实心底盖', '透底 · 无自动陀', '透底 · 单个自动陀', '透底 · 蝶形摆陀'],
  },
]
type Variant = [
  id: string,
  screws: 0 | 1,
  buttons: 0 | 1 | 2 | 3 | 4 | 5,
  face: 0 | 1 | 2 | 3 | 4 | 5,
  back: 0 | 1 | 2 | 3,
]
export const variants: Variant[] = [
  ['07-01', 0, 0, 0, 2],
  ['07-04', 1, 1, 0, 2],
  ['011', 1, 3, 3, 2],
  ['11-03', 1, 3, 3, 2],
  ['11-05', 1, 4, 3, 2],
  ['035', 0, 0, 2, 0],
  ['035', 1, 0, 2, 1],
  ['35-01', 1, 0, 2, 0],
  ['35-02', 1, 0, 2, 2],
  ['35-03', 1, 2, 2, 3],
  ['055', 1, 0, 2, 1],
  ['61-01', 1, 0, 2, 1],
  ['65-01', 1, 5, 5, 2],
  ['67-01', 0, 0, 1, 2],
  ['67-02', 0, 0, 0, 2],
  ['72-01', 1, 3, 4, 2],
]
export const allIds = [...new Set(variants.map((row) => row[0]))]
export const root = '/brands/richard-mille/'
export const detail = (id: string) => root + (id.includes('-') ? id.slice(0, 2) : id.slice(1)) + '/rm-' + id
export const labIds = ['011', '11-03', '11-05', '65-01', '72-01', '67-01', '07-04', '35-02', '35-03']
export const limitedClue = 'Americas 限量款示例，12 颗螺丝、手动透底'
export const clues: Record<string, string> = {
  '07-01': '中央实心饰片，表冠下没有按键',
  '07-04': '4 点选择键，6 点竖排 H/N/W',
  '011': '右侧斜切按把，6 点同轴累计盘',
  '11-03': '立体按把与轮毂式表冠，左侧没有 GMT 键',
  '11-05': '9 点 GMT 键，中央有第二时区箭头',
  '035': '9 点 RM035 铭牌，标准款为哑光合金密底',
  '35-01': '9 点 RM35-01 铭牌，碳纤维密底',
  '35-02': '9 点 RM35-02 铭牌，背面有单扇形摆陀',
  '35-03': '左下运动键，6 点显示 OFF / ON',
  '055': '对称壳，机芯边缘留空，没有 RAFA 铭牌',
  '61-01': '不对称表壳、宽护肩和两道横桥',
  '65-01': '11 点日期，左侧有追针键和快速上链键',
  '67-01': '立体数字，5 点日期，右上 W/D/H',
  '67-02': '彩绘交叉桥板、弹性带，无日期窗',
  '72-01': '7 点日期，两个累计盘分布在右上和右下',
}

export interface Photo {
  src: string
  crop: number[]
}
export type Target = [number, number]
export type Focus = number | Target | 'back' | 'side' | 'wear' | 'rotor'
const official = (src: string, scale = 1.85): Photo => ({ src, crop: [50, 50, scale] })
const black = official('/images/brands/richard-mille/study-rm/rm-35-02-front.png', 2)
const sides: Record<string, Photo> = {
  '011': official('/images/brands/richard-mille/study-rm/rm-011-side.png', 2.1),
  '11-03': official('/images/brands/richard-mille/study-rm/rm-11-03-side.png', 2.1),
  '11-05': official('/images/brands/richard-mille/study-rm/rm-11-05-side.png', 2.1),
  '67-01': official('/images/brands/richard-mille/study-rm/rm-67-01-side.png', 1.9),
  '67-02': official('/images/brands/richard-mille/study-rm/rm-67-02-side.png', 1.9),
}
const backs: Record<string, Photo> = {
  '07-01': official('/images/brands/richard-mille/study-rm/rm-07-01-back.png', 2.08),
  '07-04': official('/images/brands/richard-mille/study-rm/rm-07-04-back.png', 2.08),
  '011': official('/images/brands/richard-mille/study-rm/rm-011-back.png'),
  '11-03': official('/images/brands/richard-mille/study-rm/rm-11-03-back.png', 1.72),
  '11-05': official('/images/brands/richard-mille/study-rm/rm-11-05-back.png'),
  '035': official('/images/brands/richard-mille/study-rm/rm-035-back.png'),
  '35-01': official('/images/brands/richard-mille/study-rm/rm-35-01-back.png'),
  '35-02': official('/images/brands/richard-mille/study-rm/rm-35-02-back.png', 2),
  '35-03': official('/images/brands/richard-mille/study-rm/rm-35-03-back.png'),
  '055': official('/images/brands/richard-mille/study-rm/rm-055-back.png'),
  '61-01': official('/images/brands/richard-mille/study-rm/rm-61-01-back.png'),
  '65-01': official('/images/brands/richard-mille/study-rm/rm-65-01-back.png'),
  '67-01': official('/images/brands/richard-mille/study-rm/rm-67-01-back.png'),
  '67-02': { src: richardMille.extra['67-02'][2][1], crop: [37, 49, 1.64] },
  '72-01': official('/images/brands/richard-mille/study-rm/rm-72-01-back.png'),
}
export function photo(id: string, focus?: Focus, darkCase = false, limited = false): Photo {
  if (limited && id === '035')
    return { src: '/images/brands/richard-mille/35-manual/rm-035-americas.jpg', crop: [46, 33, 1.6] }
  if (focus === 'back') return backs[id]
  if (focus === 'side') return sides[id]
  if (focus === 'wear' || focus === 'rotor') {
    const name = focus === 'wear' ? (id === '035' ? '磨损' : '微距') : id === '35-03' ? '摆陀' : '背透'
    const extra = richardMille.extra[id].find((row) => row[0] === name)!
    return { src: extra[1], crop: [50, 50, extra[2]] }
  }
  if (darkCase && id === '35-02') {
    // Use the larger dial photograph for the two small digits on the plaque.
    if (focus === 3)
      return { src: '/images/brands/richard-mille/35-auto/rm-35-02-ca-carbon-tpt.webp', crop: [50, 43, 1.1] }
    return black
  }
  return richardMille.dials[id]
}
export function point(id: string, focus?: Focus, darkCase = false): Target | undefined {
  if (Array.isArray(focus)) return focus
  if (typeof focus !== 'number') return
  if (darkCase && id === '35-02')
    return (
      [
        [75, 53],
        [175, 87],
        [100, 119],
        [70, 85],
        [43, 108],
      ] as Target[]
    )[focus]
  const [x, y] = richardMille.dials[id].points[focus]
  return [x, y]
}
export const landmark: Record<string, number> = {
  '07-01': 2,
  '07-04': 1,
  '011': 1,
  '11-03': 4,
  '11-05': 1,
  '035': 3,
  '35-01': 3,
  '35-02': 3,
  '35-03': 2,
  '055': 3,
  '61-01': 2,
  '65-01': 0,
  '67-01': 2,
  '67-02': 2,
  '72-01': 3,
}
