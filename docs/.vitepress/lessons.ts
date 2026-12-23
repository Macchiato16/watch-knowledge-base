import {patekViews} from './patekViews'
import type {Lesson} from './theme/components/comparisons'
// Each label matches one captioned photograph, in the order used in the source article.
type Guide = [string, string, string]
const basics: Record<string, Guide> = {
  structure: [
    '从外壳看到机芯',
    '对照下方 3D 拆解，先找表冠与表耳，再从背透图辨认自动陀和游丝。',
    '表冠侧|折叠扣|中央自动陀|游丝'
  ],
  ecosystem: [
    '从品牌到二级市场',
    '先区分品牌直营、授权经销与二手流通。看图后，尝试说明每个环节由谁提供服务。',
    '品牌沙龙|授权门店|产品实例|二手流通'
  ],
  'case-finishing': [
    '表壳的三处光影',
    '先看表圈平面和棱线交界，再沿壳侧观察曲面与螺丝。',
    '缎面与倒角|三角坑纹|弧面与螺丝'
  ],
  'dial-crafts': [
    '盘面纹理怎么形成',
    '比较重复的几何纹、彩色区块、天然交叉纹和真正透空的结构。',
    '手工玑镂|掐丝珐琅|陨石纹|镂空'
  ],
  'gem-setting': [
    '宝石如何排列',
    '沿表圈看宝石边缘，再比较不同大小的圆钻如何填满空隙。仅凭照片不能判定原镶。',
    '轨道镶|雪花镶|碳纤维镶钻'
  ],
  'movement-finishing': [
    '机芯表面怎样反光',
    '比较零件边缘、镜面和颗粒面的反射方式，注意拍摄角度对亮度的影响。',
    '手工内角|镜面黑抛|钛合金微喷砂'
  ],
  steel: ['精钢的三种表面', '从表圈移到链节，看拉丝方向和抛光亮边如何衔接。', '鹦鹉螺|皇家橡树|潜航者'],
  ceramic: [
    '陶瓷用在什么位置',
    '区分整枚表壳和局部外圈，再比较刻度与数字的用途。',
    '白色表壳|双色时区圈|黑色测速圈'
  ],
  'yellow-gold': [
    '黄金与盘面配色',
    '把视线放在表耳、表圈和链节上，比较不同盘色衬托下的黄金外观。',
    '星期日历型|Calatrava|绿金迪'
  ],
  'rose-gold': [
    '玫瑰金与不同表带',
    '看金属从表壳延伸到链节，比较皮带、链带和复合表带的视觉效果。',
    '世界时|鹦鹉螺|手雷|RM 67-01'
  ],
  'white-gold': [
    '白金表壳辨析',
    '留意冷暖光线和表带对观感的影响，核对材质时还要查型号与印记。',
    '鹦鹉螺|两种金色|年历'
  ],
  platinum: [
    '不同品牌的铂金表',
    '分别观察表圈、盘色和壳体。盘色只提供线索，不能单凭颜色确认材质。',
    '冰蓝迪|双秒追针|万年历计时'
  ],
  'power-reserve': ['找出动储显示', '沿着刻度找指针起点和终点，再辨认满链方向。', '鹦鹉螺 5712|RM 030'],
  'dual-time': [
    '第二时区怎么读',
    '先找额外时针，再看外圈刻度或昼夜窗口如何配合读时。',
    '24 小时外圈|双时针与昼夜窗'
  ],
  chronograph: ['比较计时副盘', '数一数副盘，再分清走时小秒与计时累计显示。', '三眼布局|双眼布局|同轴单眼'],
  'flyback-chronograph': [
    '从按钮到机芯',
    '比较壳侧按钮与盘面布局，飞返能力还需要核对机芯和操作说明。',
    'RM 11-03|RM 72-01|Aquanaut|计时机芯'
  ],
  'annual-calendar': [
    '月份和星期在哪里',
    '依次找出星期、日期、月份，比较视窗与指针的读法。',
    '弧形视窗|鹦鹉螺年历|指针式年历'
  ],
  'perpetual-calendar': [
    '万年历的显示方式',
    '找出月份、闰年和月相指示，再看这些信息怎样分布在表盘上。',
    '鹦鹉螺|双窗布局|并排视窗|机芯背面'
  ],
  'minute-repeater': [
    '三问的正面与背面',
    '先找表壳侧面的滑杆，再看音锤和音簧在哪一面可见。',
    '5178G 正面|5178G 背面|5303R 正面|5303R 背面'
  ],
  'split-seconds': [
    '追针机构在哪里',
    '比较中央指针、按钮和机芯。两根秒针重合时，正面未必能看出区别。',
    '5370P|追针机芯|RM 65-01|5204P'
  ],
  tourbillon: [
    '从笼架到整表',
    '以第一张笼架为参照，对照开放式与封闭式盘面。旋转过程可结合文中动画学习。',
    '笼架特写|封闭盘面|开放式盘面|RM 74-01|佩戴视角'
  ],
  moonphase: [
    '三种月相与月龄盘面',
    '先分辨遮罩拱窗、全露圆盘和指针小盘，再观察满月与月龄天数分别怎么读。',
    '拱窗月相 5712|圆盘陨石月相 50535|指针式月龄 5002P'
  ],
  'equation-of-time': [
    '时间等式的两种读法',
    '比较右上方 ±15 分钟扇形刻度与中央金色太阳尖端双分针，看哪一种能直接读出真太阳时。',
    '扇形刻度 3470/3477|行进式双分针 5887'
  ],
  'celestial-chart': [
    '正面苍穹与双面表王',
    '依次找 S/E/N/W 方位、椭圆地平线框、银河与月相孔，再对照 5002P 背面 1–24 小时恒星时刻度。',
    '正面苍穹星图 6102R|双面表王 5002P'
  ],
  'sunrise-sunset': [
    '日出日落的两种盘面',
    '先在 Krayon 外缘 24 小时环找左右移动花瓣标记，再对照 Solaria 左上日出、顶右昼长与右下日落独立外弧刻度。',
    '24 小时外环 Krayon|独立外弧刻度 Solaria'
  ]
}

