import {patekViews,patekFront} from './patekViews'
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
  astronomical: [
    '天文显示的四种读法',
    '看月相、时间差与星图分别用什么形状和刻度呈现。',
    '月相|时间等式|苍穹图|双面天文表'
  ]
}

const brands: Record<string, Record<string, string>> = {
  rolex: {
    index: '迪通拿|星期日历型|日志型|潜航者|格林尼治 II|游艇名仕',
    bracelets: '拉丝蚝式带|抛光中节|纪念型五珠带|元首带|Oysterflex|1908 皮带|切利尼皮带|Pearlmaster',
    craftsmanship: '坑纹圈|凸透镜|陨石盘|3255 机芯|铂金迪|彩虹镶嵌|镜面皇冠',
    materials: '蚝式钢|黄金|白金与玫瑰金|铂金|间金|白金钢|双色陶瓷|陶瓷圈包边|RLX 钛金属',
    'reference-guide': '126500LN|228238|126334|126610LN|BLRO|116508|126519LN',
    'warranty-evolution': '绿金卡|白底绿边卡|深绿卡'
  },
  'patek-philippe': {
    index: '机芯印记|鹦鹉螺|手雷|Cubitus|世界时|万年历',
    materials: '精钢|铂金标记|玫瑰金|白金|钢金链带|双色表壳',
    craftsmanship: '表壳修饰|巴黎钉纹|大明火珐琅|掐丝珐琅|机芯修饰',
    clasps: '翻盖安全扣|5740 过渡扣|四锁扣结构|新式链带扣|微调机构|早期手雷扣|新式手雷扣|正装款|5320G 表扣',
    'reference-guide': '6119G|5726A|5726/1A|5270/1R|5268/200R|5711/1300A',
    'warranty-evolution': '早期证书|日内瓦印记时期|现代证书|档案摘录'
  },
  'richard-mille': {
    index: 'RM 030|07 系列|11 系列|35 系列|55 系列|61 系列|65 系列|67 系列|72 系列',
    materials: '碳纤维|彩色碳纤维|石英纤维|金与石英纤维|白色陶瓷|金属陶瓷|蓝宝石',
    craftsmanship: '表壳弧度|表圈拉丝|花键螺丝|机芯桥板|手绘桥板|蝶形摆陀|状态显示|碳纤维镶嵌',
    'reference-guide': 'RM 055|RM 35-03|RM 07-01|RM 67-02',
    'warranty-evolution': '保修证书|礼盒与激活卡|服务手册'
  },
  'audemars-piguet': {
    index: '皇家橡树 Jumbo|飞返计时|离岸潜水表',
    materials: '黑陶瓷|白陶瓷|夜色蓝陶瓷|Jumbo 16202XT',
    craftsmanship: '拉丝与倒角|盘面格纹|黄金霜金|微锤击|机芯细节',
    'reference-guide': '16202ST|16202XT',
    'warranty-evolution': '纸质保修册|电子卡正面|电子卡背面'
  }
}

const topic: Record<string, Guide> = {
  index: ['系列辨认', '比较表壳轮廓、盘面布局与表带连接方式，再进入对应专章。', ''],
  materials: ['材质实例', '先确认材质具体用在表壳、表圈还是链节，再对照型号后缀与印记。', ''],
  craftsmanship: ['工艺细节', '放大观察零件边缘、反光方向和纹理衔接，再结合正文理解加工方式。', ''],
  'reference-guide': ['对照实物读编号', '逐段读出基础型号与后缀，再看照片中可确认的材质、表带和盘面。', ''],
  'warranty-evolution': [
    '保修文件与附件',
    '比较文件形态、版式及信息位置。照片供学习，不能独立作为真伪或保修状态的依据。',
    ''
  ],
  clasps: ['表扣结构', '比较翻盖、按键和锁扣位置，再观察微调机构。', ''],
  bracelets: ['表带结构', '沿横向数链节，比较中节反光，再观察表带如何连接表耳。', '']
}

