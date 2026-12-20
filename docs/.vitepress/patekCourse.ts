const root = '/brands/patek-philippe/'
function chapter(path: string, text: string) {
  return { text, link: root + path }
}

export const basics = [
  chapter('', '品牌历史与系列识别'),
  chapter('reference-guide', '型号与编码解读'),
  chapter('materials', '品牌材质'),
  chapter('craftsmanship', '品牌工艺与设计特征'),
  chapter('movements', '品牌机芯与演变'),
  chapter('functions', '品牌特色功能'),
  chapter('clasps', '表带与表扣'),
  chapter('warranty-evolution', '保卡、证书与原厂附件'),
]
export const exam = chapter('exam', '基础知识综合考核')
export const trade = [
  chapter('trade-condition', '品相评估'),
  chapter('trade-originality', '原装性核验'),
  chapter('trade-modifications', '改装与后镶'),
  chapter('trade-accessories', '附件与资料核验'),
  chapter('trade-inspection', '收表检查流程'),
  chapter('trade-cases', '实战案例'),
]
