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

export function patekFront(key: string) {
  const cues: Record<string, string> = {
    '5711': '中央有秒针，3 点日期窗没有金属框。',
    '5811': '中央有秒针，3 点日期窗带金属框。',
    '5810': '仅有时针和分针，3 点没有日期窗。',
    '5980': '3 点开窗读日期，6 点看计时盘。',
    '5990': '12 点指针读日期，6 点看计时盘。',
    '5726': '星期和月份在上方两个并排的窗口里。',
    '5740': '左盘读星期，右盘读月份和闰年。',
    '7010': '3 点日期窗，紫色波浪纹盘配钻圈。',
    '7118': '6 点日期窗，蓝色波浪纹盘配素圈。',
    '5167': '黑色格纹盘配黑色胶带，表径 40.8 mm。',
    '5168': '卡其绿格纹盘配同色胶带，表径 42.2 mm。',
    '5067': '黑盘配钢壳，表耳没有镶钻。',
    '5068': '白盘配玫瑰金壳，表耳没有镶钻。',
    '5069': '黑盘配白金壳，钻石延伸到表耳。',
    '5267': '日期窗占据数字 3 的位置。',
    '5268': '日期窗内侧保留数字 3。',
    '5269': '保留数字 3，没有日期窗，6 点有昼夜窗。',
    '5821': '橄榄绿横纹盘，标称对角线 45 mm。',
    '7128': '蓝灰色横纹盘，标称对角线 40 mm。'
  }
  const ids = key.split('-').filter((id) => cues[id])
  if (ids.length < 2) return
  return ids.map((id) => front(id, cues[id]))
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
  const views: Record<string, () => View[]> = {
    index: () => [
      [
        '三种运动表',
        front('5711', '横纹与两侧护耳。', 50, 50, 1),
        image('手雷', '5167_1.png', '圆角八边形轮廓与格纹盘。', 50, 50, 1.8),
        image('Cubitus', '5821_5.png', '方形表壳，四角收圆。', 50, 50, 1.8)
      ],
      [
        '辨认复杂功能',
        image('世界时', 4, '外圈排列城市名。', 50, 25, 1.6),
        image('并排万年历', 5, '看星期、日期与月份视窗。', 48, 44, 1.25)
      ]
    ],
    clasps: () => [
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
        image('5811/1G · 白金', 3, '颜色受环境光影响。', 50, 40, 1.6),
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
        image('5712/1R', '5712_0.jpg', '偏心珍珠陀。', 50, 50, 1),
        image('5811', 'nautilus-core/patek-5811-1g-001-caseback.jpg', '中央自动陀。', 50, 50, 1.25)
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
        image('早期版式', 1, '看标题和中段的资料排布。', 50, 50, 1),
        image('现代版式', 2, '比较边框与分栏。', 50, 50, 1)
      ],
      [
        '证书与档案',
        image('原产地证书', 2, '先读文件标题。', 50, 50, 1),
        image('档案摘录', 3, '核对标题及签发日期。', 58, 52, 1.25)
      ]
    ],
    'nautilus-5980-5990': () => [
      [
        '左侧按键',
        image('5980/60G', '5980_9.png', '左侧是一整块护耳。', 50, 50, 3),
        image('5990/1A', '5990_8.png', '护耳分成两枚快调键。', 50, 50, 3)
      ],
      [
        '日期与副盘',
        front('5980', '3 点日期窗，6 点同轴计时盘。', 50, 50, 1.22),
        front('5990', '12 点指针日历，盘面另有昼夜窗。', 50, 50, 1.22)
      ],
      [
        '盘面特写',
        front('5980', '留意同轴的刻度圈。', 50, 65, 2.3),
        front('5990', '找出 LOCAL 和 HOME。', 50, 55, 1.85)
      ],
      [
        '左耳细节',
        front('5980', '顺着左侧护耳找完整轮廓。', 16, 50, 3),
        front('5990', '中间的分缝将上下两键隔开。', 16, 50, 3)
      ]
    ],
    'nautilus-5726-5740': () => [
      [
        '星期与月份',
        front('5726', '上方两个并排视窗。', 50, 40, 1.55),
        front('5740', '左右副盘指示星期和月份。', 50, 50, 1.55)
      ],
      [
        '月相与闰年',
        front('5726', '月相与 24 小时指示同盘。', 50, 65, 2.6),
        front('5740', '看 3 点月份盘内的闰年指示。', 65, 50, 2.6)
      ],
      [
        '表壳侧面',
        image('5726', '5726_6.png', '看表冠两边的壳体。', 50, 50, 3),
        image('5740', '5740_2.png', '观察窄侧壁，厚度请查参数。', 50, 50, 3)
      ]
    ],
    'nautilus-5711-5811-5810': () => [
      [
        '指针与日历',
        front('5711', '大三针，3 点日期。', 60, 50, 1.85),
        front('5811', '观察日期窗的金属外框。', 60, 50, 1.85),
        front('5810', '双针，盘面没有日历窗。', 60, 50, 1.85)
      ],
      [
        '背透摆陀',
        image('5711', '5711-back.jpg', '看中央转轴和金色摆陀。', 42, 49, 1.65),
        image('5811', 4, '中央摆陀。'),
        image('5810', 1, '偏心珍珠陀。')
      ],
      [
        '表扣结构',
        image(
          '早期翻盖示例',
          'clasps/pp-nautilus-old-fliplock-clasp-5712a.jpg',
          '以 5712A 示范翻盖结构。',
          50,
          78,
          3
        ),
        image(
          '5811',
          'clasps/pp-nautilus-new-clasp-closed-5811g.jpg',
          '新式表扣，观察两侧结构。',
          50,
          50,
          1.3
        )
      ]
    ],
    'nautilus-ladies-7010-7118': () => [
      [
        '日历与秒针',
        image('7010', '7010_4.png', '3 点日期窗。', 58, 49, 3),
        image('7118', '7118_1.png', '6 点日期窗。', 50, 61, 3)
      ],
      [
        '表底',
        image('7010', '7010_5.png', '封闭底盖。', 50, 50, 2.2),
        image('7118', '7118_2.png', '背透可见自动陀。', 50, 50, 2.2)
      ],
      [
        '钻圈与盘纹',
        front('7010', '观察钻圈与波浪纹。', 50, 50, 1.4),
        [
          '7118/1200A-001',
          '',
          '/images/brands/patek-philippe/study/7118-1200a-001-front.png',
          '同为钻圈，继续核对日期位置。',
          50,
          50,
          1.4,
          [50, 54, 1.8]
        ]
      ]
    ],
    'aquanaut-5167-5168': () => [
      [
        '表耳与胶带',
        image('5167A', '5167_1.png', '看黑色胶带与表耳的衔接。', 50, 23, 3),
        image('5168G', '5168_6.png', '对照卡其绿胶带连接处。', 50, 23, 3)
      ],
      [
        '表圈比例',
        image('5167A', '5167_1.png', '40.8 mm。', 50, 50, 1.6),
        image('5168G', '5168_6.png', '42.2 mm。照片比例仅供参考。', 50, 50, 1.6)
      ],
      [
        '表扣',
        image(
          '5167A 新扣',
          'clasps/pp-aquanaut-new-4catch-clasp-5167a.jpg',
          '闭合状态，观察侧键。',
          50,
          50,
          1.4
        ),
        image('5168G', '5168_5.jpg', '展开状态，观察折叠臂。', 50, 50, 1.15)
      ]
    ],
    'aquanaut-luce-5067-5068-5069': () => [
      [
        '表耳与壳色',
        front('5067', '钢壳，表耳光洁。', 50, 22, 1.8),
        front('5068', '暖色玫瑰金表壳。', 50, 22, 1.8),
        front('5069', '钻石延伸到表耳。', 50, 22, 1.8)
      ],
      [
        '白盘镶嵌',
        image('5067A', 3, '观察钻圈外侧的金属表耳。', 41, 30, 2.7),
        image('5069G', 4, '观察表耳上的铺镶。', 41, 27, 3.3)
      ]
    ],
    'aquanaut-luce-5267-5268-5269': () => [
      [
        '数字 3',
        image('5267', '5267_4.png', '日期窗占据 3 点位置。', 66, 50, 5),
        image('5268', '5268_5.png', '日期窗内侧仍有数字 3。', 65, 50, 5),
        image('5269', '5269_5.png', '保留数字 3，没有日期窗。', 65, 50, 5)
      ],
      [
        '6 点位',
        front('5268', '观察下方时标。', 50, 74, 2.7),
        front('5269', 'HOME 字样与昼夜窗。', 50, 74, 2.7)
      ],
      [
        '底盖',
        image('5267', '5267_5.png', '密底。'),
        image('5268', '5268_6.png', '背透自动机芯。'),
        image('5269', '5269_6.png', '密底。')
      ]
    ],
    'cubitus-5821-7128': () => [
      [
        '尺寸比例',
        image('5821 · 45 mm', '5821_5.png', '以标称对角线绘制比例尺。', 50, 50, 1.65),
        image('7128 · 40 mm', '7128_4.png', '照片各自取景，请以比例尺比较。', 50, 50, 1.65)
      ],
      [
        '链带材质',
        image('5821/1AR', '5821-1ar-001-front.png', '观察双色中节。', 50, 25, 3),
        image('7128/1G', '7128_4.png', '白金链带通体银白色。', 50, 25, 3)
      ],
      [
        '盘面配色',
        image('5821/1A', '5821_5.png', '橄榄绿横纹。', 51, 45, 1.8),
        image('7128/1R', '7128-1r-001-front.png', '暖棕色横纹。', 50, 45, 1.8)
      ]
    ]
  }
  return views[key]?.().map(([label, ...items]) => ({ label, items }))
}