const groups: Record<string, Guide> = {
  'gmt-master-ii-six-models-matrix': [
    '六款 GMT 看图辨认',
    '先观察圈色，再找表冠与日历，最后比较表链的材质和结构。',
    '百事圈|国米圈|皮蛋圈|左手雪碧圈|间金沙士圈|全金沙士圈'
  ],
  'daytona-steel-116500ln-vs-126500ln': [
    '钢迪的两代外观',
    '按相同盘色配对，比较陶瓷圈金属包边、副盘环宽度及 6 点位标记。',
    '老款白盘|新款白盘|老款黑盘|新款黑盘'
  ],
  'day-date-128238-vs-228238': [
    '星期日历型的两种尺寸',
    '比较表圈与盘面比例、时标造型。照片显示大小不代表实物直径。',
    '36 烟熏绿|40 黑冰糖|36 绿松石|40 绿罗马'
  ],
  'daytona-oysterflex-116515ln-116518ln-vs-126518ln': [
    '胶带迪通拿',
    '按壳色与外圈边缘分组，再看相同材质下的新老盘面。',
    '116515LN|116518LN|126518LN 黄金|126518LN 蓝盘'
  ],
  'daytona-precious-116505-116508-vs-126505-126508-126506': [
    '贵金属迪通拿',
    '先按玫瑰金、铂金和黄金配对，再观察外圈、时标与底盖。',
    '126505|126506 正面|126506 背面|116508|126508|116505'
  ],
  'daytona-rainbow-116595rbow-vs-126599rbow': [
    '彩虹迪的壳色与镶嵌',
    '沿表圈看宝石的色阶，再比较表耳、盘面与链节镶嵌。',
    '玫瑰金黑盘|玫瑰金满钻|白金彩虹迪|镶嵌特写'
  ],
  'fluted-dress-datejust-126334-vs-day-date': [
    '坑纹圈与日期窗',
    '先看 12 点位有无星期窗，再比较链节排列。',
    '薄荷绿日志|星期日历|绿萝日志'
  ],
  'rotating-bezel-submariner-vs-gmt-vs-yacht-master': [
    '旋转外圈的三种读法',
    '读出外圈数字与刻度，再比对第四根指针和浮雕数字。',
    '黑水鬼|绿水鬼|百事圈|游艇名仕'
  ],
  'royal-oak-41-selfwinding-15500-vs-15510': [
    '41 mm 自动款',
    '先并排比较两枚黑盘的 12 点标志、分钟刻度与日期位置。',
    '15500 黑盘|15510 黑盘|15510 蓝盘|15510 玫瑰金'
  ],
  'royal-oak-chrono-26331-vs-26239-vs-26240': [
    '皇家橡树计时款',
    '依次比较小秒盘位置、日期窗和各副盘的比例。',
    '26331OR|26239OR|26240OR|26240CE'
  ],
  'royal-oak-jumbo-15202-vs-16202': [
    'Jumbo 的两代机芯',
    '先看双针与 6 点标志，再结合背面图核对摆陀结构。',
    '15202ST|16202ST|16202XT|7121 机芯'
  ],
  'royal-oak-mid-ladies-15550-15551-77350-77451-67650': [
    '小尺寸皇家橡树',
    '比较有无秒针、表圈镶嵌和盘面比例。实物尺寸请以参数为准。',
    '67650|77350|77451|15551|15550'
  ],
  'royal-oak-openworked-15407-vs-15416': [
    '双摆轮镂空款',
    '对照桥板和表壳质感，区分金属霜金表面与不同颜色的陶瓷。',
    '15407 精钢|15407 霜金|15416 黑陶|15416 蓝陶|15416 白陶'
  ],
  'royal-oak-vs-offshore-15720-26238-26231': [
    '离岸型表壳与盘面',
    '查看第二表冠、计时按键、橡胶部件和副盘布局。',
    '26231 钢款|26231 金款|15720 潜水|26238 玫瑰金|26238 蓝陶瓷|26238 黄金'
  ],
  'nautilus-ladies-7010-7118': [
    '女款鹦鹉螺',
    '观察秒针、时标、表圈和链带，避免仅凭盘色判断。',
    '7010 复合带|7010 链带|7118 素圈|7118 钻圈'
  ],
  'nautilus-5711-5811-5810': [
    '三款鹦鹉螺',
    '先观察秒针和日期窗，再切到背透摆陀对照。',
    '5810 正面|5810 背面|5711 正面|5811 正面|5811 背面'
  ],
  'nautilus-5726-5740': [
    '年历与万年历',
    '从星期和月份的显示方式入手，再确认闰年指示和壳侧厚度。',
    '5726 年历|5740 万年历|5740 侧面'
  ],
  'nautilus-5980-5990': [
    '计时与旅行时间',
    '比较 12 点位、6 点位和壳侧按键，找出第二时区的提示。',
    '5980|5990'
  ],
  'aquanaut-5167-5168': [
    '两种尺寸的手雷',
    '比较表耳与胶带连接、表圈比例与不同配色。',
    '5167 黑灰|5168 卡其|5168 午夜蓝|5167 特别版'
  ],
  'aquanaut-luce-5067-5068-5069': [
    '早期 Aquanaut Luce',
    '从表圈镶嵌、壳色和盘面显示切入，结合机芯规格确认。',
    '5068R|5067A 黑盘|5069G-001|5067A-011|5069G-011'
  ],
  'aquanaut-luce-5267-5268-5269': [
    '新一代 Aquanaut Luce',
    '先找第二时针和昼夜显示，再比较镶钻与素圈。',
    '5267|5268|5269 镶钻|5269 素圈'
  ],
  'cubitus-5821-7128': [
    '方形表壳的尺寸与配色',
    '比较盘面与表圈宽度、表耳和链节衔接。照片没有统一比例尺。',
    '5821 钢款|5821 间金|7128 白金|7128 玫瑰金'
  ],
  '07-rm-07-01-vs-07-04': [
    '07 系列',
    '观察表圈螺丝、中心饰片及壳侧按键。',
    '07-01 镶钻|07-04 白色|07-01 碳纤维|07-04 黑色'
  ],
  '11-rm-011-vs-11-03-vs-11-05': [
    '11 系列',
    '比较壳侧按键、月份窗和额外时区指针。',
    '11-05|011|11-03 钛金属|11-03 迈凯伦'
  ],
  '35-auto-rm-35-02-vs-35-03': [
    '35 系列自动款',
    '先比较正面 ON/OFF 状态显示，再切到两张背透图观察摆陀。',
    '35-02 正面|35-03 正面|35-02 背透|35-03 背透'
  ],
  '35-manual-rm-035-vs-35-01': [
    '35 系列手动款',
    '比较壳体纹理和底盖结构，留意深色表层磨损后露出的底色。',
    '035|35-01|035 底盖|035 磕碰'
  ],
  '67-rm-67-01-vs-67-02': [
    '67 系列',
    '观察日历窗、功能指示与彩色桥板。',
    '67-01|67-02|67-01 细节|67-02 细节'
  ],
  'chrono-rm-11-03-vs-72-01-vs-65-01': [
    '三款计时表',
    '先数表壳按键，再比较各副盘的布局与颜色。',
    '65-01|11-03|72-01'
  ],
  'skeleton-rm-055-vs-35-series': [
    '无侧键镂空大三针辨认',
    '比较表壳是否对称、有无巨型表冠护肩与横跨前桥板，再看背透下的摆陀。',
    '055|61-01|35-01|35-02 正面|35-02 背面'
  ]
}

