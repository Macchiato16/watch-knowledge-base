import type { Dial } from '../patek/dials'
import type { StudyCatalog } from '../patek/modelStudy'
import type { Position, Frame } from '../../modelCompare'
import { photos, variants } from './photos'

type Family = 'jumbo' | 'auto' | 'quartz' | 'balance' | 'chrono' | 'diver'
function profile(
  size: number,
  cal: string,
  family: Family,
  other: string,
  focus: number,
  find: string,
  summary: string,
  strap: string,
) {
  return { size, cal, family, other, focus, find, summary, strap }
}
export const profiles: Record<string, ReturnType<typeof profile>> = {
  '15202': profile(
    39,
    '2121',
    'jumbo',
    '16202',
    1,
    '无独立快调档的双针表上，6 点的 AP 标',
    '这枚 1240 链带款为双针小格纹。翻面找 2121 的外缘导轨，调历要靠拨针跨日。',
    '1240 链带接入薄表耳，和后继钢款非常相似。',
  ),
  '16202': profile(
    39,
    '7121',
    'jumbo',
    '15202',
    3,
    '能独立快调日期的 Jumbo 上，3 点的日历窗',
    '6 点 AP、双针与小格纹都保留了下来。翻面找 7121 的双臂摆轮桥，表冠可独立快调日期。',
    '钢款保留 1240 链带，别用首节宽度给两代 Jumbo 断代。',
  ),
  '15500': profile(
    41,
    '4302',
    'auto',
    '15510',
    0,
    '黑盘上方的 AP 贴标',
    '41 毫米钢款。上方有 AP，下方没有 AUTOMATIC，分钟点在光滑的外环上。',
    '图中为 1220 钢带，先看表耳和首节的分界。',
  ),
  '15510': profile(
    41,
    '4302',
    'auto',
    '15500',
    0,
    '41 毫米蓝盘上方单行品牌字',
    '41 毫米。12 点下方只留品牌全名，分钟刻度直接落在格纹上。图示为周年版。',
    '1320 链带逐渐收薄。转到侧面看倒角与首节的连接。',
  ),
  '15407': profile(
    41,
    '3132',
    'balance',
    '15416',
    2,
    '钢壳镂空表的银色表圈',
    '钢色表壳围住镂空机芯，金色摆轮桥位于盘面左下方。双摆轮要沿同一根轴找。',
    '示例为钢链带。金属系列也有贵金属配置。',
  ),
  '15416': profile(
    41,
    '3132',
    'balance',
    '15407',
    2,
    '镂空表的黑陶瓷圈',
    '金色摆轮桥的位置与 15407 一样。看外圈、壳和链带连续的黑色陶瓷表面。',
    '1225 陶瓷链带。转动实表看连接片和边角，不凭反光判断是否有裂纹。',
  ),
  '26331': profile(
    41,
    '2385',
    'chrono',
    '26239',
    1,
    '白盘上较小且没有数字的走时小秒盘',
    '3 点累计分钟，9 点累计小时。6 点小盘更小且无数字。实心底盖内是 2385，停止后才能归零。',
    '图中为 1220 钢带，同代还有贵金属和皮带版本。',
  ),
  '26239': profile(
    41,
    '4401',
    'chrono',
    '26240',
    0,
    '蓝盘金色副盘上方的三层标识',
    'AP、英文全名和 AUTOMATIC 都在，9 点却已改为分钟盘。翻面看 4401 透底。',
    '图中为 1220OR 玫瑰金链带。对照 26240 的 1320 系列。',
  ),
  '26240': profile(
    41,
    '4401',
    'chrono',
    '26239',
    0,
    '横排计时盘上方的单行品牌字',
    '12 点下只有一行全名，9 点累计分钟，6 点小秒有数字。背面可见 4401。',
    '这枚精钢款用 1320 链带，侧面更容易看清递减的厚度。',
  ),
  '15550': profile(
    37,
    '5900',
    'auto',
    '15551',
    2,
    '37 毫米蓝盘无钻圈的拉丝面',
    '37 毫米、三针、无钻圈。和同尺寸 15551 共用 5900，区分时先看两颗螺丝之间。',
    '图示 1356 钢带。它和 15551 都有同规格链带。',
  ),
  '15551': profile(
    37,
    '5900',
    'auto',
    '15550',
    2,
    '浅蓝盘的 37 毫米钻圈',
    '37 毫米、三针、钻圈。和 34 毫米的 77451 外观很近，需要尺寸与机芯佐证。',
    '1356 钢带配 37 毫米表壳。看完整编号确认对应的出厂配置。',
  ),
  '77350': profile(
    34,
    '5800',
    'auto',
    '67650',
    2,
    '黑陶瓷圈上的玫瑰金色螺丝',
    '这枚 34 毫米黑陶瓷款带中央秒针，12 点有 AP。背面能看到 5800 的自动陀。',
    '1266 黑陶瓷链带，留意壳、带的颜色及边缘完整度。',
  ),
  '77451': profile(
    34,
    '5800',
    'auto',
    '77350',
    2,
    '蓝盘 34 毫米表的钻圈',
    '34 毫米自动钻圈。与 15551 一样每段五颗，需核对表径、链带编号与 5800 机芯。',
    '1361 钢带接 34 毫米表壳，和 37 毫米款的 1356 区分。',
  ),
  '67650': profile(
    33,
    '2713',
    'quartz',
    '77350',
    1,
    '黑盘钢壳双针表的中央针轴',
    '33 毫米石英。中心仅时分两针，12 点保留 AP。别把它和双针机械 Jumbo 混淆。',
    '1261 一体式钢带。密底与双针合看，再核对 2713 石英机芯。',
  ),
  '15720': profile(
    42,
    '4308',
    'diver',
    '26238',
    6,
    '控制内圈的左上表冠',
    '42 毫米。10 点表冠控制潜水内圈，右侧表冠调时。没有计时按把和累计盘。',
    '图中为卡其色快拆胶带，表耳下方有释放机构。',
  ),
  '26238': profile(
    42,
    '4404',
    'chrono',
    '26231',
    0,
    '纵排三眼的 12 小时累计盘',
    '12 点计小时，9 点计分钟，6 点走小秒。日期在右侧，4404 支持飞返。',
    '图中 2000OR 为玫瑰金链带，有快拆。不同材质版本要核对具体结构。',
  ),
  '26231': profile(
    37,
    '2385',
    'chrono',
    '26238',
    2,
    '浅蓝盘计时表的钻圈',
    '37 毫米离岸计时。圈上每段四颗钻，3 点读分钟，6 点走小秒。2385 没有飞返。',
    '图示为米白色胶带，另配浅蓝色替换带。看表耳和连接方式，早期钢款与图示金款不同。',
  ),
}
export const models = Object.keys(profiles)
export const offshore = (id: string) => ['15720', '26231', '26238'].includes(id)
export const flyback = (id: string) => ['4401', '4404'].includes(profiles[id].cal)
export const path = (slug = '') => '/brands/audemars-piguet/comparisons/' + slug
export const link = (id: string, lab = false) =>
  '/brands/audemars-piguet/royal-oak' +
  (offshore(id) ? '-offshore' : '') +
  '/' +
  id +
  (lab ? '#ap-lab' : '#ap-dial')
