import { createContentLoader } from 'vitepress'

// Short lookup keys from each model chapter. Keep calibre changes visible instead of
// inferring a single configuration from the first photograph.
const specs: Record<string, [string, string, string]> = {
  '15202': ['39', '2121', 'Jumbo 双针'],
  '16202': ['39', '7121', 'Jumbo 双针'],
  '15407': ['41', '3132', '双摆轮镂空'],
  '15416': ['41', '3132', '陶瓷双摆轮'],
  '15500': ['41', '4302', '大三针'],
  '15510': ['41', '4302', '大三针'],
  '15550': ['37', '5900', '自动大三针'],
  '15551': ['37', '5900', '钻圈'],
  '26331': ['41', '2385', '自动计时'],
  '26239': ['41', '4401', '飞返计时'],
  '26240': ['41', '4401', '飞返计时'],
  '67650': ['33', '2713', '石英'],
  '77350': ['34', '5800', '自动'],
  '77451': ['34', '5800', '钻圈'],
  '15720': ['42', '4308', '潜水'],
  '26231': ['37', '2385', '计时'],
  '26238': ['42', '4404', '飞返计时'],
  '5067': ['35.6', 'E 23-250 S C', '石英'],
  '5068': ['35.6', '324 S C', '自动'],
  '5069': ['35.6', '324 S C', '满钻'],
  '5164': ['40.8', '324 / 26-330 FUS', '旅行时间'],
  '5167': ['40.8', '324 / 26-330', '大三针'],
  '5168': ['42.2', '324 / 26-330', '白金'],
  '5261': ['39.9', '26-330 S QA LU', '年历月相'],
  '5267': ['38.8', 'E 23-250 S C', '石英'],
  '5268': ['38.8', '26-330 S C', '自动'],
  '5269': ['38.8', 'E 23-250 S FUS 24H', '旅行时间'],
  '5968': ['42.2', 'CH 28-520 C', '飞返计时'],
  '5821': ['45', '26-330 S C', '大三针'],
  '5822': ['45', '240 PS CI J LU', '大日历'],
  '7128': ['40', '26-330 S C', '大三针'],
  '5711': ['40', '315 / 324 / 26-330', '大三针'],
  '5712': ['40', '240 PS IRM C LU', '月相动储'],
  '5726': ['40.5', '324 / 26-330 QA', '年历'],
  '5740': ['40', '240 Q', '万年历'],
  '5810': ['41', '240', '双针'],
  '5811': ['41', '26-330 S C', '白金'],
  '5980': ['40.5', 'CH 28-520 C', '飞返计时'],
  '5990': ['40.5', 'CH 28-520 C FUS', '旅行时间计时'],
  '7010': ['32', 'E 23-250 S C', '石英'],
  '7118': ['35.2', '324 / 26-330', '自动'],
  'rm-07-01': ['45.66 × 31.4', 'CRMA2', '自动镂空'],
  'rm-07-04': ['30.5 × 44.95', 'CRMA8', '自动运动款'],
  'rm-011': ['50 × 40', 'RMAC1', '飞返计时'],
  'rm-11-03': ['49.94 × 44.5', 'RMAC3', '飞返计时'],
  'rm-11-05': ['50 × 42.7', 'RMAC3 GMT', '双时区计时'],
  'rm-035': ['48 × 39.7', 'RMUL1', '纳达尔 小牛'],
  'rm-35-01': ['49.94 × 42', 'RMUL3', '纳达尔 手动'],
  'rm-35-02': ['49.94 × 44.5', 'RMAL1', '纳达尔 自动'],
  'rm-35-03': ['49.95 × 43.15', 'RMAL2', '蝶形摆陀'],
  'rm-055': ['49.9 × 42.7', 'RMUL2', '巴巴 沃森'],
  'rm-61-01': ['50.23 × 42.7', 'RMUL2', '布雷克 小野兽'],
  'rm-65-01': ['49.94 × 44.5', 'RMAC4', '双秒追针'],
  'rm-67-01': ['47.52 × 38.7', 'CRMA6', '超薄自动'],
  'rm-67-02': ['47.52 × 38.7', 'CRMA7', '超轻自动'],
  'rm-72-01': ['47.34 × 38.4', 'CRMC1', '飞返计时'],
  '126334': ['41', '3235', '狗牙圈 绿萝'],
  '128238': ['36', '3255', '黄金 DD'],
  '228238': ['40', '3255', '黄金 DD'],
  '126610ln': ['41', '3235', '有历黑水鬼'],
  '126610lv': ['41', '3235', '星巴克 绿水鬼'],
  '126655': ['40', '3235', '胶带游艇']
}
for (const [ref, alias] of Object.entries({
  '126710blro': '百事圈 Pepsi',
  '126710blnr': '国米圈 Batman Batgirl',
  '126710grnr': '皮蛋圈 Bruce Wayne',
  '126711chnr': '间金沙士圈 Root Beer',
  '126715chnr': '全金沙士圈 Root Beer',
  '126720vtnr': '左手雪碧圈 Sprite'
}))
  specs[ref] = ['40', '3285', alias]
