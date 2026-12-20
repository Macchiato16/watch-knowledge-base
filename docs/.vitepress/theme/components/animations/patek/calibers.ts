import type { Plate } from './plates'

interface Caliber extends Plate {
  name: string
  type: string
  model: string
  link: string
  description: string
  family?: string
  branches?: [suffix: string, model: string, link: string][]
}

// Positions in the same 200 × 174 frame as the dial photographs.
export const calibers: Caliber[] = [
  {
    name: 'Cal. 26-330 S C',
    type: '中央自动陀',
    model: '5811/1G',
    family: '26-330',
    branches: [
      ['S C', '5811', 'nautilus/5811'],
      ['S C FUS', '5164G', 'aquanaut/5164'],
    ],
    link: 'nautilus/5811',
    src: '/images/brands/patek-philippe/movements/26-330-sc.png',
    crop: [50, 50, 1.44],
    description: '先找正中央的轴心。下半圈的 21K 金自动陀围着这个轴心旋转。',
    spots: [
      ['自动陀', [81, 127], '顺着十字徽标往上看，金色摆陀一直连到机芯正中央。'],
      ['摆轮', [94, 41], '透过摆轮夹板，能看到金色轮缘。摆轮来回摆动，控制走时节奏。'],
      ['PP 印记', [140, 56], '摆轮右侧有一枚金色小盾牌，里面是交叠的两个 P。'],
    ],
  },
  {
    name: 'Cal. 240 PS IRM C LU',
    type: '珍珠陀',
    model: '5712/1R',
    family: '240',
    branches: [
      ['PS IRM C LU', '5712', 'nautilus/5712'],
      ['Q', '5740', 'nautilus/5740'],
      ['PS CI J LU', '5822', 'cubitus/5822'],
    ],
    link: 'nautilus/5712',
    src: '/images/brands/patek-philippe/movements/240-ps-irm-c-lu.png',
    crop: [50, 50, 1.26],
    description: '左下角的 22K 金小摆陀嵌在机芯里。摆陀的轴心偏向一侧，给超薄结构腾出了空间。',
    spots: [
      ['珍珠陀', [69, 108], '找卡拉卓华十字。十字正上方的银色圆心就是这枚小摆陀的转轴。'],
      ['摆轮', [99, 40], '上方露出一圈金色轮缘，中间横跨一块打磨过的摆轮夹板。'],
      ['夹板', [144, 116], '沿 PATEK PHILIPPE 刻字看，夹板表面有一道道明暗相间的日内瓦波纹。'],
    ],
  },
  {
    name: 'Cal. CH 28-520 C FUS',
    type: '飞返计时',
    model: '5990/1A',
    family: 'CH 28-520',
    branches: [
      ['C', '5980', 'nautilus/5980'],
      ['C FUS', '5990', 'nautilus/5990'],
    ],
    link: 'nautilus/5990',
    src: '/images/brands/patek-philippe/movements/ch-28-520-c-fus.png',
    crop: [50, 50, 1.26],
    description: '同样是中央大自动陀。把表翻回正面，左侧双键调两地时，右侧双键管飞返计时。',
    spots: [
      ['轴心', [100, 85], '看中央的一圈滚珠，再向下找带十字徽标的金色摆陀。'],
      ['摆轮', [55, 76], '摆轮挪到了画面左侧，下半部被自动陀挡住了。'],
      ['PP 印记', [75, 53], '盾形印记在这块夹板上，顺着夹板边缘还能找到抛光的亮边。'],
    ],
  },
  {
    name: 'Cal. 30-255 PS',
    type: '手动上链',
    model: '6119G',
    link: 'reference-guide#pp-6119',
    src: '/images/brands/patek-philippe/movements/30-255-ps.png',
    crop: [50, 50, 1.26],
    description: 'Calatrava 6119 是手动上链小三针。背透没有自动陀遮挡，上半部两块大夹板一览无余。',
    spots: [
      ['夹板', [64, 59], '斜向的日内瓦波纹贯穿夹板，在螺丝和红宝石轴承旁边看得最清楚。'],
      ['轮系', [81, 103], '两块夹板之间露出金色齿轮，沿轮缘能看见相互啮合的轮齿。'],
      ['摆轮', [130, 132], '摆轮在右下方，沿着金色轮缘，能看到横跨摆轮的夹板。'],
    ],
  },
  {
    name: 'Cal. E 23-250 S C',
    type: '石英',
    model: '7010',
    family: 'E 23-250',
    branches: [
      ['S C', '7010', 'nautilus/7010'],
      ['S FUS 24H', '5269', 'aquanaut/5269'],
    ],
    link: 'nautilus/7010',
    src: '/images/brands/patek-philippe/movements/e23-250-sc.png',
    crop: [50, 50, 1.63],
    description: '女款鹦鹉螺 7010 用石英机芯。看右下方的圆形电池，再回想正面一秒一跳的大秒针。',
    spots: [
      ['电池', [125, 128], '圆形电池嵌在右下方，电池外缘贴着夹板的弧形开口。'],
      ['机芯刻字', [101, 52], '中央小夹板上可以找到 E 23-250，和表款编号 7010 分开记。'],
    ],
  },
]
