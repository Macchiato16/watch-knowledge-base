import type { Frame, Position } from '../../modelCompare'

export interface Plate extends Frame {
  type: string
  name: string
  description: string
  model?: string
  link?: string
  // Positions are measured in the 200 × 174 frame after applying crop.
  spots: [name: string, point: Position, text: string, zoom?: number][]
}

export const marks: Plate[] = [
  {
    type: '5740 白金',
    name: '5740/1G · Au750',
    src: '/images/brands/patek-philippe/nautilus-comp/patek-5740-1g-001-back.png',
    crop: [50, 53, 1.62],
    description: '表背朝上，先找左上方的成色印记、右上方的圣伯纳犬头，再找右下方的厂标。',
    spots: [
      ['成色', [61, 38], '左上方刻有 Au750，表示含金量 75%。再对照型号里的 G，就能读出 18K 白金。', 4],
      ['犬头', [138, 38], '右上方表耳处刻有瑞士现代贵金属官方印记——圣伯纳犬头（1995 年起统一启用）。', 4],
      ['厂标', [139, 134], '看右下角的小椭圆，里面是百达翡丽的 PPCo 厂标。', 4],
      ['珍珠陀', [130, 75], '这枚 240 Q 机芯用金色珍珠陀，表壳和链带却是银白色。'],
    ],
  },
  {
    type: '5822 铂金',
    name: '5822P · Pt950',
    src: '/images/brands/patek-philippe/cubitus/patek-5822p-001-caseback.jpg',
    crop: [50, 50, 1.39],
    description: '把方壳 Cubitus 翻过来，成色刻字换到了右下方。沿着下方表带的接合处往右找。',
    spots: [
      ['成色', [120, 149], '放大看 Pt 和后面的 950。Pt 对应铂，950 表示含铂量 95%。', 3.1],
      ['厂标', [80, 25], '在左上方的拉丝面上找椭圆形厂标，再与 5740 的右下角对照。', 3.1],
      ['珍珠陀', [82, 95], '看十字徽标周围一道道横向纹路，和正面表盘的横纹呼应。'],
    ],
  },
  {
    type: '四耳 Pt950',
    name: 'CHR 29-535 PS · 四表耳全套印记',
    src: '/images/brands/patek-philippe/craftsmanship/patek-chr-29-535-ps-movement-macro.jpg',
    crop: [50, 50, 1],
    description: '百达翡丽现代贵金属表背的四个表耳背面分别刻有纯度、天平、圣伯纳犬头与 PPCo 厂标。',
    spots: [
      ['纯度', [48, 30], '表耳内侧清晰刻有 Pt950（18K 金款则为 Au750），须与型号字母和称重交叉印证。', 2.6],
      ['圣伯纳犬头', [152, 30], '1995 年起瑞士贵金属统一打圣伯纳犬头，老款历史表则可能见到赫尔维蒂亚女神头像。', 2.6],
    ],
  },
]

export const crafts: Plate[] = [
  {
    type: '壳链打磨',
    name: '5811/1G · 八角表圈',
    src: '/images/brands/patek-philippe/craftsmanship/patek-nautilus-5811-bezel-bevel-macro.jpg',
    crop: [50, 50, 1.26],
    description: '顺着八角表圈往下看，亮边、侧壁和护肩的反光各不相同。',
    spots: [
      ['倒角', [73, 96], '在表圈平面与侧壁交界处找一线亮边，留意转角处的折线。', 3.1],
      ['表冠', [134, 115], '十字徽标在表冠正端，沿外缘看表冠的齿纹。'],
      ['连接处', [28, 123], '顺着护肩的拉丝面向左，在表壳和第一节链带的交界处找连接销。'],
    ],
  },
  {
    type: '巴黎钉纹',
    name: '6119G · 两排小金字塔',
    src: '/images/brands/patek-philippe/study/6119_1.jpg',
    crop: [50, 50, 1.12],
    description: '把视线从盘面移到表耳，经过两排细密的巴黎钉纹。',
    spots: [
      ['钉纹', [83, 90], '看每一颗小金字塔的四个斜面，明暗变化沿着表圈依次排开。'],
      ['外沿', [114, 52], '钉纹外面有一圈细窄的光面。换角度时，连续的亮边和一颗颗亮点很容易区分。'],
      ['表耳', [166, 107], '看表耳内外两道弧线如何向下收拢。', 2],
    ],
  },
  {
    type: '掐丝珐琅',
    name: '5231J · 掐丝珐琅地图盘',
    src: '/images/brands/patek-philippe/craftsmanship/patek-5231j-cloisonne-enamel-dial.jpg',
    crop: [49, 50, 1.5],
    description: '顺着海岸线找一圈细金丝。金丝围成不同的小格，分别填入各色珐琅。',
    spots: [
      ['海岸线', [87, 106], '沿着南美洲的轮廓往下看，金丝把陆地和海洋的釉色隔开。', 3],
      ['釉色', [119, 121], '从岸边往外看，浅绿、青蓝和深蓝层层过渡。'],
      ['昼夜环', [154, 66], '地图外侧是 24 小时昼夜环，再往外一圈才是城市名称。'],
    ],
  },
  {
    type: '机芯精修',
    name: '夹板上的日内瓦波纹与 PP 印记',
    src: '/images/brands/patek-philippe/overview/patek-philippe-seal.jpg',
    crop: [50, 50, 1],
    description: '沿着夹板上的斜向条纹移动视线，找到沉孔宝石和盾形印记。',
    spots: [
      ['波纹', [86, 77], '平行的宽条带一明一暗，和表圈上密集的细拉丝相比，波纹的间距宽得多。'],
      ['宝石', [111, 88], '红宝石轴承嵌在夹板沉孔里，沿外圈看一圈窄亮边。'],
      ['印记', [103, 120], '盾形轮廓里的两个 P 交叠在一起。'],
    ],
  },
]

