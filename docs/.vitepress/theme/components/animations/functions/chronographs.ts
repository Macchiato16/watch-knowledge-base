import type { Lesson } from '../../comparisons'

type Detail = [caption: string, x: number, y: number, zoom: number]
type Watch = {
  ref: string
  brand: string
  src: string
  crop: number[]
  layout: Detail
  minutes: Detail
  seconds: Detail
  pushers: Detail
}

// Keep the table and the comparison on the same reference and front view.
// Detail positions are percentages inside the framed dial.
export const watches = {
  rm72: {
    ref: 'RM 72-01', brand: '理查米尔',
    src: '/images/brands/richard-mille/67-72/rm-72-01-rose-gold.jpg',
    crop: [50, 50, 1.4],
    layout: ['右上和右下两枚累计盘，左侧是小秒盘。', 46, 50, 1.5],
    minutes: ['2 点橙针累计 60 分钟，下方绿针累计 24 小时。', 53, 36, 2.6],
    seconds: ['9 点蓝色刻度圈内的小秒针随走时转动。', 35, 50, 2.8],
    pushers: ['右上启停，右下飞返。左侧没有追针按钮。', 73, 50, 1.41],
  },
  rm65: {
    ref: 'RM 65-01', brand: '理查米尔',
    src: '/images/brands/richard-mille/study-rm/rm-65-01-2.jpg',
    crop: [50, 47, 1.66],
    layout: ['左右两枚累计盘，小秒盘移到下方。', 48, 50, 1.45],
    minutes: ['3 点累计 30 分钟，对面的 9 点累计 12 小时。', 60, 49, 2.8],
    seconds: ['6 点小秒盘在两枚累计盘下方。', 47, 63, 2.9],
    pushers: ['左上 10 点控制追针，左下 8 点快速上链。', 26, 50, 1.45],
  },
  daytona: {
    ref: '126500LN', brand: '劳力士迪通拿',
    src: '/images/brands/rolex/study/126500ln-0001-front.jpg',
    crop: [51, 50, 1],
    layout: ['左右两盘累计时分，6 点小秒盘独立走时。', 46, 51, 1.65],
    minutes: ['右边读 30 分钟，左边读 12 小时。', 62, 47, 2.8],
    seconds: ['6 点副盘上沿标着 60，这里读走时秒数。', 46, 65, 2.7],
    pushers: ['表冠上下各有一枚按钮，根部带旋入式锁环。', 77, 50, 1.41],
  },
  pp5172: {
    ref: '5172G', brand: '百达翡丽',
    src: '/images/general/functions/chronograph/patek-5172g-001-front.png',
    crop: [50, 50, 1.7],
    layout: ['两个副盘分列左右，只有右盘负责计时累计。', 49, 52, 1.45],
    minutes: ['3 点累计 30 分钟，盘上方标着 30。', 63, 52, 2.5],
    seconds: ['9 点小秒盘上方标着 60，与右侧的 30 对照。', 36, 52, 2.5],
    pushers: ['表冠两侧的圆形按钮向外突出。', 75, 50, 1.45],
  },
  pp5980: {
    ref: '5980/60G', brand: '百达翡丽鹦鹉螺',
    src: '/images/general/functions/chronograph/patek-5980-60g-001-front.png',
    crop: [50, 47, 1.65],
    layout: ['6 点只有一个副盘，两根针共用一个轴心。', 50, 59, 1.65],
    minutes: ['看外侧分钟刻度，再看内侧的 12 小时刻度。', 50, 64, 2.45],
    seconds: ['没有独立小秒盘。6 点的两根针都用来计时。', 50, 64, 2.45],
    pushers: ['两枚长方形按钮贴着表壳，右下按钮可飞返。', 74, 50, 1.38],
  },
} satisfies Record<string, Watch>

function view(label: string, key: 'layout' | 'minutes' | 'seconds' | 'pushers') {
  const items: Lesson['items'] = Object.values(watches).map(watch => [
    watch.ref, watch.brand, watch.src, ...watch[key], watch.crop,
  ])
  return { label, items }
}

const views = [
  view('副盘布局', 'layout'),
  view('分钟累计', 'minutes'),
  view('走时小秒', 'seconds'),
  view('壳侧按钮', 'pushers'),
]
export const chronographs: Lesson = {
  title: '五款计时表实物对照',
  note: '点「两款并排」先看两只理查米尔。切换下方部位，对照同一功能在不同表款上的位置。',
  folder: '',
  items: views[0].items,
  views,
}
