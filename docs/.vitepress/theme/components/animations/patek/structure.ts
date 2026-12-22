// 同一个结构码在不同表款上可能对应不同宝石，按基础型号和结构码一起查。
const settings: Record<string, string> = {
  '7118/1': '金属链带，素圈',
  '7118/1200': '金属链带，表圈镶 56 颗圆钻',
  '7118/1300': '金属链带，表圈镶渐变色长方形锰铝榴石',
  '7118/1450': '表壳、盘面及链带铺镶钻石',
  '7118/1451': '钻石铺镶，表圈和链带中节镶蓝宝石',
  '7118/1452': '钻石铺镶，表圈和链带中节镶红宝石',
  '7118/1453': '钻石铺镶，表圈和链带中节镶祖母绿',
  '5711/1300': '金属链带，表圈镶 32 颗长方钻',
  '5811/1460': '表圈镶长方钻，盘面与链带也镶钻',
  '5268/200': '复合胶带，表圈镶 48 颗圆钻',
  '5268/461': '渐变蓝宝石圈，盘面镶蓝宝石和钻石',
  '7010/1': '金属链带，原配圆钻圈',
}

export function structureLabel(base: string, slash: string, strap: string) {
  if (slash === '/60') return '丹宁纹小牛皮带与织物纹复合带'
  return settings[base + slash] ?? (slash === '/200' ? '圆钻圈，' + strap : strap)
}

// 对比 7118 的 /1 和 /1200 时，两侧都要对准表圈。
export function settingFocus(code: string) {
  if (/^(7118\/145|5811\/1460|5268\/461)/.test(code)) return [50, 54, 2.15]
  if (code.startsWith('7118/')) return [50, 39, 3.6]
  if (code.startsWith('7010/1')) return [50, 41, 3.6]
  if (code.startsWith('5711/1300')) return [50, 37, 3.7]
}
