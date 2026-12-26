import { createContentLoader } from 'vitepress'

export interface Variant {
  brand: string
  base: string
  code: string
  series: string
  name: string
  metal: string
  strap: string
  color: string
  image: string
  url: string
}
export declare const data: Variant[]

const series: Record<string, string> = {
  aquanaut: '手雷',
  nautilus: '鹦鹉螺',
  cubitus: 'Cubitus',
  'royal-oak': '皇家橡树',
  'royal-oak-offshore': '离岸型',
  datejust: '日志型',
  'day-date': '星期日历型',
  daytona: '迪通拿',
  submariner: '潜航者',
  'gmt-master-ii': '格林尼治 II',
  'yacht-master': '游艇名仕',
}
const pp: Record<string, string> = {
  A: '精钢',
  AR: '钢与玫瑰金',
  R: '玫瑰金',
  J: '黄金',
  P: '铂金',
  G: '白金',
  T: '钛金属',
}
const ap: Record<string, string> = {
  ST: '精钢',
  CE: '黑陶瓷',
  CB: '白陶瓷',
  CD: '蓝陶瓷',
  CG: '绿陶瓷',
  CT: '棕陶瓷',
  TI: '钛金属',
  XT: '钛与 BMG',
  IO: '钛与陶瓷',
  SO: '精钢与陶瓷',
  FC: '碳纤维',
  FO: '锻造碳与陶瓷',
  OS: '锻造碳与精钢',
  AU: '复合多材质',
  SG: '18K 沙金',
  OR: '玫瑰金',
  PT: '铂金',
  BA: '黄金',
  BC: '白金',
}
const rl: Record<string, string> = {
  '0': '蚝式钢',
  '1': '永恒玫瑰金钢',
  '2': '铂金钢',
  '3': '黄金钢',
  '4': '白金钢',
  '5': '永恒玫瑰金',
  '6': '铂金',
  '7': 'RLX 钛金属',
  '8': '黄金',
  '9': '白色黄金',
}
const more: Record<string, string> = {
  '5711/1A-001': '蓝黑盘早期链带款',
  '5711/1A-010': '蓝黑渐变盘',
  '5711/1A-011': '银白盘',
  '5711/1A-014': '橄榄绿盘素圈',
  '5711/1300A-001': '橄榄绿盘长方钻圈',
  '5726A-001': '渐变灰盘，另附黑色复合表带',
  '5726/1A-001': '渐变灰盘',
  '5726/1A-014': '蓝黑渐变盘',
  '5711/1P-001': '蓝盘长方钻时标',
  '5711/1A-018': '蒂芙尼蓝盘双签',
  '5067A-001': '黑盘圆钻圈',
  '5067A-011': '纯白盘圆钻圈',
  '5069R-001': '玫瑰金白盘镶钻',
  '5811/1460G-001': '满钻盘无日期窗',
  '7010/1R-011': '银白盘钻圈',
  '7010G-001': '银白盘白金钻圈（织物纹带）',
  '5268/461G-001': '渐变蓝宝石圈与镶钻盘',
  '7010/1G-001': '银白盘白金链带',
  '7010G-013': '蓝盘复合带',
  '7010/1G-013': '蓝盘白金链带',
  '7118/1200A-010': '银白盘圆钻圈',
  '7118/1450G-001': '满钻盘',
  '7118/1452G-001': '满钻盘配红宝石',
  '7118/1453G-001': '满钻盘配祖母绿',
  '5810/1G-001': '蓝盘棒形时标（50周年限量2,000）',
  '5810G-001': '蓝盘长方钻时标（50周年限量1,000）',
  '5167A-012': '黑灰盘红秒针（2019新加坡限量500）',
  '5167A-014': '蓝盘红秒针（2026米兰大展限量250）',
  '5980/1R-001': '黑棕盘玫瑰金链带',
  '5980R-001': '黑棕盘鳄鱼皮带',
  '126334-0033': '渐变绿盘',
  '126610LV-0001': '黑盘绿圈',
  '126655-0001': '黑盘',
  '126655-0004': '密镶钻石盘（116655 早期尾码同系）',
  '126655-0005': '密镶钻石盘（黑条钉/钻刻版）',
  '126715CHNR-0002': '虎铁石盘棕黑圈',
  '126715CHNR-0001': '黑盘棕黑圈',
  '126711CHNR-0002': '黑盘棕黑圈',
  '128238-0069': '渐变绿盘 10 钻时标',
  '128238-0118': '渐变绿盘罗马字时标',
  '126610LV-0002': 'MK2 亮绿圈黑盘',
}
const cover: Record<string, string> = {
  '5067A-001': '/images/brands/patek-philippe/aquanaut-luce-classic/patek-5067a-steel-diamond.jpg',
  '5068R-010': '/images/brands/patek-philippe/aquanaut-luce-classic/patek-5068r-010-white.png',
  '5069G-001': '/images/brands/patek-philippe/aquanaut-luce-classic/patek-5069g-001-white-gold.jpg',
  '5164G-001': '/images/brands/patek-philippe/study/5164_6.png',
  '5167A-001': '/images/brands/patek-philippe/study/5167_1.png',
  '5168G-010': '/images/brands/patek-philippe/study/5168_6.png',
  '5261R-001': '/images/brands/patek-philippe/study/5261_6.png',
  '5267/200A-011': '/images/brands/patek-philippe/study/5267_4.png',
  '5268/200R-010': '/images/brands/patek-philippe/study/5268_5.png',
  '5269R-001': '/images/brands/patek-philippe/study/5269_5.png',
  '5711/1A-010': '/images/general/materials/patek-nautilus-5711-steel.jpg',
  '5712/1R-001': '/images/brands/patek-philippe/study/5712_5.png',
  '5726/1A-001': '/images/brands/patek-philippe/reference-guide/5726-1a-001-front.png',
  '5726/1A-014': '/images/brands/patek-philippe/study/5726_4.png',
  '5740/1G-001': '/images/brands/patek-philippe/study/5740_0.png',
  '5810/1G-001': '/images/brands/patek-philippe/study/5810-1g-001-front.png',
  '5811/1G-001': '/images/brands/patek-philippe/study/5811_6.png',
  '5821/1A-001': '/images/brands/patek-philippe/study/5821_5.png',
  '5822P-001': '/images/brands/patek-philippe/study/5822_6.png',
  '5968G-010': '/images/brands/patek-philippe/study/5968_5.png',
  '5980/60G-001': '/images/brands/patek-philippe/study/5980-60g-001-front.png',
  '5990/1A-011': '/images/brands/patek-philippe/study/5990_5.png',
  '7010/1R-013': '/images/brands/patek-philippe/study/7010_4.png',
  '7118/1A-001': '/images/brands/patek-philippe/study/7118_1.png',
  '7128/1G-001': '/images/brands/patek-philippe/study/7128_4.png',
  '5711/1A-014': '/images/brands/patek-philippe/reference-guide/patek-5711-1a-014-front.jpg',
}
const extras: Record<string, string> = {
  '5164R-001': '5164r-001.png',
  '5167A-014': '5167a-014.png',
  '5167R-001': '5167r-001.png',
  '5168G-001': '5168g-001.png',
  '5267/200A-001': '5267-200a-001.png',
  '5267/200A-010': '5267-200a-010.png',
  '5268/461G-001': '5268-461g-001.png',
  '5810G-001': '5810g-001.png',
  '5821/1AR-001': '5821-1ar-001.png',
  '5968A-001': '5968a-001.png',
  '5968G-001': '5968g-001.png',
  '5968R-001': '5968r-001.png',
  '5990/1R-001': '5990-1r-001.png',
  '7010R-013': '7010r-013.png',
  '7118/1200A-001': '7118-1200a-001.png',
  '7118/1200R-010': '7118-1200r-010.png',
  '7118/1450R-001': '7118-1450r-001.png',
  '7118/1451G-001': '7118-1451g-001.png',
  '7118/1A-011': '7118-1a-011.png',
  '7118/1R-001': '7118-1r-001.png',
  '7118/1R-010': '7118-1r-010.png',
  '126655-0004': '126655-0004.jpg',
  '126655-0001': '126655-0001.jpg',
  '126610LV-0001': '126610lv-0001.jpg',
  '7010/1G-001': '7010-1g-001.png',
  '5711/1A-001': '5711-1a-001.jpg',
  '7118/1200A-010': '7118-1200a-010.jpg',
  '126334-0033': '126334-0033.png',
  '7010/1R-011': '7010-1r-011.png',
  '5069R-001': '5069r-001.jpg',
  '5811/1460G-001': '5811-1460g-001.png',
  '7010G-013': '7010g-013.png',
  '7010/1G-013': '7010-1g-013.png',
  '7118/1300R-001': '7118-1300r-001.png',
  '7118/1450G-001': '7118-1450g-001.png',
  '7118/1452G-001': '7118-1452g-001.png',
  '7118/1453G-001': '7118-1453g-001.png',
  '126655-0005': '126655-0005.jpg',
  '126710BLNR-0003': '126710blnr-0003.jpg',
  '126710BLRO-0002': '126710blro-0002.jpg',
  '126710GRNR-0004': '126710grnr-0004.jpg',
  '126715CHNR-0002': '126715chnr-0002.jpg',
  '126720VTNR-0002': '126720vtnr-0002.jpg',
}
// Index dial finishes by full reference. Bezel and case colours often differ from the dial.
const dials: Record<string, string> = {}
for (const [tone, refs] of Object.entries({
  黑: '5067A-001 5069G-001 5164A-001 5167/1A-001 5167A-001 5167A-012 5267/200A-001 5270/1R-001 5968A-001 5980/1A-014 5990/1A-001 116500LN-0002 116508-0008 116508-0009 116518LN-0043 116518LN-0047 116518LN-0078 116595RBOW-0001 126334-0018 126500LN-0002 126505-0002 126508-0002 126508-0004 126518LN-0004 126518LN-0006 126518LN-0008 126599RBOW-0001 126610LN-0001 126610LV-0001 126610LV-0002 126655-0001 126655-0002 126710BLNR-0002 126710BLNR-0003 126710BLRO-0001 126710BLRO-0002 126710GRNR-0003 126710GRNR-0004 126711CHNR-0002 126715CHNR-0001 126720VTNR-0001 126720VTNR-0002 228238-0004 228238-0007 228238-0059 15500OR.OO.1220OR.01 15500OR.OO.D002CR.01 15500ST.OO.1220ST.03 15510OR.OO.1320OR.04 15510OR.OO.D002CR.02 15510ST.OO.1320ST.07 26240CE.OO.1225CE.02 26240OR.OO.D002CR.02 26240ST.OO.1320ST.06 67650ST.OO.1261ST.01 77350CE.OO.1266CE.01',
  白: '5067A-011 5068R-010 5069G-011 5069R-001 5267/200A-010 5268/200R-001 5269/200R-001 116500LN-0001 116518LN-0041 126500LN-0001 126508-0001 228238-0042 228238-0071 26331ST.OO.1220ST.03 77350CB.OO.1266CB.01',
  绿: '5067A-013 5168G-010 5267/200A-011 5711/1300A-001 5711/1A-014 5821/1A-001 5968G-010 116508-0013 126334-0028 126334-0033 126334-0034 126508-0008 128238-0069 128238-0118 128238-0130 228238-0061 228238-0069 15202PT.OO.1240PT.01 15551OR.ZZ.1356OR.06 15720ST.OO.A052CA.01 16202PT.OO.1240PT.01',
  棕: '5067A-023 5068R-001 5164R-001 5167R-001 5711/1R-001 5711R-001 5712/1R-001 5712R-001 5968R-001 5980/1R-001 5980R-001 7118/1200R-010 7118/1R-010 7128/1R-001 67650OR.OO.1261OR.01',
  蓝: '5067A-025 5164G-001 5167A-014 5168G-001 5261R-001 5269R-001 5711/1A-001 5711/1A-010 5711/1A-018 5711/1P-001 5712/1A-001 5726/1A-014 5740/1G-001 5810/1G-001 5810G-001 5811/1G-001 5821/1AR-001 5822P-001 5968G-001 5980/1A-001 5980/1AR-001 5980/60G-001 5990/1A-011 5990/1R-001 7010/1G-013 7010G-013 7118/1200A-001 7118/1A-001 7128/1G-001 126506-0001 126506-0002 15202BA.OO.1240BA.01 15202OR.OO.1240OR.01 15202ST.OO.1240ST.01 15510OR.OO.1320OR.03 15510OR.OO.D315CR.02 15510ST.OO.1320ST.01 15550ST.OO.1356ST.06 15550ST.OO.1356ST.08 15551OR.ZZ.1356OR.05 15551ST.ZZ.1356ST.04 16202ST.OO.1240ST.02 26231OR.ZZ.A085CA.01 26238CD.OO.1300CD.01 26238OR.OO.2000OR.01 26239OR.OO.1220OR.01 26239OR.OO.D315CR.01 26240OR.OO.1320OR.05 26240OR.OO.D315CR.02 26240ST.OO.1320ST.05 26331OR.OO.1220OR.01 26331OR.OO.D315CR.01 77451OR.ZZ.1361OR.04 77451ST.ZZ.1361ST.03 77451ST.ZZ.1361ST.04',
  灰: '5268/200R-010 5711G-001 5712G-001 5726/1A-001 5726A-001 6119G-001 7118/1A-011 126334-0022 16202OR.OO.1240OR.02',
  镶钻盘:
    '5268/461G-001 5811/1460G-001 7118/1450G-001 7118/1450R-001 7118/1451G-001 7118/1452G-001 7118/1453G-001 116595RBOW-0002 116595RBOW-0004 126655-0004 126655-0005 128238-0051 228238-0030 228238-0054',
  银: '5711/1A-011 5711J-001 5726/1A-010 5980/1A-019 7010/1G-001 7010/1R-011 7010G-001 7010R-011 7118/1200A-010 7118/1A-010 7118/1R-001 15551OR.ZZ.1356OR.04 26231ST.ZZ.D010CA.01 77451OR.ZZ.1361OR.01',
  紫: '7010/1R-013 7010R-013',
  金: '7118/1300R-001 126508-0005 126508-0006 126518LN-0012 15550BA.GG.1356BA.01 16202BA.OO.1240BA.02 26238BA.OO.2000BA.01 26240BA.GG.1324BA.01',
  陨石: '116505-0014 116508-0015 116515LN-0055 116518LN-0076 126518LN-0016',
  粉金: '116505-0016 116515LN-0059 126505-0003',
  香槟: '116508-0014 116518LN-0048 128238-0008 228238-0005',
  绿松石蓝: '126518LN-0014 128238-0071',
  虎铁石: '126715CHNR-0002',
  镂空: '15407BA.OO.1220BA.01 15407BC.GG.1224BC.01 15407OR.OO.1220OR.01 15407ST.OO.1220ST.01 15416CB.OO.1225CB.01 15416CD.OO.1225CD.01 15416CE.OO.1225CE.01',
  红: '16202XT.OO.1240XT.01',
})) {
  for (const code of refs.split(' ')) dials[code] = tone
}
// Material and strap shown in each RM photograph. Several executions share the same number.
const rmPhotos: Record<string, [string, string]> = {
  'rm-011-ti.jpg': ['钛金属', '胶带'],
  'rm-011-rg-ti.jpg': ['红金与钛', '胶带'],
  'rm-011-atz.png': ['白陶瓷', '胶带'],
  'rm-011-ntpt.jpg': ['Carbon TPT', '胶带'],
  'rm-035-alumagnesium.jpg': ['镁铝合金', '织物带'],
  'rm-035-americas.jpg': ['镁铝合金', '胶带'],
  'rm-035-black-toro.jpg': ['红金', '胶带'],
  'rm-055-white-ceramic.png': ['白陶瓷', '胶带'],
  'rm-055-atz.jpg': ['白陶瓷', '胶带'],
  'rm-055-dark-legend.jpg': ['Carbon TPT', '胶带'],
  'rm-055-all-grey.jpg': ['碳化钛', '胶带'],
  'rm-07-01-cover.jpg': ['Carbon TPT', '链带'],
  'rm-07-01-carbon-tpt-gemset.jpg': ['Carbon TPT', '链带'],
  'rm-07-01-official.png': ['钛金属', '胶带'],
  'rm-07-01-colored-ceramic-lavender.jpg': ['陶瓷', '胶带'],
  'rm-07-01-snow-setting-002.jpg': ['白金', '链带'],
  'rm-07-01-open-link-bracelet.jpg': ['红金', '链带'],
  'rm-07-04-creamy-white.jpg': ['Quartz TPT', '弹力带'],
  'rm-07-04-mauve.jpg': ['Quartz TPT', '弹力带'],
  'rm-07-04-salmon-pink.jpg': ['Quartz TPT', '弹力带'],
  'rm-07-04-carbon-tpt.jpg': ['Carbon TPT', '弹力带'],
  'richard-mille-rm11-03.jpg': ['钛金属', '胶带'],
  'rm-11-03-rg-ti.jpg': ['红金与钛', '胶带'],
  'rm-11-03-ca.png': ['Carbon TPT', '胶带'],
  'rm-11-03-mclaren.png': ['Carbon TPT', '胶带'],
  'rm-11-05-cermet.png': ['金属陶瓷', '胶带'],
  'rm-35-01-carbon-tpt.jpg': ['Carbon TPT', '胶带'],
  'rm-35-01-christies.jpg': ['Carbon TPT', '织物带'],
  'rm-35-02-fq-red-quartz.jpg': ['Quartz TPT', '胶带'],
  'rm-35-02-ca-carbon-tpt.webp': ['Carbon TPT', '胶带'],
  'rm-35-02-fq-all-red.webp': ['Quartz TPT', '胶带'],
  'rm-35-03-quartz-tpt.png': ['Quartz TPT', '胶带'],
  'rm-35-03-butterfly-rotor.jpg': ['Quartz TPT', '胶带'],
  'rm-35-03-dial-on-off-wnh.jpg': ['Carbon TPT', '胶带'],
  'rm-35-03-salmon-quartz.webp': ['Quartz TPT', '胶带'],
  'rm-61-01-yohan-blake-tzp.jpg': ['黑陶瓷', '胶带'],
  'rm-61-01-monochrome.jpg': ['黑陶瓷', '胶带'],
  'rm-61-01-ultimate-edition.jpg': ['Quartz TPT', '胶带'],
  'rm-65-01-split-seconds.png': ['Carbon TPT', '胶带'],
  'rm-65-01-titanium.jpg': ['钛金属', '胶带'],
  'rm-65-01-rose-gold.jpg': ['红金与碳纤维', '胶带'],
  'rm-65-01-grey-quartz-tpt.jpg': ['Quartz TPT', '胶带'],
  'rm-65-01-yellow-quartz-tpt.jpg': ['Quartz TPT', '胶带'],
  'rm-65-01-blue-quartz-tpt.jpg': ['Quartz TPT', '胶带'],
  'rm-65-01-mclaren-w1.jpg': ['Carbon TPT', '胶带'],
  'rm-67-01-titanium.jpg': ['钛金属', '胶带'],
  'richard-mille-rm67-01-rose-gold.jpg': ['红金', '胶带'],
  'rm-67-01-wg-diamond.jpg': ['白金', '胶带'],
  'rm-67-02-quartz-tpt.jpg': ['Quartz TPT', '弹力带'],
  'rm-67-02-barshim.jpg': ['Quartz TPT', '弹力带'],
  'rm-67-02-hand-painted-bridges.jpg': ['Carbon TPT', '弹力带'],
  'rm-67-02-leclerc.jpg': ['Quartz TPT', '弹力带'],
  'rm-67-02-zverev.jpg': ['Carbon TPT', '弹力带'],
  'rm-67-02-italy-carbon-tpt.png': ['Carbon TPT', '弹力带'],
  'rm-72-01-titanium.jpg': ['钛金属', '胶带'],
  'rm-72-01-rose-gold.jpg': ['红金', '胶带'],
  'rm-72-01-ceramic.png': ['黑陶瓷', '胶带'],
  'rm-72-01-lemans.jpg': ['Quartz TPT', '胶带'],
  'rm-07-04-green.jpg': ['Quartz TPT', '弹力带'],
  'rm-67-01-case-function-selector-macro.jpg': ['白金', '胶带'],
}
const clean = (s: string) =>
  s
    .replace(/^[`： （·）&]+/, '')
    .split(/[（(·]/)[0]
    .replace(
      /`|经典|现产|现役|在产|已停产|停产|初代|原厂|早期|全新|全系|唯一|常青|神秘|纯洁|官方配置|实拍|[，,]?\s*全球限量.*|谢幕王炸|稀有|入门钢王|钢王|主力|最强|终极|硬核|旗舰|）$|，$/g,
      '',
    )
    .replace(/“”|“37 冰蓝”|“37 冰蓝钢王”|\s*\/ [A-Za-z].*$/g, '')
    .replace(/[，、·]+$/, '')
    .trim()
export default createContentLoader('brands/*/*/*.md', {
  includeSrc: true,
  transform(pages) {
    const rows: Variant[] = [
      {
        brand: 'patek-philippe',
        base: '6119',
        code: '6119G-001',
        series: '卡拉卓华',
        metal: '白金',
        strap: '皮带',
        name: '炭灰盘小三针',
        color: '灰',
        url: '/brands/patek-philippe/craftsmanship#pp-6119',
        image: '/images/brands/patek-philippe/training/6119g-001.png',
      },
      {
        brand: 'patek-philippe',
        base: '5270',
        code: '5270/1R-001',
        series: '超级复杂功能时计',
        metal: '玫瑰金',
        strap: '金属链带',
        name: '黑盘万年历计时',
        color: '黑',
        url: '/brands/patek-philippe/reference-guide#pp-structure',
        image: '/images/brands/patek-philippe/training/5270-1r-001.png',
      },
    ]
    for (const { url, src = '' } of pages) {
      const [, , brand, group, id] = url.split('/')
      if (group === 'comparisons') continue
      const base = id.toUpperCase().replace('RM-', 'RM ')
      const images = Array.from(src.matchAll(/^!\[(.+?)\]\((\/images\/[^)]+)\)/gm), ([, alt, image]) => ({
        alt,
        image,
      }))
      const add = (
        code: string,
        name: string,
        metal: string,
        strap: string,
        image: string,
        color = dials[code],
      ) => {
        if (!color || !name || !image) throw new Error('请补充完整配置、盘面和照片 ' + code + ' ' + name)
        if (!metal) throw new Error('材质代码待核对 ' + code)
        rows.push({
          brand,
          base,
          series: series[group] || 'RM ' + group,
          code,
          name,
          metal,
          strap,
          color,
          image,
          url,
        })
      }
      if (brand === 'audemars-piguet') {
        for (const [, code, name] of src.matchAll(/^### \d+\. Ref\. ([\w.]+)（(.+)）$/gm)) {
          const [head, , band] = code.split('.')
          const image = images.find((i) =>
            i.image.includes('ap-' + code.toLowerCase().replaceAll('.', '-') + '.'),
          )!.image
          add(
            code,
            clean(name),
            ap[head.slice(5)],
            band.endsWith('CA')
              ? '胶带'
              : /(CR|KB|VE)$/.test(band)
                ? '皮带'
                : band.endsWith('TE')
                  ? '织物带'
                  : band.endsWith('XT')
                    ? '钛与 BMG 链带'
                    : /C[EDBGT]$/.test(band)
                      ? '陶瓷链带'
                      : '金属链带',
            image,
          )
        }
      } else if (brand === 'richard-mille') {
        // RM variants can share a reference. Keep the pictured execution separate from its number.
        const models = images
          .slice(1)
          .filter(
            (i) =>
              i.image.endsWith('rm-07-04-green.jpg') ||
              i.image.endsWith('rm-67-01-case-function-selector-macro.jpg') ||
              !/(密底|背透|背面|表背|摆陀背|微距|磕碰|阵容|底盖|摆陀特写|机芯结构|款背|计时盘|机芯实拍)/.test(
                i.alt,
              ),
          )
        for (const { alt, image } of models.length ? models : images.slice(0, 1)) {
          const name = clean(alt.split(base).pop()!)
            .replace('超轻自动腕表双雄', '弹力表带')
            .replace(' 18K 白金款微距', ' 白金 · 壳侧微距')
          const tags = rmPhotos[image.split('/').pop()!]
          if (!tags) throw new Error('需要核对理查米尔配置 ' + image)
          const [metal, strap] = tags
          const scheme = /全灰|钛金|金属陶瓷|灰色/.test(name)
            ? '灰色'
            : /红金|玫瑰金/.test(name)
              ? '红金色'
              : /白金|钻|镶/.test(name)
                ? '镶嵌与贵金属'
                : /红色|红魔|全红|卡塔尔/.test(name)
                  ? '红色'
                  : /白色|白陶|奶油白|ATZ/.test(name)
                    ? '白色'
                    : /蓝色|浅蓝|粉蓝/.test(name)
                      ? '蓝色'
                      : /全黑|黑碳|黑色|黑胶|碳纤|黑陶/.test(name)
                        ? '黑色'
                        : '其他配色'
          add(base, name || '灰色金属陶瓷圈', metal, strap, image, scheme)
        }
      } else {
        const patek = brand === 'patek-philippe'
        const pattern = patek ? /\b\d{4}(?:\/\d+)?[A-Z]+-\d{3}\b/g : /\b\d{6}[A-Z]*-\d{4}\b/g
        const codes = [
          ...new Set(Array.from(src.matchAll(pattern), (m) => m[0]).filter((code) => code.startsWith(base))),
        ]
        for (const code of codes) {
          const img = images
            .slice()
            .reverse()
            .find((i) => i.alt.includes(code) || i.image.includes(code.toLowerCase().replace('/', '-')))
          const image = extras[code]
            ? '/images/brands/' + brand + '/training/' + extras[code]
            : cover[code] || img?.image || ''
          const heading = src.split('\n').find((l) => l.startsWith('#') && l.includes(code))
          let name = more[code] || clean((heading || img?.alt || '').split(code).pop()!)
          if (patek) {
            const metal = pp[code.split('-')[0].match(/[A-Z]+$/)![0]]
            const strap = code.startsWith('5980/60')
              ? '皮带与复合带'
              : /\/1(?:[A-Z]|[234]\d{2}[A-Z])/.test(code) || code.startsWith('7118')
                ? '金属链带'
                : group === 'aquanaut' || /^(5822|5810|7010[GR]-)/.test(code)
                  ? '复合/胶带'
                  : '皮带'
            if (base === '7118' && code.includes('1300')) name = '玫瑰金色盘渐变锰铝榴石圈'
            add(code, name || base, metal, strap, image)
          } else {
            const strap = /^(11651|12651|126655)/.test(code)
              ? 'Oysterflex'
              : group === 'day-date'
                ? '元首带'
                : (group === 'datejust' && !code.endsWith('0033')) ||
                    ['126710BLNR-0002', '126710BLRO-0001', '126710GRNR-0003', '126720VTNR-0002'].includes(code)
                  ? '纪念型五珠带'
                  : '蚝式带'
            if (group === 'gmt-master-ii' && !more[code])
              name =
                '黑盘' +
                ({ BLNR: '蓝黑', BLRO: '蓝红', GRNR: '灰黑', VTNR: '绿黑' } as Record<string, string>)[
                  base.slice(6)
                ] +
                '圈'
            add(code, name || base, rl[base[5]], strap, image)
          }
        }
        if (!codes.length) throw new Error('未识别到完整型号 ' + url)
      }
    }
    const seen = new Set<string>()
    for (const r of rows) {
      const key = r.brand === 'richard-mille' ? r.image : r.code
      if (seen.has(key)) throw new Error('配置重复 ' + key)
      seen.add(key)
    }
    return rows.sort((a, b) => a.code.localeCompare(b.code, 'en'))
  },
})
