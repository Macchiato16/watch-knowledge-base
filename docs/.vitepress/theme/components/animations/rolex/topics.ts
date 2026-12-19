import { profiles, dials, daytona, dd, focus, captions, gmt, link, target, landmark } from './catalog'
import type { ComparisonSet, Observation } from '../../modelCompare'
import type { Angle } from './photos'
import { photos } from './photos'

function topic(slug: string, title: string, refs: string) {
  return { slug, title, ids: refs.split(' ') }
}
export const topics: Record<string, ReturnType<typeof topic>> = {
  steel: topic('daytona-steel-116500ln-vs-126500ln', '116500LN / 126500LN · 两代钢迪', '116500ln 126500ln'),
  flex: topic(
    'daytona-oysterflex-116515ln-116518ln-vs-126518ln',
    '胶带迪 · 金色、端件与外圈',
    '116518ln 126518ln 116515ln',
  ),
  precious: topic(
    'daytona-precious-116505-116508-vs-126505-126508-126506',
    '贵金属迪通拿 · 五款看圈口和盘色',
    '116505 126505 116508 126508 126506',
  ),
  green: topic('daytona-green-116508-126508', '116508 / 126508 · 两代绿金迪', '116508 126508'),
  rainbow: topic(
    'daytona-rainbow-116595rbow-vs-126599rbow',
    '彩虹迪 · 玫瑰金与白色黄金',
    '116595rbow 126599rbow',
  ),
  president: topic('day-date-128238-vs-228238', '128238 / 228238 · 星期日历型 36 与 40', '128238 228238'),
  dress: topic(
    'fluted-dress-datejust-126334-vs-day-date',
    '三角坑纹圈 · 日志型与星期日历型',
    '126334 128238 228238',
  ),
  sub: topic('submariner-126610ln-126610lv', '126610LN / 126610LV · 黑圈与绿圈', '126610ln 126610lv'),
  nautical: topic(
    'submariner-126610ln-yacht-master-126655',
    '黑色分钟圈 · 潜航者与游艇名仕',
    '126610ln 126655',
  ),
  rotating: topic(
    'rotating-bezel-submariner-vs-gmt-vs-yacht-master',
    '旋转外圈 · 潜航者、格林尼治与游艇',
    '126610ln 126710blro 126655 126610lv',
  ),
  gmt: topic(
    'gmt-master-ii-six-models-matrix',
    'GMT-Master II · 六款圈色、表冠与表链',
    '126710blro 126710blnr 126710grnr 126720vtnr 126711chnr 126715chnr',
  ),
  rootbeer: topic('gmt-126711chnr-126715chnr', '沙士圈 · 间金与全金', '126711chnr 126715chnr'),
}
export const related = (ids: string[]) =>
  Object.values(topics)
    .filter((t) => ids.every((id) => t.ids.includes(id)))
    .sort((a, b) => a.ids.length - b.ids.length)