export const accessories: Plate[] = [
  {
    type: '表盒',
    name: '5726A · 表盒与表枕',
    src: '/images/brands/patek-philippe/warranty/5726a-box.jpg',
    crop: [50, 50, 1],
    description: '这套年历鹦鹉螺的表盒打开后，内盒、表枕和外盒分开清点。',
    spots: [
      ['内盒', [56, 70], '翻盖内侧有卡拉卓华十字和品牌名称。留意盒盖的铰链和前面的搭扣。', 1.7],
      ['表枕', [76, 108], '取出中央软枕，再检查四周有没有遗漏的附件。', 2],
      ['外盒', [149, 67], '棕色外盒上有大幅十字纹样。', 1.9],
    ],
  },
  {
    type: '随表资料',
    name: '5726A · 证书夹与随表资料',
    src: '/images/brands/patek-philippe/warranty/5726a-papers.jpg',
    crop: [50, 50, 1],
    description: '把同一套表的随表资料摊开，先找出生纸，再找这只年历的使用说明书。',
    spots: [
      ['出生纸', [142, 78], '右边浅色纸张展开后，可以看到 Certificate of Origin 抬头。', 2],
      ['说明书', [76, 91], '中间是印有机芯图案的使用说明书。年历的调校步骤在这里查。', 2],
      ['证书夹', [148, 40], '纸张后方是棕色证书夹。清点时把夹内的资料逐份取出。', 2],
    ],
  },
  {
    type: '调校笔',
    name: '年历调校笔（Setting Pin）',
    src: '/images/brands/patek-philippe/warranty/setting-pin.jpg',
    crop: [50, 50, 1],
    description: '看细长的金属笔尖、深色笔身和另一端的小圆环。',
    spots: [
      ['笔尖', [17, 106], '细小的尖端对准表壳侧面的内凹式调校按钮。', 2.6],
      ['笔身', [100, 88], '手持深色笔身，靠近尖端的位置有一圈金属装饰。', 2.1],
      ['尾环', [173, 64], '从尾部的金属小圆环认出这支调校笔。', 2.5],
    ],
  },
]

export const clasps: Plate[] = [
  {
    type: '翻盖老扣',
    name: '早期鹦鹉螺 · 外翻盖',
    src: '/images/brands/patek-philippe/clasps/pp-nautilus-old-fliplock-clasp-5712a.jpg',
    crop: [50, 50, 1],
    description: '先找扣盖上的十字，再看安全翻盖盖住哪一段链节。',
    spots: [['翻盖', [100, 137], '外翻的安全盖横跨中节，打开翻盖后才能展开扣臂。', 2.6]],
  },
  {
    type: '双按扣',
    name: '5740/1G · 折叠扣扣座',
    src: '/images/brands/patek-philippe/study/5740-clasp.jpg',
    crop: [50, 50, 1],
    description: '两个释放按钮分列扣座两边，折叠臂收拢后从两侧锁合。',
    spots: [
      ['释放按钮', [93, 60], '扣座两边各有一枚长条形按键，捏合时释放折叠扣。'],
      ['折叠臂', [53, 99], '沿着镂空的折叠臂找到转轴，看金属臂从哪里折起。'],
      ['厂名', [102, 85], '扣座中间刻有品牌名称。'],
    ],
  },
  {
    type: '微调新扣',
    name: '5811/1G · 双侧微调',
    src: '/images/brands/patek-philippe/clasps/pp-nautilus-lockable-extension-4mm-5811g.jpg',
    crop: [50, 50, 1],
    description: '从中间的卡拉卓华十字出发，分别往左右看，两端各有一段可调行程。',
    spots: [
      ['左端', [51, 80], '看扣盖左端与第一节链节之间的延伸段。', 2.1],
      ['扣盖', [90, 93], '合上表扣，左右两半拼成完整的卡拉卓华十字。'],
      ['右端', [123, 108], '右端也可以单独放出 2 mm。', 2.1],
    ],
  },
]

export const functions: Plate[] = [
  {
    type: '世界时',
    name: '5231J · 城市环与昼夜环',
    src: '/images/brands/patek-philippe/craftsmanship/patek-5231j-cloisonne-enamel-dial.jpg',
    crop: [49, 50, 1.16],
    description: '12 点位三角标对准 LONDON，伦敦时间从中央时分针读取。',
    spots: [
      ['城市环', [99, 29], '顶端 LONDON 右侧依次是 PARIS、CAIRO，顺时针每一格相差一小时。', 2.2],
      ['24 小时环', [56, 86], '对照城市往里读小时，白色和深蓝色把昼夜分开。'],
      ['快调键', [19, 48], '看左上方的按钮，按一下，两圈圆盘同时逆时针移一格。', 2.2],
    ],
  },
  {
    type: '三问',
    name: '5178G · 报时滑杆',
    src: '/images/general/functions/minute-repeater/patek-5178g-slide.jpg',
    crop: [50, 50, 1.16],
    description: '看表冠对面，左侧壳身贴着一根细长的报时滑杆。',
    spots: [
      ['报时滑杆', [17, 94], '沿表壳左侧找凸起的滑杆，启动报时从这里开始。', 2.2],
      ['表冠', [166, 74], '表冠在右侧，用于上链、调时。'],
      ['小秒盘', [97, 113], '6 点位小秒盘显示走时秒数。报时读的是时、刻、分。'],
    ],
  },
]
