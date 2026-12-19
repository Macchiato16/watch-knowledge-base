import type { Dial } from '../patek/dials'
import type { StudyCatalog } from '../patek/modelStudy'
import type { Position } from '../../modelCompare'
import { photos, type Angle } from './photos'

export const base = '/brands/rolex/'
export const path = (slug = '') => base + 'comparisons/' + slug
export const detail = (id: string) => base + photos[id].dir + '/' + id
export const link = (id: string, operation = false) =>
  detail(id) + (operation ? '#rolex-operation' : '#rolex-dial')
export const models = Object.keys(photos)
export const type = (id: string) => photos[id].dir
export const daytona = (id: string) => type(id) === 'daytona'
export const gmt = (id: string) => type(id) === 'gmt-master-ii'
export const diver = (id: string) => type(id) === 'submariner'
export const yacht = (id: string) => id === '126655'
export const dd = (id: string) => type(id) === 'day-date'
export const left = (id: string) => id === '126720vtnr'
export const old = (id: string) => id.startsWith('11')
export const rainbow = (id: string) => id.endsWith('rbow')
export const size = (id: string) => (id === '128238' ? 36 : diver(id) || id === '126334' ? 41 : 40)
export const calibre = (id: string) =>
  daytona(id) ? (old(id) ? '4130' : '4131') : gmt(id) ? '3285' : dd(id) ? '3255' : '3235'