type View = ComparisonSet['views'][number]
// Only straight-on photos belong in these alternate dial views.
const variants: Record<string, Observation> = {
  '128238': {
    frame: { src: '/images/brands/rolex/day-date/rolex-day-date-128238-0069.jpg', crop: [50, 50, 2.45] },
    variant: '128238-0069',
    caption: '渐变绿盘的 6 点和 9 点为方钻，其他位置以圆钻为主。',
  },
  '228238': {
    frame: { src: '/images/brands/rolex/day-date/rolex-day-date-228238-0069.jpg', crop: [50, 50, 2.45] },
    variant: '228238-0069',
    caption: '同为渐变绿盘，刻度换成立体罗马数字，12 点保留星期窗。',
  },
  '126334': {
    frame: { src: '/images/brands/rolex/dj-sub-ym/m126334-0022.jpg', crop: [50, 50, 2.45] },
    variant: '126334-0022',
    caption: '灰盘配绿色罗马数字。看 12 点的皇冠和 9 点的条形时标。',
  },
  '116515ln': {
    frame: { src: '/images/brands/rolex/daytona-of/rolex-daytona-116515ln-0059.jpg', crop: [51, 51, 1.75] },
    variant: '116515LN-0059',
    caption: '粉色盘搭配黑色小盘，表耳和端件也是暖粉色。',
  },
  '116518ln': {
    frame: { src: '/images/brands/rolex/daytona-of/rolex-daytona-116518ln-0047.png', crop: [50, 42, 1.95] },
    variant: '116518LN-0047',
    caption: '同一代黄金款也有黑底金色小盘，继续核对陶瓷圈外缘。',
  },
  '126518ln': {
    frame: { src: '/images/brands/rolex/daytona-of/rolex-daytona-126518ln-0014.jpg', crop: [50, 50, 2.45] },
    variant: '126518LN-0014',
    caption: '亮蓝色漆面与黑色小盘形成反差。外圈仍有黄金细边。',
  },
  '116595rbow': {
    frame: {
      src: '/images/brands/rolex/daytona-rbow/rolex-daytona-116595rbow-0004-pave.png',
      crop: [50, 41, 1.95],
    },
    variant: '116595RBOW-0004',
    caption: '密镶钻石的主盘，表耳下方仍能看见玫瑰金链节。',
  },
}
export function collection(ids: string[], title: string): ComparisonSet {
  const views: View[] = []
  function add(label: string, zoom: number, get: (id: string) => Observation) {
    views.push({ label, zoom, photos: Object.fromEntries(ids.map((id) => [id, get(id)])) })
  }
  function detail(label: string, index: number, zoom = 2.25) {
    add(label, zoom, (id) => ({
      frame: dials[id],
      point: target(id, index),
      caption: dials[id].points[index][3],
    }))
  }
  function angle(label: string, k: Angle) {
    if (!ids.every((id) => photos[id].photos[k])) return
    add(label, 1.65, (id) => {
      const [x, y] = focus(id, k)
      const set = photos[id]
      return {
        frame: { src: set.photos[k]!, crop: [50, 50, 1] },
        point: [x * 2, y * 1.74],
        caption: captions[id][k]!,
        variant: id.toUpperCase() + (set.variant ? ' · ' + set.variant : ''),
      }
    })
  }
  add('正面对比', 1, (id) => ({
    frame: dials[id],
    caption: profiles[id].name + ' · ' + profiles[id].find + '。',
  }))
  if (ids.every(daytona)) {
    detail('表圈外缘', 0, 2.7)
    detail('副盘与时标', 1)
    detail('6 点印字', 3, 3)
    detail('链带与端件', 2)
    if (ids.every((id) => topics.flex.ids.includes(id))) add('换盘色辨认', 1, (id) => variants[id])
    if (ids.every((id) => topics.rainbow.ids.includes(id))) {
      add('钻盘与黑盘', 1, (id) => variants[id] ?? { frame: dials[id], caption: profiles[id].face })
    }
    if (ids.every((id) => id.endsWith('500ln'))) {
      add('同看黑盘', 2, (id) =>
        id === '116500ln'
          ? {
              frame: {
                src: '/images/brands/rolex/daytona-of/rolex-daytona-116500ln-0002.png',
                crop: [50, 42, 1.95],
              },
              variant: '116500LN-0002',
              caption: '黑盘版本仍要看较宽的副盘环。',
              point: [126, 85],
            }
          : {
              frame: {
                src: '/images/brands/rolex/daytona-of/rolex-daytona-126500ln-0002.jpg',
                crop: [50, 50, 2.45],
              },
              variant: '126500LN-0002',
              caption: '黑盘配较细的浅色副盘环，继续核对圈口亮边。',
              point: [126, 85],
            },
      )
    }
  } else if (ids.every((id) => dd(id) || id === '126334')) {
    detail('12 点位置', 0)
    detail('时标', 1)
    detail('表链排数', 2)
    detail('日期', 3)
    detail('坑纹外圈', 4)
    add(ids.every(dd) ? '绿盘对照' : '换盘色辨认', 1, (id) => variants[id])
  } else if (!ids.some((id) => daytona(id) || dd(id) || id === '126334')) {
    detail(ids.every(gmt) ? '双色表圈' : '外圈刻度', 0, 1.75)
    detail(ids.every(gmt) ? '箭头针' : '指针与盘面', 1)
    detail('表冠方向', 4)
    detail('日期位置', 3)
    detail('表链与表耳', 2)
    detail('外圈零位', 5)
  } else {
    add('识别位置', 2.2, (id) => ({
      frame: dials[id],
      point: target(id, landmark[id]),
      caption: profiles[id].find,
    }))
    detail('外圈与上方', 0)
    detail('表带接口', 2)
  }
  angle('斜侧实拍', 'side')
  angle('局部实拍', 'macro')
  angle('底盖', 'back')
  angle('开盖机芯', 'movement')
  return {
    title,
    views,
    models: ids.map((id) => ({ id, code: dials[id].code, guide: link(id), lab: link(id, true) })),
  }
}
