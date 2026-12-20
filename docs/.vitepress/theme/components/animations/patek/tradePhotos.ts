import type { Lesson } from '../../comparisons'

function pair(title: string, note: string, items: Lesson['items']): Lesson {
  return { title, note, items, fixedPair: true, folder: '' }
}

export const tradePhotos = {
  finish: pair('5811/1G · 顺着倒角看一圈', '从表冠护肩看到表圈外沿，再转到表背看一体式底壳的外沿。', [
    [
      '正面与壳侧',
      '表冠上方',
      '/images/brands/patek-philippe/craftsmanship/patek-nautilus-5811-bezel-bevel-macro.jpg',
      '找表圈平面和壳侧之间的亮边。',
      50,
      48,
      2,
    ],
    [
      '背透与底壳',
      '表壳外沿',
      '/images/brands/patek-philippe/nautilus-core/patek-5811-1g-001-caseback.jpg',
      '观察底壳边缘的拉丝和转角。',
      19,
      44,
      1.8,
    ],
  ]),
  clasp: pair('手雷 5167A · 新老表扣', '点「观察细节」，对比扣盖侧面和释放按钮。', [
    [
      '早期压扣',
      '5167A',
      '/images/brands/patek-philippe/clasps/pp-aquanaut-old-friction-clasp-5167a.jpg',
      '看十字两侧，扣座光滑。',
      50,
      80,
      2.7,
    ],
    [
      '双按折叠扣',
      '5167A',
      '/images/brands/patek-philippe/clasps/pp-aquanaut-new-4catch-clasp-5167a.jpg',
      '扣座边上多了释放按钮。',
      43,
      56,
      1.8,
    ],
  ]),
  green: pair('两款橄榄绿盘钢王', '点「观察细节」，沿 12 点位往两边看表圈。', [
    [
      '原厂素圈',
      '5711/1A-014',
      '/images/brands/patek-philippe/reference-guide/patek-5711-1a-014-front.jpg',
      '垂直拉丝平面，外沿一道抛光亮边。',
      50,
      23,
      2.6,
      [50, 50, 1.7],
    ],
    [
      '原厂长方钻圈',
      '5711/1300A-001',
      '/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg',
      '长方钻沿表圈排列，转角处收口。',
      50,
      23,
      2.6,
      [50, 50, 1.7],
    ],
  ]),
  papers: pair('出生纸与档案摘录', '先读文件抬头，再找编号。', [
    [
      '原产地证书',
      'Certificate of Origin',
      '/images/brands/patek-philippe/warranty/pp-modern-pp-seal-certificate-5524r.jpg',
      '核对型号、机芯号、表壳号与售出信息。',
      50,
      24,
      2.1,
    ],
    [
      '档案摘录',
      'Extract from the Archives',
      '/images/brands/patek-philippe/warranty/pp-extract-from-the-archives-seal.jpg',
      '找档案中记录的生产与首次销售日期。',
      63,
      41,
      2,
    ],
  ]),
}