interface Profile {
  name: string
  other: string
  bezel: string
  face: string
  band: string
  find: string
  focus: number
}
const profile = (
  name: string,
  other: string,
  bezel: string,
  face: string,
  band: string,
  find: string,
  focus = 0,
): Profile => ({ name, other, bezel, face, band, find, focus })
export const profiles: Record<string, Profile> = {
  '116500ln': profile(
    '老款熊猫迪',
    '126500ln',
    '黑色陶瓷一直延伸到圈口边缘。',
    '白盘上三个黑色副盘环较宽，时标较饱满。',
    '三排钢链的中节抛光，外侧为拉丝。',
    '白盘钢迪上较宽的黑色副盘环',
    1,
  ),
  '126500ln': profile(
    '新款熊猫迪',
    '116500ln',
    '黑陶圈外有一条连续的亮色金属细边。',
    '白盘黑环变细，时标拉长。',
    '钢链中节仍为抛光，需回看外圈判断代际。',
    '白盘钢迪黑陶圈外的金属细边',
  ),
  '116505': profile(
    '玫瑰金迪',
    '126505',
    '永恒玫瑰金圈直接刻测速数字。',
    '本图粉色盘配黑色小盘，条形时标较宽。',
    '链节与表耳同为暖粉色。',
    '粉色盘旧款 6 点下方连续的 SWISS MADE',
    3,
  ),
  '126505': profile(
    '新款玫瑰金迪',
    '116505',
    '仍为玫瑰金刻字圈，别把反光当作陶瓷圈。',
    '粉色盘、黑色小盘与细长时标相邻。',
    '暖粉色蚝式链带与壳体相接。',
    '粉色盘新款 6 点下方的印刷小皇冠',
    3,
  ),
  '116508': profile(
    '绿金迪',
    '126508',
    '黄金测速圈，数字直接刻在金属上。',
    '绿色小盘底与主盘连成一片，只留金色细环。',
    '黄金蚝式三排链，表耳和中节同色。',
    '绿色主盘内的绿底小盘',
    1,
  ),
  '126508': profile(
    '新绿金迪',
    '116508',
    '黄金测速圈，先看小盘底色再断代。',
    '本图亮绿盘上有三块实心金色小盘。',
    '黄金三排链与金色表耳相接。',
    '亮绿盘里的实心金色小盘',
    1,
  ),
  '116515ln': profile(
    '玫瑰金胶带迪',
    '116518ln',
    '黑色陶瓷测速圈外没有新款金属细边。',
    '本图可沿黑色小盘外侧找陨石盘的交错纹理。',
    '黑色 Oysterflex 接玫瑰金端件，早期还有皮带版。',
    '黑色表带上方的玫瑰金端件',
    2,
  ),
  '116518ln': profile(
    '初代余文乐',
    '126518ln',
    '黑陶圈到外缘为止，没有连续的黄金细框。',
    '香槟盘配黑色小盘，留意较宽的旧款时标。',
    '黑色 Oysterflex 接黄金端件。',
    '香槟盘旧款未镶金边的陶瓷外缘',
  ),
  '126518ln': profile(
    '新余文乐',
    '116518ln',
    '黑色陶瓷外沿被细窄的黄金边包围。',
    '图中金色主盘配黑色小盘，时标更修长。',
    '表耳间是黄金端件，向下是黑色 Oysterflex。',
    '胶带金迪黑陶圈外的黄金细边',
  ),
  '126506': profile(
    '铂金冰蓝迪',
    '126500ln',
    '栗棕色陶瓷圈外缘有浅色金属细框。',
    '本图冰蓝色盘配栗色副盘环。',
    '银白色链带要结合铂金印记和背透核对。',
    '冰蓝盘外面的栗棕色测速圈',
  ),
  '116595rbow': profile(
    '玫瑰金彩虹迪',
    '126599rbow',
    '渐变宝石替代了测速数字，观察相邻色阶。',
    '图中黑色主盘配暖粉色小盘。',
    '钻石表耳向下过渡到玫瑰金链带。',
    '彩虹圈下方暖粉色的链节',
    2,
  ),
  '126599rbow': profile(
    '白金彩虹迪',
    '116595rbow',
    '外圈为渐变彩色宝石，没有测速刻度。',
    '黑盘配浅色小盘，放大看彩色时标。',
    '钻石表耳连接白色黄金链带。',
    '彩虹圈下方银白色的链节',
    2,
  ),
  '126710blro': profile(
    '百事圈 Pepsi',
    '126710blnr',
    '上半圈蓝、下半圈红，边界在 6 和 18 附近。',
    '红色箭头针配外圈读 24 小时。',
    '图中为钢质五珠链，也有三排蚝式链。',
    '百事圈下半部的红色刻度',
  ),
  '126710blnr': profile(
    '国米圈 Batman Batgirl',
    '126710blro',
    '上黑下蓝，注意最下方的蓝色 12。',
    '蓝色箭头针每天转一圈。',
    '图中五珠链的中间三列较窄，也有三排链配置。',
    '黑蓝圈下半部的蓝色刻度',
  ),
  '126710grnr': profile(
    '皮蛋圈 Bruce Wayne',
    '126710blnr',
    '上黑下灰，暗光下灰色很容易看成黑色。',
    '绿色箭头针与灰色下半圈形成对照。',
    '图中钢质五珠链，也有三排链配置。',
    '黑灰圈的灰色下半圈',
  ),
  '126720vtnr': profile(
    '左冠雪碧圈 Sprite',
    '126710grnr',
    '上黑下绿，继续确认左侧表冠与日期。',
    '绿色箭头针，别把它与奔驰时针混淆。',
    '图中为蚝式三排钢链，同型号另有五珠链。',
    '移到 9 点的日历放大镜',
    3,
  ),
  '126711chnr': profile(
    '间金沙士圈 Root Beer',
    '126715chnr',
    '上黑下棕，圈色与全金款相近。',
    '玫瑰金色箭头针与金色数字呼应。',
    '外侧链节与表耳呈银白色，中节为玫瑰金色。',
    '棕黑圈下方银白色的外排链节',
    2,
  ),
  '126715chnr': profile(
    '全金沙士圈 Root Beer',
    '126711chnr',
    '棕黑双色圈，继续向下检查链带外排。',
    '箭头针呈玫瑰金色，不能单凭针色判断全金。',
    '中节、外排与表耳都呈玫瑰金色。',
    '棕黑圈下方玫瑰金色的外排链节',
    2,
  ),
  '126610ln': profile(
    '有历黑水鬼',
    '126610lv',
    '黑色 60 分钟圈，零位是带夜光珠的倒三角。',
    '黑色盘配奔驰时针，没有 24 小时箭头针。',
    '三排钢链，中节也采用拉丝处理。',
    '黑色潜水圈前 15 分钟的密刻度',
  ),
  '126610lv': profile(
    '星巴克 绿水鬼',
    '126610ln',
    '绿色 60 分钟圈，零位有圆形夜光珠。',
    '盘面为黑色。只凭绿色表圈无法确定代际。',
    '三排拉丝钢链，沿表耳向下看中节。',
    '绿色潜水圈前 15 分钟的密刻度',
  ),
  '126655': profile(
    '玫瑰金胶带游艇',
    '126610ln',
    '黑色哑光圈底上有凸起的抛光刻度。',
    '黑盘下半部有红色系列字样。',
    '黑色 Oysterflex 直接衔接玫瑰金表耳。',
    '黑色浮雕圈下方的黑色弹性表带',
    2,
  ),
  '126334': profile(
    '日志型 41 Datejust',
    '228238',
    '12 点为皇冠标志，下面没有弧形星期窗。',
    '本图为薄荷绿条形时标盘，3 点单独开窗。',
    '图中为五珠链，中间三列细窄。另有蚝式链版本。',
    '薄荷绿盘上方独立的皇冠标志',
  ),
  '128238': profile(
    '星期日历型 36 黄金 DD',
    '228238',
    '上方弧形窗完整拼出星期。图中表径为 36 mm。',
    '本图为香槟色钻石时标，3 点另有日期。',
    '三排半圆形元首链，与五珠链的排数不同。',
    '香槟盘上的钻石时标',
    1,
  ),
  '228238': profile(
    '星期日历型 40 黄金 DD',
    '128238',
    '12 点弧窗显示星期。图中表径为 40 mm。',
    '亮黑色盘面镶 10 颗长阶梯形钻石，日期在右侧。',
    '同为元首链，核对尺寸还需看型号和实测。',
    '黑盘上方的弧形星期窗',
  ),
}
type Point = Dial['points'][number]
// Locate the print on each photographed dial, just above the rehaut.
const printY: Record<string, number> = {
  '116500ln': 139,
  '116508': 139,
  '116518ln': 139,
  '116595rbow': 135,
  '126599rbow': 139,
}
function points(id: string): Point[] {
  const p = profiles[id]
  const band: Point = [gmt(id) && id.endsWith('chnr') ? 77 : 100, 161, '表带接口', p.band]
  const date: Point = [
    left(id) ? 69 : 131,
    87,
    '日期窗',
    left(id) ? '凸透镜与表冠一起移到 9 点。' : '3 点凸透镜放大当地日期。',
  ]
  const crown: Point = [
    left(id) ? 24 : 175,
    87,
    '表冠',
    left(id) ? '表冠和护肩在左侧，结合正向文字排除镜像。' : '沿表冠外缘看护肩及与表壳的连接。',
  ]
  if (daytona(id))
    return [
      rainbow(id) ? [144, 39, '渐变宝石', p.bezel] : [146, 36, '外圈边缘', p.bezel],
      [126, 85, '分钟累计', p.face + ' 3 点小盘累计 30 分钟。'],
      band,
      [
        100,
        printY[id] ?? 137,
        '6 点印字',
        old(id)
          ? '看 SWISS 和 MADE 之间的留白。与新款对照时还要看时标。'
          : '找 SWISS 和 MADE 之间的印刷小皇冠。与镜面激光标记分开看。',
      ],
      [73, 85, '小时累计', '9 点指针累计 12 小时，读长计时先看这里。'],
      [100, 113, '走时小秒', '停止计时后这根针仍继续走，中央长针才是计时秒针。'],
      [166, 54, '计时按钮', '表冠上方是启停键，下方是归零键。两者各有旋紧式锁套。'],
    ]
  if (gmt(id))
    return [
      [62, 135, '双色外圈', p.bezel],
      [118, 119, '24 小时针', p.face],
      band,
      date,
      crown,
      [100, 25, '零位三角', '外圈三角对准 12 点时，箭头针指示基准时区。'],
    ]
  if (diver(id) || yacht(id))
    return [
      [142, 41, '分钟刻度', p.bezel],
      [100, yacht(id) ? 108 : 87, yacht(id) ? '红色字样' : '中央指针', p.face],
      band,
      date,
      crown,
      [
        100,
        25,
        '外圈零位',
        diver(id) ? '三角夜光珠对准分针，沿逆时针单向转动外圈。' : '外圈可双向转动，找哑光背景上的抛光三角。',
      ],
    ]
  return [
    [100, 48, dd(id) ? '星期窗' : '皇冠标志', p.bezel],
    [61, 65, '盘面时标', p.face],
    band,
    date,
    [
      54,
      41,
      '三角坑纹',
      dd(id)
        ? '黄金坑纹沿圈口反射光线，不能靠坑纹判断尺寸。'
        : '白色黄金坑纹圈搭配钢壳，核对表壳与表圈用料。',
    ],
  ]
}

