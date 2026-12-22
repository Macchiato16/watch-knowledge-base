import { dials } from './theme/components/animations/patek/dials'
import type { Lesson } from './theme/components/comparisons'

type Sample = Lesson['items'][number]
type View = [string, ...Sample[]]
const root = '/images/brands/patek-philippe/'

// Use the same straight-on frame as the identification cards. Detail coordinates
// are percentages within that frame, independent of the original photo size.
function front(id: string, cue: string, x = 50, y = 50, scale = 1.45): Sample {
  const { code, src, crop } = dials[id]
  return [code, '', src, cue, x, y, scale, crop]
}

function seriesExample(series: string, id: string, cue: string): Sample {
  const { src, crop } = dials[id]
  return [series, id, src, cue, 32, 39, 1.65, crop]
}

export function patekViews(key: string, originals: Sample[]) {
  // A number selects a photograph in the article. Extra angles use the official product gallery.
  function image(name: string, file: number | string, cue: string, x = 50, y = 50, scale = 2): Sample {
    const path =
      typeof file === 'number'
        ? originals[file]?.[2]
        : file.startsWith('/')
          ? file
          : root + (file.includes('/') ? '' : 'study/') + file
    return [name, '', path, cue, x, y, scale]
  }
  function strap(id: '5726' | '5167' | '5726A', name: string, cue: string): Sample {
    const leather = id === '5726A'
    const src = leather ? root + 'reference-guide/patek-5726a-001-leather.png' : dials[id].src
    return [name, '', src, cue, 50, 77, 2, [50, 50, leather ? 1 : 1.13]]
  }
  const views: Record<string, () => View[]> = {
    index: () => [
      [
        '三个运动风格系列',
        seriesExample('鹦鹉螺', '5711', '圆润八角表圈，两侧有护耳，盘面是横纹。'),
        seriesExample('手雷', '5167', '圆润八角表圈，盘面和胶带都有格纹。'),
        seriesExample('Cubitus', '5821', '方形表壳，四角收圆，两侧有护耳。')
      ]
    ],
    'reference-guide': () => [
      [
        '有无 /1',
        strap('5726A', '5726A-001', 'A 前面没有 /1，留意皮带与表壳的连接。'),
        strap('5726', '5726/1A-014', '同是精钢，/1 对应一体式钢链带。')
      ],
      [
        '圆钻与长方钻',
        front('5268', '圆钻之间能看见固定钻石的镶爪。', 50, 25, 2.2),
        ['5711/1300A-001', '', originals.find(([label]) => label === '5711/1300A')![2], '长方形钻石沿八角形表圈排列。', 50, 23, 2.2, [50, 50, 1.7]]
      ],
      [
        '白金与玫瑰金',
        front('5811', '5811/1G 的 G 对应白金。', 30, 42, 1.45),
        front('5712', '5712/1R 的 R 对应玫瑰金。', 30, 42, 1.45)
      ]
    ],
    clasps: () => [
      [
        '三种表带',
        strap('5726', '5726/1A · 钢链', '抛光中节与拉丝外链节相间。'),
        strap('5167', '5167A · 胶带', '格纹从表盘延续到胶带。'),
        strap('5726A', '5726A · 皮带', '看两侧缝线与皮革纹路。')
      ],
      [
        '翻盖 → 双按',
        image('早期 · 翻盖', 0, '看扣盖上的十字。', 50, 79, 3),
        image('2018 · 5740', '5740-clasp.jpg', '看两边的独立按键。', 50, 50, 1.15),
        image('2022 · 5811', 4, '看扣盖与中节的连接。', 50, 50, 1.25)
      ],
      [
        '四锁扣',
        image('5740 展开', '5740-open.jpg', '看两组十字形折叠臂。', 50, 50, 1.15),
        image('5811 展开', 2, '对照折叠臂与扣座。', 50, 44, 1.2)
      ],
      [
        '微调',
        image('闭合', 3, '观察扣盖两端。', 50, 50, 1.5),
        image('展开', 4, '留意两侧的延伸段。', 50, 50, 1.2)
      ],
      [
        '手雷新旧',
        image('老款压扣', 5, '侧面没有释放按钮。', 50, 75, 2.7),
        image('双侧按钮', 6, '扣盖旁可见侧键。', 50, 50, 1.6),
        image('展开', '5168_5.jpg', '观察扣臂的开合位置。', 50, 50, 1.1)
      ],
      [
        '皮带表扣',
        image('5227J · 针扣', 7, '看横梁中间的扣针。', 50, 50, 1.35),
        image('5320G · 灯笼扣', 8, '看十字镂空与内侧折叠臂。', 50, 50, 1.35)
      ]
    ],
    materials: () => [
      [
        '贵金属印记',
        image(
          '18K 金 · 示例',
          '/images/general/materials/hallmark-750.jpg',
          '750 表示成色，不能确定金的颜色。',
          50,
          39,
          1.5
        ),
        image(
          '铂金 · 示例',
          '/images/general/materials/hallmark-pt950.jpg',
          '先看 Pt，再看 950。',
          23,
          24,
          1.85
        )
      ],
      [
        '银白色外观',
        image(
          '5711/1A · 钢',
          '/images/general/materials/patek-nautilus-5711-steel.jpg',
          '看表圈拉丝。',
          50,
          33,
          2.3
        ),
        image('5811/1G · 白金', '5811_6.png', '白金和精钢在照片上都可能显银白色。', 50, 35, 2.2),
        image(
          '5711/1P · 铂金',
          'nautilus-core/patek-5711-1p-001-40th-platinum.jpg',
          '还需核对印记。',
          50,
          50,
          1.65
        )
      ],
      [
        '摆陀',
        image('5712/1R', '5712_0.jpg', '玫瑰金表壳，22K 金偏心珍珠陀。', 50, 50, 1),
        image('5811/1G', 'nautilus-core/patek-5811-1g-001-caseback.jpg', '白金表壳，21K 金中央自动陀。', 50, 50, 1.25)
      ]
    ],
    craftsmanship: () => [
      [
        '两种印记',
        image('日内瓦印记', 'geneva.jpg', '盾牌中有鹰和钥匙。', 50, 50, 1),
        image('PP 印记', 'overview/patek-philippe-seal.jpg', '盾牌里是两个 P。', 50, 68, 2.8)
      ],
      [
        '壳体打磨',
        image('镜面倒角', 0, '寻找连续的窄亮边。', 42, 51, 1.65),
        image('巴黎钉纹 · 6119G', '6119_1.jpg', '看表圈上的两排小金字塔。', 48, 48, 1.2)
      ],
      [
        '珐琅',
        image('5370P', 2, '放大检查 6 点位文字。', 52, 61, 4),
        image('5231J', 3, '沿海岸线观察分隔釉色的金丝。', 50, 50, 2)
      ],
      [
        '硅部件',
        image('擒纵轮', 'wheel.jpg', '观察轮缘的齿形。', 50, 50, 1.55),
        image('游丝', 'spring.jpg', '看同心螺旋与外端形状。', 50, 50, 1.55),
        image('Pulsomax', 'pulsomax.jpg', '对照擒纵叉和擒纵轮的相对位置。', 50, 50, 1.38)
      ],
      [
        '机芯修饰',
        image('PP 印记', 'overview/patek-philippe-seal.jpg', '找盾形里的双 P。', 50, 68, 2.6),
        image('日内瓦纹', '6119_0.jpg', '观察夹板条带的明暗。', 57, 45, 1.5),
        image('圆形粒纹', '5740_4.png', '看轮系周边互相叠压的圆纹。', 50, 28, 2.8)
      ]
    ],
    'warranty-evolution': () => [
      [
        '新老证书',
        image('1973 · 3580A', 0, '中间是出生纸，左下方是地区保修登记卡。', 50, 50, 1),
        image('1997 · 5015', 1, '看分行填写的机芯号与机芯型号。', 50, 50, 1),
        image('2008 · 5712G', 2, '先找售出日期，再找左下角的 PEPN。', 50, 50, 1),
        image('2019 · 5524R', 3, '四角有十字花纹，机芯号和表壳号写在同一行。', 50, 50, 1)
      ],
      [
        '证书与档案',
        image('原产地证书', 3, '先读文件标题。', 50, 50, 1),
        image('档案摘录', 4, '核对标题及签发日期。', 58, 52, 1.25)
      ]
    ]
  }
  return views[key]?.().map(([label, ...items]) => ({ label, items }))
}
