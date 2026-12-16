import type { PartId } from './partsData'
import type { Mode } from './stage'
export const modes: Record<Mode, string> = {
  assembled: '整表',
  exploded: '拆解',
  movement: '透视',
  section: '剖面',
  macro: '微距'
}
export const lessons: [string, string, number, Mode, PartId | null][] = [
  ['从完整腕表开始', '拖动观察表头，再沿上下两端找到连接手腕的表带。', 0, 'assembled', null],
  [
    '分开表带与生耳',
    '看表耳与表带之间的细横杆。生耳两端可伸缩，装好后卡在表耳孔内。短带末端的针扣用来固定表带。',
    0.18,
    'exploded',
    null
  ],
  ['认清表壳与表冠', '找到中壳右边的旋钮。表冠通过细长的柄轴连接机芯。', 0.32, 'exploded', null],
  [
    '分清表镜和表圈',
    '最上方是透明表镜，下面的金属环是表圈。点选表圈，观察中间留给表镜的开口。',
    0.42,
    'exploded',
    null
  ],
  [
    '分清表盘和指针',
    '蓝色表盘承载时标和分钟刻度，三根指针在它上方转动。依次点「表盘」和「指针」，对照静止的刻度与走动的指针。',
    0.52,
    'exploded',
    'dial'
  ],
  ['打开底盖', '看最下方的透明底盖。透过它能从背面观察机芯。', 0.65, 'exploded', null],
  [
    '找到自动陀',
    '半圆配重绕中心转动，为自动上链机构提供动力。试试「拨动自动陀」。',
    0.79,
    'exploded',
    'rotor'
  ],
  [
    '看清传动轮系',
    '回到盘面一侧，隐藏显示层。发条盒储存能量，轮系传递动力，擒纵机构控制释放节奏。',
    0,
    'movement',
    null
  ],
  [
    '观察摆轮和游丝',
    '金色摆轮来回摆动，蓝色游丝外端固定、内端随轴转动。切到慢放看得更清楚。',
    0,
    'macro',
    null
  ],
  ['还原整表', '试着从外到内复述表镜、显示层、机芯和底盖的位置，再做一次找部件练习。', 0, 'assembled', null]
]
export const quiz: [PartId, string][] = [
  ['crown', '哪个部件可以旋转，用来上链或调校时间？'],
  ['strap', '哪一部分环绕手腕？'],
  ['lugs', '什么结构从中壳伸出，用来连接表带？'],
  ['spring-bar', '找到横跨两只表耳、两端带有弹簧针的连接杆。'],
  ['clasp', '短带末端用来锁紧腕表的部件在哪里？'],
  ['crystal', '哪一层透明材料保护指针和盘面？'],
  ['bezel', '透明表镜外侧的金属环叫什么？'],
  ['dial', '印有分钟刻度、装有立体时标的蓝色圆盘叫什么？'],
  ['hands', '哪些部件在盘面上方转动，指向不同刻度来显示时间？'],
  ['case-back', '翻到背面，找到封闭表壳后方的部件。'],
  ['mid-case', '哪一圈主体结构容纳机芯并连接表耳？'],
  ['rotor', '哪个偏心重锤可把佩戴时的运动传给上链机构？'],
  ['balance-wheel', '哪个金色轮子会左右往复摆动？'],
  ['hairspring', '哪一根细小的螺旋弹簧给摆轮提供回复力？']
]
const shell = ['structure/case-crown-lugs', '百达翡丽 5811 · 表冠、表耳与中壳侧面']
const back = ['structure/exhibition-caseback-rotor', '百达翡丽 5811 · 透底机芯与中央自动陀']
export const photos: Partial<Record<PartId, string[]>> = {
  'case-overall': shell,
  'mid-case': shell,
  lugs: shell,
  dial: ['craftsmanship/dial/breguet-hand-guilloche-dial', '宝玑 Classique · 对照玑镂纹理和模型的放射纹'],
  bezel: ['craftsmanship/case/ap-royal-oak-15500st-bevel-macro', '爱彼皇家橡树 15500ST · 表圈拉丝与抛光倒角'],
  crown: shell,
  clasp: ['structure/deployant-clasp-open', '劳力士 116515LN · 折叠扣，对照模型中的针扣'],
  'case-back': back,
  rotor: back,
  movement: back,
  'balance-wheel': back,
  hairspring: ['structure/balance-wheel-hairspring', '百达翡丽 Spiromax · 硅游丝']
}