const brands: Record<string, Record<string, string>> = {
  'patek-philippe': {
    series: '鹦鹉螺|手雷|Cubitus',
    craftsmanship: '表壳修饰|巴黎钉纹|大明火珐琅|掐丝珐琅|机芯修饰',
    clasps: '翻盖安全扣|5740 双按扣|四锁扣结构|新式链带扣|微调机构|早期手雷扣|新式手雷扣|正装款|5320G 表扣',
    'reference-guide': '5726A|5726/1A|5270/1R|5268/200R|5711/1300A',
    'warranty-evolution': '早期证书|5015 证书|5712G 证书|5524R 证书|档案摘录'
  }
}

const topic: Record<string, Guide> = {
  series: ['系列辨认', '比较表壳轮廓、盘面布局与表带连接方式，再进入对应专章。', ''],
  craftsmanship: ['工艺细节', '放大观察零件边缘、反光方向和纹理衔接，再结合正文理解加工方式。', ''],
  'reference-guide': ['对照实物读编号', '逐段读出基础型号与后缀，再看照片中可确认的材质、表带和盘面。', ''],
  'warranty-evolution': [
    '保修文件与附件',
    '比较文件形态、版式及信息位置。照片供学习，不能独立作为真伪或保修状态的依据。',
    ''
  ],
  clasps: ['表扣结构', '比较翻盖、按键和锁扣位置，再观察微调机构。', '']
}

export function makeLesson(path: string, src: string) {
  const parts = path.replace(/\.md$/, '').split('/')
  const key = parts.at(-1)!
  const [root, brand] = parts
  let guide: Guide | undefined
  if (root === 'general') guide = basics[key === 'index' ? parts.at(-2)! : key]
  else if ((parts.length === 3 || path === 'brands/patek-philippe/comparisons/series.md') && brands[brand]?.[key]) {
    guide = [...topic[key]]
    guide[2] = brands[brand][key]
    if (brand === 'patek-philippe' && key === 'reference-guide')
      guide[1] = '先看带头、表圈和盘面，再用完整型号核对配置。'
    if (brand === 'patek-philippe' && key === 'clasps') {
      guide[0] = '表带与表扣实物对照'
      guide[1] = '先看表带接入表壳的位置，再翻到背面找翻盖、按键与微调机构。'
    }
    if (brand === 'patek-philippe' && key === 'warranty-evolution')
      guide[1] = '先读文件标题，再对照边框、分栏与编号位置。'
  }
  if (!guide) return
  const [title, note, labels] = guide
  const photos = Array.from(src.matchAll(/^!\[(.+?)\]\((\/images\/[^)]+)\)/gm), (m) => [m[1], m[2]])
  const names = labels.split('|')
  if (names.length !== photos.length) throw new Error(path + ' 的对照图与标签数量不一致')
  const items:Lesson["items"] = photos.map(([caption, file], i) => {
    const [model, ...extra] = caption.split(/[，。；]/)
    return [names[i], model, file, extra.filter(Boolean).join('，'), 50, 50, 1.8]
  })
  const views=brand==='patek-philippe'?patekViews(key,items):undefined
  return { title, note, items, views, folder: '' }
}