export const labels = ['12 点', '盘面下部', '表圈', '日历位', '壳侧', '表带']
function points(id: string): Dial['points'] {
  const p = profiles[id],
    chrono = p.family === 'chrono',
    vertical = id === '26238',
    old = p.cal === '2385',
    open = p.family === 'balance',
    jumbo = p.family === 'jumbo',
    diver = id === '15720'
  const logo = ['15500', '67650', '77350', '15720', '26231'].includes(id)
  const triple = ['26331', '26239'].includes(id)
  const gem = ['15551', '77451', '26231'].includes(id)
  const short = id === '15202'
  const list: Dial['points'] = [
    vertical
      ? [99, 63, '小时累计', '12 点小盘标有 12、3、6、9，读累计小时。']
      : open
        ? [100, 46, '弧形署名', '在上方内缘找弧形品牌全名，往下可以直接看到轮系。']
        : [
            short ? 96 : 100,
            jumbo ? 73 : triple ? 60 : logo ? 62 : 67,
            triple ? '三层标识' : logo ? 'AP 贴标' : '品牌全名',
            triple
              ? 'AP 在上，品牌英文居中，最下方是 AUTOMATIC。还要继续核对副盘。'
              : jumbo
                ? '英文全名与 AUTOMATIC 在这里，立体 AP 则移到 6 点。'
                : logo
                  ? id === '26231' || diver
                    ? '两枚时标下是 AP 字母，紧挨中央指针。'
                    : '时标下方有独立 AP 贴标，再下一行是品牌全名。'
                  : '长条双时标下方只有 AUDEMARS PIGUET 一行，省去了独立 AP 贴标。',
          ],
    chrono
      ? [
          99,
          113,
          '走时小秒',
          id === '26331'
            ? '小秒盘比左右两眼小一圈，没有数字。即使计时停止它仍在走。'
            : id === '26231'
              ? '下方只有线刻度的小盘读走时秒数，与计时启停无关。'
              : '看 60、20、40 三个数字。下方小盘显示日常走时的秒数。',
        ]
      : open
        ? [77, 105, '摆轮桥', '金色桥跨过摆轴。两枚摆轮共用这根轴，正面无法像两个分立小盘那样数出它们。']
        : jumbo
          ? [
              short ? 96 : 100,
              short ? 105 : 109,
              '下置 AP',
              '6 点上方的金属 AP 是这两枚 39 毫米双针表的共同点。',
            ]
          : id === '67650'
            ? [100, 85, '双针', '只有时、分两针。6 点没有 Jumbo 那样的 AP 贴标。']
            : diver
              ? [100, 104, '防水标识', '特大格纹上印有 300 m 信息。计时刻度另在盘面周围的内圈。']
              : [82, 103, '中央秒针', '从中心斜向左下找细长秒针。它走一圈是一分钟，和两根宽指针分开看。'],
    [
      id === '77350' ? 77 : 64,
      id === '77350' ? 32 : 44,
      gem ? '镶钻表圈' : id === '77350' ? '金色螺丝' : '八角表圈',
      gem
        ? id === '26231'
          ? '相邻螺丝之间四颗，共 32 颗。再看计时按把与胶带。'
          : '相邻螺丝之间五颗，共 40 颗。数量不能单独证明原厂镶嵌。'
        : id === '77350'
          ? '黑陶瓷衬出玫瑰金色六角螺丝，勿把它当钻石。'
          : open
            ? id === '15407'
              ? '银色钢圈上可见纵向拉丝，边沿有连续亮面倒角。'
              : '黑陶瓷圈也有拉丝和亮面倒角。另有白色和蓝色陶瓷款。'
            : diver
              ? '外部八角圈固定不动，要读的分钟刻度在表镜里面。'
              : '两枚六角螺丝之间是无钻拉丝面。沿八个边检查几何轮廓。',
    ],
    open
      ? [135, 86, '镂空轮系', '3 点没有日期窗，透过开口可见轮系和桥板。']
      : chrono && !vertical
        ? [124, 113, '斜置日历', '4 点半附近的小方窗显示日期。附近有三眼计时盘，别把小窗当计时读数。']
        : [
            short ? 134 : vertical || diver ? 133 : 139,
            87,
            '日期窗',
            vertical
              ? '3 点圆窗带放大效果，左右空间因此不对称。'
              : jumbo
                ? short
                  ? '2121 没有独立日历快调档。'
                  : '7121 可独立快调日期。'
                : '3 点窗口显示当月日期。先找表冠，再沿它向内看。',
          ],
    chrono
      ? [
          164,
          49,
          '计时上键',
          flyback(id) ? '右上按把启停，右下按把在运行中可飞返。' : '右上按把启停。要归零，必须先停再按下键。',
        ]
      : [
          170,
          87,
          '表冠',
          diver
            ? '右冠用于调时和上链。调内圈用另一侧的表冠。'
            : open
              ? '上链和调时使用这枚表冠，本款没有日历。'
              : jumbo
                ? short
                  ? '调时档可以拨针跨日，没有独立快调档。'
                  : '可分别选择调历与调时档。'
                : '这枚表冠控制调时和调历。操作档位以具体机芯说明书为准。',
        ],
    [100, 157, offshore(id) && !vertical ? '胶带接口' : '链带首节', p.strap],
  ]
  if (chrono)
    list.push(
      [
        74,
        87,
        old ? '小时盘' : '分钟盘',
        old ? '9 点盘有 12、3、6、9，读累计小时。' : '9 点盘从 0 累计到 30 分钟，再从头计数。',
      ],
      vertical
        ? [169, 124, '飞返下键', '运行时可立即重新计时，停下后按它归零。']
        : [
            124,
            87,
            old ? '分钟盘' : '小时盘',
            old ? '3 点的 30 分钟盘与 9 点小时盘合读。' : '3 点盘读累计小时，分钟移到另一侧。',
          ],
    )
  else if (diver)
    list.push(
      [40, 48, '内圈表冠', '10 点冠控制单向内圈。演示中先对齐零位，再推进时间。'],
      [116, 46, '前 15 分钟', '浅色区段从零位三角延伸至 15 分钟。'],
    )
  else if (!open)
    list.push([
      60,
      84,
      '格纹与分轨',
      jumbo
        ? '小格纹排列细密。相同光线与放大倍率下再比较纹理。'
        : id === '15500'
          ? '方格纹在盘边结束，分钟线印在平滑的环上。'
          : id === '15510'
            ? '方格纹延伸到盘外沿，分钟刻度印在格纹上。'
            : '沿条形时标之间找大格纹的小凸块和凹槽。',
    ])
  return list
}
export const alternateNotes: Record<string, string> = {
  '16202': '烟熏红盘配钛金属和块状金属玻璃，仍是 6 点 AP 双针布局。',
  '15510': '同看黑盘，12 点下只有英文全名，刻度延伸到格纹上。',
  '15416': '换成白陶瓷后，仍要看左下方摆轮桥和 1225 链带。',
  '26240': '玫瑰金蓝盘，蓝色小盘布局与精钢款一致。比较 26239 时先看品牌字。',
  '26238': '蓝陶瓷链带款，仍是纵排小盘与右侧日历。',
}
export const dials: Record<string, Dial> = {}
export const landmark: Record<string, number> = {}
export const previews: Record<string, Frame> = {}
const match: StudyCatalog['match'] = {},
  extra: StudyCatalog['extra'] = {}