export function makeLesson(path: string, src: string) {
  const parts = path.replace(/\.md$/, '').split('/')
  const key = parts.at(-1)!
  const [root, brand, category] = parts
  let guide: Guide | undefined
  if (root === 'general') guide = basics[key === 'index' ? parts.at(-2)! : key]
  else if (category === 'comparisons') guide = groups[key]
  else if (parts.length === 3 && brands[brand]?.[key]) {
    guide = [...topic[key]]
    guide[2] = brands[brand][key]
  }
  if (!guide) return
  const [title, note, labels] = guide
  const photos = Array.from(src.matchAll(/^!\[(.+?)\]\((\/images\/[^)]+)\)/gm), (m) => [m[1], m[2]])
  if (key === 'reference-guide' && brand === 'audemars-piguet')
    photos.push([
      '皇家橡树 16202XT 钛金属与块状金属玻璃',
      '/images/brands/audemars-piguet/materials/ap-16202xt-titanium-bmg.jpg'
    ])
  if (key.startsWith('daytona-precious'))
    photos.push([
      '劳力士迪通拿 116505-0016 玫瑰金链带',
      '/images/brands/rolex/daytona-rbow/rolex-daytona-116505-0016-sundust.png'
    ])
  const names = labels.split('|')
  if (names.length !== photos.length) throw new Error(path + ' 的对照图与标签数量不一致')
  const items:Lesson["items"] = photos.map(([caption, file], i) => {
    const [model, ...extra] = caption.split(/[，。；]/)
    return [names[i], model, file, extra.filter(Boolean).join('，'), 50, 50, 1.8]
  })
  const views=brand==='patek-philippe'?patekViews(key,items):undefined
  return { title, note, items, views, front:views?patekFront(key):undefined, folder: '', gmt: key === 'gmt-master-ii-six-models-matrix' }
}
