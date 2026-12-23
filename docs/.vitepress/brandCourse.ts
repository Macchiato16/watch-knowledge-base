import { basics, exam, trade } from './patekCourse'
export const subjects = [
  'index',
  'reference-guide',
  'materials',
  'craftsmanship',
  'movements',
  'functions',
  'clasps',
  'warranty-evolution',
]
export const shortNames = [
  '历史与系列',
  '型号与编码',
  '材质',
  '工艺与设计',
  '机芯与演变',
  '特色功能',
  '表带与表扣',
  '证书与附件',
]
export const goals = [
  '了解品牌来历 · 认识系列定位 · 了解代表作',
  '拆读完整编号 · 按实物反查 · 找出差异字符',
  '辨认材质特征 · 对照表壳与链带 · 看图核对配置',
  '看加工顺序 · 对照微距 · 判断棱线和纹理',
  '认机芯编号 · 看上链结构 · 对照换代特征',
  '读盘面显示 · 找操作位置 · 观察指针变化',
  '认表带结构 · 试开合与调节 · 查连接处',
  '分文件年代 · 找编号和日期 · 核对表证',
]
export function course(brand: string) {
  const root = '/brands/' + brand + '/'
  if (brand === 'patek-philippe') return { root, basics, exam, trade }
  const chapter = (key: string, text: string) => ({ text, link: root + (key === 'index' ? '' : key) })
  return {
    root,
    basics: subjects.map((s, i) => chapter(s === 'clasps' && brand === 'rolex' ? 'bracelets' : s, shortNames[i])),
    exam: chapter('exam', '基础知识综合考核'),
    trade: trade.map(({ link, text }) => chapter(link.split('/').pop()!, text)),
  }
}