for (const [ref, alias] of Object.entries({
  '116500ln': '老款熊猫迪 黑钢迪',
  '126500ln': '新款熊猫迪 黑钢迪',
  '116505': '玫瑰金迪',
  '126505': '玫瑰金迪',
  '116508': '绿金迪',
  '126508': '绿金迪',
  '116515ln': '玫瑰金胶带迪',
  '116518ln': '余文乐',
  '126518ln': '新余文乐',
  '116595rbow': '玫瑰金彩虹迪',
  '126599rbow': '白金彩虹迪',
  '126506': '冰蓝迪'
}))
  specs[ref] = ['40', ref.startsWith('11') ? '4130' : '4131', alias]

// Values reflect the model chapters. A reference can span several rating conventions.
const reserves: Record<string, string> = {
  '15202': '40',
  '16202': '52',
  '15407': '45',
  '15416': '45',
  '15500': '70',
  '15510': '70',
  '15550': '60',
  '15551': '60',
  '26239': '70',
  '26240': '70',
  '26331': '40',
  '77350': '50',
  '77451': '50',
  '15720': '60',
  '26231': '40',
  '26238': '70',
  '5711': '35–45',
  '5712': '38–48',
  '5726': '35–45',
  '5740': '38–48',
  '5810': '≥48',
  '5811': '35–45',
  '5980': '45–55',
  '5990': '45–55',
  '5167': '35–45',
  '5968': '45–55',
  '7118': '35–45',
  '5822': '38–48',
  '7128': '35–45',
  'rm-07-01': '50',
  'rm-07-04': '50',
  'rm-011': '50–55',
  'rm-11-03': '55',
  'rm-11-05': '50–55',
  'rm-035': '55',
  'rm-35-01': '55',
  'rm-35-02': '55',
  'rm-35-03': '55',
  'rm-055': '55',
  'rm-61-01': '55',
  'rm-65-01': '60',
  'rm-67-01': '50',
  'rm-67-02': '50',
  'rm-72-01': '50'
}
function ratings(brand: string, group: string, slug: string) {
  const hours = brand === 'rolex' ? (group === 'daytona' ? '72' : '70') : reserves[slug]
  const reserve = hours
    ? hours + ' h'
    : ['67650', '5067', '5267', '5269', '7010'].includes(slug)
      ? '石英'
      : '未列出'
  let depth: string
  if (brand === 'rolex') depth = group === 'submariner' ? '300' : '100'
  else if (brand === 'audemars-piguet') depth = slug === '15720' ? '300' : slug === '26238' ? '100' : '50'
  else if (brand === 'richard-mille') depth = ['rm-055', 'rm-67-02', 'rm-72-01'].includes(slug) ? '30' : '50'
  else if (['5067', '5068', '5069', '5711'].includes(slug)) depth = '历史 120'
  else if (['7010', '7118', '5712', '5740', '5269'].includes(slug)) depth = '60 / 30'
  else if (['5261', '5810', '5821', '5822', '7128'].includes(slug)) depth = '30'
  else depth = '120 / 30'
  return { reserve, rating: depth + ' m' }
}

const series: Record<string, string> = {
  'royal-oak': '皇家橡树',
  'royal-oak-offshore': '皇家橡树离岸型',
  aquanaut: '手雷',
  nautilus: '鹦鹉螺',
  cubitus: 'Cubitus',
  daytona: '迪通拿',
  'day-date': '星期日历型',
  datejust: '日志型',
  submariner: '潜航者',
  'gmt-master-ii': '格林尼治 II',
  'yacht-master': '游艇名仕'
}
export type Watch = {
  reserve: string
  rating: string
  ref: string
  brand: string
  series: string
  size: string
  calibre: string
  alias: string
  photo: string
  url: string
  title: string
  codes: string[]
}
export declare const data: Watch[]
export default createContentLoader('brands/*/*/*.md', {
  includeSrc: true,
  transform(pages) {
    return pages
      .filter((page) => !page.url.includes('/comparisons/'))
      .map(({ url, src = '' }) => {
        const [, , brand, group, slug] = url.split('/')
        const photo = src.match(/^!\[.+?\]\((\/images\/[^)]+)\)/m)?.[1]
        if (!photo || !specs[slug]) throw new Error('请补充表款速查资料 ' + url)
        const [size, calibre, alias] = specs[slug]
        const ref = slug.toUpperCase().replace('RM-', 'RM ')
        const title = src.match(/^# (.+)/m)![1].replace(/`/g, '')
        const codes = [...new Set(src.match(/[0-9]{4,6}[A-Z0-9/.-]*[A-Z][A-Z0-9/.-]*/g) ?? [])].filter(
          (code) => code.startsWith(ref) && code.length > ref.length
        )
        return {
          ...ratings(brand, group, slug),
          ref,
          brand,
          series: series[group] || 'RM ' + group + ' 系列',
          size,
          calibre,
          alias,
          photo,
          url,
          title,
          codes
        }
      })
  }
})
