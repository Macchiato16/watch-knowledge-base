import { dials } from './dials'
import { structureLabel } from './structure'

const descriptions: Record<string, string> = {
  '5067': '35.6 mm 精钢圆钻石英手雷',
  '5068': '35.6 mm 玫瑰金自动机械女款手雷',
  '5069': '白金自动机械女款手雷，钻石一路铺到表耳',
  '5164': '白金两地时手雷，左侧双键，6 点指针日期',
  '5167': '40.8 mm 黑色格纹盘大三针手雷',
  '5168': '42.2 mm 卡其绿盘 Jumbo 手雷',
  '5261': '玫瑰金年历手雷，12 点月相，6 点日期',
  '5267': '38.8 mm 精钢石英手雷，圆钻表圈',
  '5269': '玫瑰金石英两地时手雷，表冠调时',
  '5712': '玫瑰金月相动储鹦鹉螺，左下方指针日历',
  '5740': '白金超薄万年历鹦鹉螺，右盘显示闰年周期',
  '5810': '白金周年双针鹦鹉螺，没有日历窗',
  '5811': '41 mm 白金蓝盘大三针鹦鹉螺',
  '5821': '45 mm 橄榄绿盘 Cubitus 大三针',
  '5822': '铂金 Cubitus，瞬跳大日历、星期与月相',
  '5968': '卡其绿盘白金手雷，6 点飞返计时盘',
  '5980': '蓝灰盘白金飞返计时鹦鹉螺，6 点同轴双针',
  '5990': '蓝黑渐变盘钢链鹦鹉螺，两地时与飞返计时',
  '7010': '32 mm 玫瑰金石英鹦鹉螺，紫色波浪盘配原厂圆钻圈',
  '7118': '35.2 mm 蓝盘精钢自动机械女款鹦鹉螺',
  '7128': '40 mm 白金中号 Cubitus 大三针',
}
const metals: Record<string, string> = { A: '精钢', G: '18K 白金', R: '18K 玫瑰金', P: '950 铂金' }
const construction: Record<string, string> = {
  '/1': '金属链带',
  '/200': '复合胶带',
  '/60': '这款随表配两条蓝灰色表带，分别是丹宁纹小牛皮带和织物纹复合带',
  '': '这款配复合材料表带',
}

export const modelExamples = Object.entries(descriptions).map(([id, subtitle]) => {
  const { code, src, points } = dials[id]
  const [, base, slash = '', metal, suffix] = /^(\d+)(\/\d+)?([A-Z]+)(-\d+)$/.exec(code)!
  const structure = structureLabel(base, slash, construction[slash])
  const series = ['5821', '5822', '7128'].includes(id)
    ? 'Cubitus 方形运动系列'
    : id.startsWith('50') || id.startsWith('51') || id.startsWith('52') || id === '5968'
      ? 'Aquanaut 手雷'
      : 'Nautilus 鹦鹉螺'
  return {
    id,
    ref: code,
    photo: src,
    series,
    subtitle,
    tag: metals[metal],
    segments: [
      { kind: 'base', code: base, label: '① 基础型号', meaning: subtitle },
      {
        kind: 'slash',
        code: slash || '(无斜杠)',
        label: '② 结构码',
        meaning: structure,
        isEmptySlash: !slash,
      },
      {
        kind: 'material',
        code: metal,
        label: '③ 表壳材质',
        meaning: metal + ' 对应' + metals[metal] + '表壳。',
      },
      {
        kind: 'suffix',
        code: suffix,
        label: '④ 配置尾码',
        meaning: code + ' 对应图中这款' + subtitle + '。',
      },
    ] as const,
    decodable: [base + ' 属于 ' + series, structure, metal + ' 对应' + metals[metal]],
    requiresLookup: points.slice(0, 2).map(([, , label, tip]) => label + ' · ' + tip),
  }
})