export const dials: Record<string, Dial> = {}
export const landmark: Record<string, number> = {}
const match: StudyCatalog['match'] = {}
const extra: StudyCatalog['extra'] = {}
export const captions: Record<string, Partial<Record<Angle, string>>> = {}
export const target = (id: string, i: number): Position => {
  const [x, y] = dials[id].points[i]
  return [x, y]
}
const labels: Record<Angle, string> = {
  side: '壳侧',
  macro: '微距',
  back: '表背',
  clasp: '表扣',
  movement: '机芯',
}
const offsets: Record<string, Partial<Record<Angle, Position>>> = {
  '126505': { side: [57, 61], macro: [75, 53], clasp: [42, 64] },
  '126506': { side: [62, 53], back: [52, 49], clasp: [48, 49] },
  '126508': { side: [51, 49], back: [50, 67], clasp: [44, 56] },
  '116595rbow': { back: [63, 49], side: [73, 47], macro: [42, 27] },
  '126599rbow': { side: [65, 52], macro: [66, 50], clasp: [36, 52] },
}
export function focus(id: string, k: Angle): Position {
  return (
    offsets[id]?.[k] ??
    (k === 'side' ? [daytona(id) ? 74 : left(id) ? 29 : 70, 66] : k === 'back' ? [50, 35] : [50, 50])
  )
}
for (const id of models) {
  const m = photos[id],
    p = profiles[id]
  const face = points(id)
  dials[id] = { code: m.code, ...m.front, points: face }
  landmark[id] = p.focus
  match[id] = [p.other, p.bezel + ' ' + p.face, p.find]
  const variant = m.variant ? '同型号另一个配置（' + m.variant + '）。' : ''
  const notes: Record<Angle, string> = {
    side: daytona(id)
      ? '沿壳侧辨认表冠与两枚计时按把，注意锁套的位置。'
      : left(id)
        ? '从表壳左侧找表冠，再向盘内找日期。'
        : '从侧面看表圈高度和表冠与壳体的连接。',
    macro: rainbow(id)
      ? '看彩色宝石在圈口的排列，再沿表耳找小颗铺镶。'
      : daytona(id)
        ? '看测速圈与盘面之间的层次，结合正面的时标形状判断。'
        : dd(id) || id === '126334'
          ? '从外圈移到盘缘，看时标、分钟轨与内影圈的分界。'
          : '从刻度边缘向内看，区分可旋转的外圈与固定的内影圈。',
    back:
      id === '126506'
        ? '透明底盖内可见 4131 机芯的镂空摆陀。'
        : '先看实心底盖，再沿两侧核对表带材质和连接方式。',
    movement: '这张照片已打开底盖。留意中央自动陀与下方夹板，本款搭载 ' + calibre(id) + ' 机芯。',
    clasp: '沿扣盖与折叠臂看连接方式，核对表扣与链节的材质。',
  }
  extra[id] = []
  captions[id] = {}
  for (const [k, file] of Object.entries(m.photos) as [Angle, string][]) {
    const [x, y] = focus(id, k)
    const note = variant + notes[k]
    captions[id][k] = note
    extra[id].push([labels[k], file, 1, [labels[k] + '细节', x, y, note]])
  }
}
export function catalog(id: string): StudyCatalog {
  return {
    brand: 'ROLEX',
    anchor: 'rolex-dial',
    dials,
    match,
    extra,
    pairLabels: daytona(id)
      ? ['外圈', '小盘', '表带', '6 点印字']
      : gmt(id)
        ? ['圈色', '指针', '表链', '日历', '表冠']
        : dd(id) || id === '126334'
          ? ['12 点', '时标', '表链', '日期']
          : ['外圈', '盘面', '表带', '日期'],
  }
}

export const leather = { src: '/images/brands/rolex/study/116515ln-leather.jpg', crop: [50, 50, 1.5] }
extra['116515ln'].push([
  '皮带',
  leather.src,
  1,
  ['早期配置', 50, 85, '这枚同型号腕表配棕色皮带。看带面的纹理与表耳间的连接。'],
])