export const target = (id: string, i: number): Position => {
  const [x, y] = dials[id].points[i]
  return [x, y]
}
for (const id of models) {
  const { code, src, crop, preview, angles } = photos[id],
    p = profiles[id]
  dials[id] = { code, src, crop, points: points(id) }
  previews[id] = id === '15202' ? dials[id] : { src: preview, crop }
  landmark[id] = p.focus
  match[id] = [p.other, p.summary, p.find]
  extra[id] = angles.map(([label, file, x, y, tip]) => [label, file, 1, [label + '细节', x, y, tip]])
  const variant = variants[id]
  if (variant)
    extra[id].push([
      '另款',
      variant.src,
      1.25,
      ['配置对照', 50, 41, variant.code + ' · ' + alternateNotes[id]],
    ])
}
export function catalog(id: string): StudyCatalog {
  const jumbo = profiles[id].family === 'jumbo'
  return {
    brand: 'AUDEMARS PIGUET',
    anchor: 'ap-dial',
    dials,
    match,
    extra,
    pairLabels: labels,
    ...(jumbo
      ? {
          quizBack: Object.fromEntries(
            ['15202', '16202'].map((k) => [k, photos[k].angles.find((v) => v[0] === '表背')![1]]),
          ),
        }
      : {}),
  }
}
