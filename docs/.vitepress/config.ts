import { readFileSync } from 'node:fs'
import { course } from './brandCourse'
import { basics, exam, trade } from './patekCourse'
import { studyPages } from './studyPages'
import { studyTables } from './studyTables'
import { watchPhotos } from './watchPhotos'
import { classifyAllPhotos } from './photoKinds'
import { defineConfig } from 'vitepress'
import markdownItCjkFriendly from 'markdown-it-cjk-friendly'

await classifyAllPhotos()
const photos = watchPhotos()

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'zh-CN',
  title: '腕表业务知识库',
  description: '面向全员的二手腕表业务系统学习与日常查阅知识库',
  lastUpdated: true,
  cleanUrls: true,
  buildEnd: photos.buildEnd,

  markdown: {
    config(md) {
      md.use(markdownItCjkFriendly)
      studyTables(md)
      studyPages(md)
    }
  },

  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' }],
    ['script', {}, readFileSync(new URL('./startup.js', import.meta.url), 'utf8')],
    [
      'script',
      {},
      `(() => {
        try {
          const r = document.documentElement;
          const p = localStorage.getItem('wkb-reading-paper');
          if (p === 'parchment' || p === 'sage') r.dataset.readingPaper = p;
          const s = localStorage.getItem('wkb-reading-size');
          if (s === 'compact' || s === 'large') r.dataset.readingSize = s;
          const l = localStorage.getItem('wkb-reading-layout');
          if (l === 'relaxed') r.dataset.readingLayout = l;
          const m = localStorage.getItem('wkb-reading-photo');
          if (m === 'original') r.dataset.readingPhoto = m;
          if (localStorage.getItem('wkb-reading-focus') === 'true') r.dataset.readingFocus = 'true';
        } catch {}
      })();`
    ]
  ],

  vite: {
    plugins: [
      photos.plugin,
      {
        name: 'wkb-lazy-sidebar',
        enforce: 'pre',
        transform(source, id) {
          // VitePress 1.x hides closed folders with CSS but mounts every descendant.
          // Keep its link handling, styles and active path in both SSR and the client.
          if (!id.endsWith('/theme-default/components/VPSidebarItem.vue')) return
          const children = '<template v-if="depth < 5">'
          if (!source.includes(children)) {
            this.warn('VitePress 目录模板已改变，使用默认目录渲染。')
            return
          }
          return source.replace(children, '<template v-if="depth < 5 && (!collapsed || hasActiveLink)">')
        }
      }
    ],
    ssr: {
      noExternal: ['three']
    },
    build: {
      chunkSizeWarningLimit: 800
    }
  },

  themeConfig: {
    nav: [
      {
        text: '通用基础',
        activeMatch: '^/general/',
        items: [
          { text: '认识腕表结构（3D 拆解）', link: '/general/structure/' },
          { text: '腕表材质总览与对比', link: '/general/materials/' },
          { text: '腕表工艺与三大流派', link: '/general/craftsmanship/' },
          { text: '实用与超级复杂功能', link: '/general/functions/complications/annual-calendar' },
          { text: '腕表行业生态与二手流通', link: '/general/ecosystem/' }
        ]
      },
      {
        text: '百达翡丽',
        link: '/brands/patek-philippe/',
        activeMatch: '^/brands/patek-philippe/(?!comparisons/)'
      },
      {
        text: '理查米尔',
        link: '/brands/richard-mille/',
        activeMatch: '^/brands/richard-mille/(?!comparisons/)'
      },
      {
        text: '劳力士',
        link: '/brands/rolex/',
        activeMatch: '^/brands/rolex/(?!comparisons/)'
      },
      {
        text: '爱彼',
        link: '/brands/audemars-piguet/',
        activeMatch: '^/brands/audemars-piguet/(?!comparisons/)'
      },
      {
        text: '看图识表',
        activeMatch: '^/brands/[^/]+/comparisons/',
        items: [
          { text: '百达翡丽 · 24款视觉定位器', link: '/brands/patek-philippe/comparisons/' },
          { text: '理查米尔 · 15款视觉定位器', link: '/brands/richard-mille/comparisons/' },
          { text: '劳力士 · 24款视觉定位器', link: '/brands/rolex/comparisons/' },
          { text: '爱彼 · 17款视觉定位器', link: '/brands/audemars-piguet/comparisons/' }
        ]
      }
    ],

    sidebar: [
      {
        text: '开始阅读',
        items: [
          { text: '知识库介绍', link: '/' }
        ]
      },
      {
        text: '通用知识',
        items: [
          { text: '认识腕表结构', link: '/general/structure/' },
          {
            text: '腕表材质',
            collapsed: true,
            items: [
              { text: '材质总览与对比', link: '/general/materials/' },
              { text: '精钢', link: '/general/materials/steel' },
              { text: '陶瓷', link: '/general/materials/ceramic' },
              { text: '黄金', link: '/general/materials/yellow-gold' },
              { text: '玫瑰金', link: '/general/materials/rose-gold' },
              { text: '白金', link: '/general/materials/white-gold' },
              { text: '铂金', link: '/general/materials/platinum' }
            ]
          },
          {
            text: '腕表工艺',
            collapsed: true,
            items: [
              { text: '工艺总览与流派对比', link: '/general/craftsmanship/' },
              { text: '表壳加工与表面打磨', link: '/general/craftsmanship/case-finishing' },
              { text: '表盘制作与艺术装饰', link: '/general/craftsmanship/dial-crafts' },
              { text: '机芯修饰与现代表面工程', link: '/general/craftsmanship/movement-finishing' },
              { text: '宝石镶嵌工艺', link: '/general/craftsmanship/gem-setting' }
            ]
          },
          {
            text: '腕表功能',
            collapsed: true,
            items: [
              {
                text: '基础功能',
                collapsed: true,
                items: [
                  { text: '日期', link: '/general/functions/basic/date' },
                  { text: '动力存储', link: '/general/functions/basic/power-reserve' }
                ]
              },
              {
                text: '实用复杂功能',
                collapsed: true,
                items: [
                  { text: '双时区', link: '/general/functions/complications/dual-time' },
                  { text: '计时', link: '/general/functions/complications/chronograph' },
                  { text: '飞返计时', link: '/general/functions/complications/flyback-chronograph' },
                  { text: '年历', link: '/general/functions/complications/annual-calendar' }
                ]
              },
              {
                text: '超级复杂功能',
                collapsed: true,
                items: [
                  { text: '万年历', link: '/general/functions/grand-complications/perpetual-calendar' },
                  { text: '双秒追针计时', link: '/general/functions/grand-complications/split-seconds' },
                  { text: '陀飞轮', link: '/general/functions/grand-complications/tourbillon' },
                  { text: '三问', link: '/general/functions/grand-complications/minute-repeater' },
                  {
                    text: '天文星象',
                    collapsed: true,
                    items: [
                      { text: '天文星象总览', link: '/general/functions/grand-complications/astronomical/' },
                      { text: '月相盈亏与月龄显示', link: '/general/functions/grand-complications/astronomical/moonphase' },
                      { text: '时间等式', link: '/general/functions/grand-complications/astronomical/equation-of-time' },
                      { text: '恒星时与旋转苍穹星图', link: '/general/functions/grand-complications/astronomical/celestial-chart' },
                      { text: '日出日落与昼夜长短', link: '/general/functions/grand-complications/astronomical/sunrise-sunset' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            text: '腕表行业生态',
            collapsed: true,
            items: [
              { text: '行业生态总览与四品牌格局', link: '/general/ecosystem/' },
              { text: '一级市场：渠道与配额博弈', link: '/general/ecosystem/primary-market' },
              { text: '二级市场：生态与定价体系', link: '/general/ecosystem/secondary-market' },
              { text: '二手估值因子与交易风控', link: '/general/ecosystem/valuation-and-risk' },
              { text: '保修政策与售后服务闭环', link: '/general/ecosystem/after-sales' }
            ]
          }
        ]
      },
      {
        text: '品牌知识',
        items: [
          { text: '品牌知识导览', link: '/brands/' },
          { text: '四品牌综合考核与错题', link: '/brands/exam' },
          {
            text: '百达翡丽',
          collapsed: true,
          items: [
            {
              text: '基础必修',
              collapsed: true,
              items: [...basics, exam]
            },
            {
              text: 'Nautilus（鹦鹉螺）',
              collapsed: true,
              items: [
                { text: '5711 · 经典大三针停产热门', link: '/brands/patek-philippe/nautilus/5711' },
                { text: '5811 · 5711 白金继任款', link: '/brands/patek-philippe/nautilus/5811' },
                { text: '5810 · 50周年纪念款', link: '/brands/patek-philippe/nautilus/5810' },
                { text: '5712 · 月相动力存储', link: '/brands/patek-philippe/nautilus/5712' },
                { text: '5726 · 年历月相款', link: '/brands/patek-philippe/nautilus/5726' },
                { text: '5980 · 飞返计时', link: '/brands/patek-philippe/nautilus/5980' },
                { text: '5990 · 双时区飞返计时', link: '/brands/patek-philippe/nautilus/5990' },
                { text: '5740 · 超薄万年历', link: '/brands/patek-philippe/nautilus/5740' },
                { text: '7010 · 女款石英钻圈', link: '/brands/patek-philippe/nautilus/7010' },
                { text: '7118 · 女款自动机械', link: '/brands/patek-philippe/nautilus/7118' }
              ]
            },
            {
              text: 'Cubitus（方形鹦鹉螺）',
              collapsed: true,
              items: [
                { text: '5821 · 45mm 方形大三针', link: '/brands/patek-philippe/cubitus/5821' },
                { text: '5822 · 45mm 瞬跳大日历月相', link: '/brands/patek-philippe/cubitus/5822' },
                { text: '7128 · 40mm 中号/女款', link: '/brands/patek-philippe/cubitus/7128' }
              ]
            },
            {
              text: '男款手雷（Aquanaut）',
              collapsed: true,
              items: [
                { text: '5167 · 40.8mm 经典大三针', link: '/brands/patek-philippe/aquanaut/5167' },
                { text: '5168 · 42.2mm 白金 Jumbo', link: '/brands/patek-philippe/aquanaut/5168' },
                { text: '5164 · Travel Time 双时区', link: '/brands/patek-philippe/aquanaut/5164' },
                { text: '5261 · 39.9mm 年历月相', link: '/brands/patek-philippe/aquanaut/5261' },
                { text: '5968 · 42.2mm 飞返计时', link: '/brands/patek-philippe/aquanaut/5968' }
              ]
            },
            {
              text: '女款手雷（Aquanaut Luce）',
              collapsed: true,
              items: [
                { text: '5067 · 35.6mm 经典精钢石英', link: '/brands/patek-philippe/aquanaut/5067' },
                { text: '5068 · 35.6mm 玫瑰金机械', link: '/brands/patek-philippe/aquanaut/5068' },
                { text: '5069 · 35.6mm 白金机械', link: '/brands/patek-philippe/aquanaut/5069' },
                { text: '5267 · 38.8mm 现代精钢石英', link: '/brands/patek-philippe/aquanaut/5267' },
                { text: '5268 · 38.8mm 现代贵金属机械', link: '/brands/patek-philippe/aquanaut/5268' },
                { text: '5269 · 38.8mm 无侧键双时区', link: '/brands/patek-philippe/aquanaut/5269' }
              ]
            },
            {
              text: '关联型号与对比记忆',
              collapsed: true,
              items: [
                { text: '看图识表与练习 · 24 款', link: '/brands/patek-philippe/comparisons/' },
                { text: '系列对照与盲认', link: '/brands/patek-philippe/comparisons/series' },
                { text: '5711 / 5811 / 5810 · 秒针、日期与表扣', link: '/brands/patek-philippe/comparisons/nautilus-5711-5811-5810' },
                { text: '5726 / 5740 · 年历与万年历', link: '/brands/patek-philippe/comparisons/nautilus-5726-5740' },
                { text: '5980 / 5990 · 飞返与两地时', link: '/brands/patek-philippe/comparisons/nautilus-5980-5990' },
                { text: '7010 / 7118 · 日期位置与秒针', link: '/brands/patek-philippe/comparisons/nautilus-ladies-7010-7118' },
                { text: '5712 / 5726 / 5740 · 月相与小盘布局', link: '/brands/patek-philippe/comparisons/nautilus-5712-5726-5740' },
                { text: '5167 / 5168 · 尺寸、表耳与胶带', link: '/brands/patek-philippe/comparisons/aquanaut-5167-5168' },
                { text: '5067 / 5068 / 5069 · 表耳镶嵌', link: '/brands/patek-philippe/comparisons/aquanaut-luce-5067-5068-5069' },
                { text: '5267 / 5268 / 5269 · 数字 3 与昼夜窗', link: '/brands/patek-philippe/comparisons/aquanaut-luce-5267-5268-5269' },
                { text: '5164 / 5261 / 5968 · 手雷的三种复杂功能', link: '/brands/patek-philippe/comparisons/aquanaut-5164-5261-5968' },
                { text: '5821 / 7128 · 方壳尺寸与链带', link: '/brands/patek-philippe/comparisons/cubitus-5821-7128' },
                { text: '5821 / 7128 / 5822 · 瞬跳大日历', link: '/brands/patek-philippe/comparisons/cubitus-5821-7128-5822' },
                { text: '5164 / 5269 / 5990 · 跨系列两地时', link: '/brands/patek-philippe/comparisons/travel-time-5164-5269-5990' }
              ]
            },
            {
              text: '二手收售实务',
              collapsed: true,
              items: trade
            }
          ]
        },
        {
          text: '理查米尔',
          collapsed: true,
          items: [
            {
              text: '基础必修',
              collapsed: true,
              items: [...course('richard-mille').basics, course('richard-mille').exam]
            },
            {text:'二手收售实务', collapsed:true, items:course('richard-mille').trade
            },
            {
              text: '07 系列（女装主力与运动）',
              collapsed: true,
              items: [
                { text: 'RM 07-01 · 现代女装核心霸主', link: '/brands/richard-mille/07/rm-07-01' },
                { text: 'RM 07-04 · 36克女性超轻运动', link: '/brands/richard-mille/07/rm-07-04' }
              ]
            },
            {
              text: '11 系列（大号飞返年历）',
              collapsed: true,
              items: [
                { text: 'RM 011 · 初代飞返年历开山款', link: '/brands/richard-mille/11/rm-011' },
                { text: 'RM 11-03 · 空气动力学棱角主力', link: '/brands/richard-mille/11/rm-11-03' },
                { text: 'RM 11-05 · Cermet 金属陶瓷 GMT', link: '/brands/richard-mille/11/rm-11-05' }
              ]
            },
            {
              text: '35 系列（纳达尔运动线）',
              collapsed: true,
              items: [
                { text: 'RM 035 · 初代镁铝手动小牛', link: '/brands/richard-mille/35/rm-035' },
                { text: 'RM 35-01 · Carbon TPT 手动款', link: '/brands/richard-mille/35/rm-35-01' },
                { text: 'RM 35-02 · 首款自动上链纳达尔', link: '/brands/richard-mille/35/rm-35-02' },
                { text: 'RM 35-03 · 专利蝶形摆陀旗舰', link: '/brands/richard-mille/35/rm-35-03' }
              ]
            },
            {
              text: '55 系列（巴巴·沃森传奇）',
              collapsed: true,
              items: [
                { text: 'RM 055 · ATZ 白陶瓷手动硬通货', link: '/brands/richard-mille/55/rm-055' }
              ]
            },
            {
              text: '61 系列（布雷克非对称运动）',
              collapsed: true,
              items: [
                { text: 'RM 61-01 · 布雷克非对称手动款', link: '/brands/richard-mille/61/rm-61-01' }
              ]
            },
            {
              text: '65 系列（高振频追针旗舰）',
              collapsed: true,
              items: [
                { text: 'RM 65-01 · 5Hz 自动双秒追针', link: '/brands/richard-mille/65/rm-65-01' }
              ]
            },
            {
              text: '67 系列（超薄酒桶双生花）',
              collapsed: true,
              items: [
                { text: 'RM 67-01 · 7.75mm 都市超薄', link: '/brands/richard-mille/67/rm-67-01' },
                { text: 'RM 67-02 · 32克极致运动超轻', link: '/brands/richard-mille/67/rm-67-02' }
              ]
            },
            {
              text: '72 系列（自产飞返标杆）',
              collapsed: true,
              items: [
                { text: 'RM 72-01 · 全自产摆动齿轮飞返', link: '/brands/richard-mille/72/rm-72-01' }
              ]
            },
            {
              text: '关联型号与对比记忆',
              collapsed: true,
              items: [
                { text: '看图识表总纲（15款定位器）', link: '/brands/richard-mille/comparisons/' },
                { text: '系列对照与盲认', link: '/brands/richard-mille/comparisons/series' },
                { text: '07-01 / 07-04 · 饰片与选择键', link: '/brands/richard-mille/comparisons/07-rm-07-01-vs-07-04' },
                { text: '011 / 11-03 / 11-05 · 按把与 GMT', link: '/brands/richard-mille/comparisons/11-rm-011-vs-11-03-vs-11-05' },
                { text: '35 系列 · 四款演进时间线', link: '/brands/richard-mille/comparisons/35-timeline' },
                { text: '035 / 35-01 · 手动款的表圈与底盖', link: '/brands/richard-mille/comparisons/35-manual-rm-035-vs-35-01' },
                { text: '35-01 / 35-02 · 黑碳款如何区分', link: '/brands/richard-mille/comparisons/35-carbon-rm-35-01-vs-35-02' },
                { text: '35-02 / 35-03 · 两种自动摆陀', link: '/brands/richard-mille/comparisons/35-auto-rm-35-02-vs-35-03' },
                { text: '67-01 / 67-02 · 日期与彩绘桥板', link: '/brands/richard-mille/comparisons/67-rm-67-01-vs-67-02' },
                { text: '055 / 61-01 / 35 · 镂空三针', link: '/brands/richard-mille/comparisons/skeleton-rm-055-vs-35-series' },
                { text: '11-03 / 72-01 / 65-01 · 飞返与追针', link: '/brands/richard-mille/comparisons/chrono-rm-11-03-vs-72-01-vs-65-01' }
              ]
            }
          ]
        },
        {
          text: '劳力士',
          collapsed: true,
          items: [
            {
              text: '基础必修',
              collapsed: true,
              items: [...course('rolex').basics, course('rolex').exam]
            },
            {text:'二手收售实务', collapsed:true, items:course('rolex').trade
            },
            {
              text: '宇宙计型迪通拿（Daytona）',
              collapsed: true,
              items: [
                { text: '116500LN · 老款钢壳熊猫/黑钢迪', link: '/brands/rolex/daytona/116500ln' },
                { text: '126500LN · 新款金属包边钢迪', link: '/brands/rolex/daytona/126500ln' },
                { text: '116515LN · 老款玫瑰金胶带迪', link: '/brands/rolex/daytona/116515ln' },
                { text: '116518LN · 老款黄金胶带迪（余文乐）', link: '/brands/rolex/daytona/116518ln' },
                { text: '126518LN · 新款黄金包边胶带迪', link: '/brands/rolex/daytona/126518ln' },
                { text: '116505 · 老款全玫瑰金链带迪', link: '/brands/rolex/daytona/116505' },
                { text: '116508 · 老款全黄金迪（绿金迪）', link: '/brands/rolex/daytona/116508' },
                { text: '126505 · 新款全玫瑰金链带迪', link: '/brands/rolex/daytona/126505' },
                { text: '126508 · 新款全黄金链带迪', link: '/brands/rolex/daytona/126508' },
                { text: '126506 · 新款 950 铂金透底冰蓝迪', link: '/brands/rolex/daytona/126506' },
                { text: '116595RBOW · 玫瑰金原厂彩虹迪', link: '/brands/rolex/daytona/116595rbow' },
                { text: '126599RBOW · 新款白金原厂彩虹迪', link: '/brands/rolex/daytona/126599rbow' }
              ]
            },
            {
              text: '星期日历型（Day-Date）',
              collapsed: true,
              items: [
                { text: '128238 · 36mm 黄金狗牙圈元首表', link: '/brands/rolex/day-date/128238' },
                { text: '228238 · 40mm 黄金狗牙圈元首表', link: '/brands/rolex/day-date/228238' }
              ]
            },
            {
              text: '日志型（Datejust）',
              collapsed: true,
              items: [
                { text: '126334 · 41mm 白金钢狗牙圈爆款', link: '/brands/rolex/datejust/126334' }
              ]
            },
            {
              text: '潜航者型（Submariner）',
              collapsed: true,
              items: [
                { text: '126610LN · 41mm 有历黑水鬼', link: '/brands/rolex/submariner/126610ln' },
                { text: '126610LV · 41mm 星巴克绿水鬼', link: '/brands/rolex/submariner/126610lv' }
              ]
            },
            {
              text: '格林尼治型 II（GMT-Master II）',
              collapsed: true,
              items: [
                { text: '126710BLRO · 钢款红蓝百事圈', link: '/brands/rolex/gmt-master-ii/126710blro' },
                { text: '126710BLNR · 钢款蓝黑国米圈', link: '/brands/rolex/gmt-master-ii/126710blnr' },
                { text: '126710GRNR · 钢款灰黑皮蛋圈', link: '/brands/rolex/gmt-master-ii/126710grnr' },
                { text: '126711CHNR · 玫瑰金钢间金沙士圈', link: '/brands/rolex/gmt-master-ii/126711chnr' },
                { text: '126715CHNR · 全玫瑰金沙士圈', link: '/brands/rolex/gmt-master-ii/126715chnr' },
                { text: '126720VTNR · 左冠绿黑雪碧圈', link: '/brands/rolex/gmt-master-ii/126720vtnr' }
              ]
            },
            {
              text: '游艇名仕型（Yacht-Master）',
              collapsed: true,
              items: [
                { text: '126655 · 40mm 玫瑰金哑光陶圈胶带', link: '/brands/rolex/yacht-master/126655' }
              ]
            },
            {
              text: '关联型号与对比记忆',
              collapsed: true,
              items: [
                { text: '看图识表与练习 · 24 款', link: '/brands/rolex/comparisons/' },
                { text: '系列对照与盲认', link: '/brands/rolex/comparisons/series' },
                { text: '116500LN / 126500LN · 两代钢迪', link: '/brands/rolex/comparisons/daytona-steel-116500ln-vs-126500ln' },
                { text: '胶带迪 · 金色、端件与外圈', link: '/brands/rolex/comparisons/daytona-oysterflex-116515ln-116518ln-vs-126518ln' },
                { text: '贵金属迪通拿 · 五款看圈口和盘色', link: '/brands/rolex/comparisons/daytona-precious-116505-116508-vs-126505-126508-126506' },
                { text: '116508 / 126508 · 两代绿金迪', link: '/brands/rolex/comparisons/daytona-green-116508-126508' },
                { text: '彩虹迪 · 玫瑰金与白色黄金', link: '/brands/rolex/comparisons/daytona-rainbow-116595rbow-vs-126599rbow' },
                { text: '128238 / 228238 · 星期日历型 36 与 40', link: '/brands/rolex/comparisons/day-date-128238-vs-228238' },
                { text: '三角坑纹圈 · 日志型与星期日历型', link: '/brands/rolex/comparisons/fluted-dress-datejust-126334-vs-day-date' },
                { text: '126610LN / 126610LV · 黑圈与绿圈', link: '/brands/rolex/comparisons/submariner-126610ln-126610lv' },
                { text: '黑色分钟圈 · 潜航者与游艇名仕', link: '/brands/rolex/comparisons/submariner-126610ln-yacht-master-126655' },
                { text: '旋转外圈 · 潜航者、格林尼治与游艇', link: '/brands/rolex/comparisons/rotating-bezel-submariner-vs-gmt-vs-yacht-master' },
                { text: 'GMT-Master II · 六款圈色、表冠与表链', link: '/brands/rolex/comparisons/gmt-master-ii-six-models-matrix' },
                { text: '沙士圈 · 间金与全金', link: '/brands/rolex/comparisons/gmt-126711chnr-126715chnr' }
              ]
            }
          ]
        },
        {
          text: '爱彼',
          collapsed: true,
          items: [
            {
              text: '基础必修',
              collapsed: true,
              items: [...course('audemars-piguet').basics, course('audemars-piguet').exam]
            },
            {text:'二手收售实务', collapsed:true, items:course('audemars-piguet').trade
            },
            {
              text: '皇家橡树（Royal Oak）',
              collapsed: true,
              items: [
                { text: '15202 · 39mm 初代血统 Jumbo 超薄', link: '/brands/audemars-piguet/royal-oak/15202' },
                { text: '16202 · 39mm 50周年换代 Jumbo 超薄', link: '/brands/audemars-piguet/royal-oak/16202' },
                { text: '15500 · 41mm 上一代自动大三针', link: '/brands/audemars-piguet/royal-oak/15500' },
                { text: '15510 · 41mm 现行自动大三针主力', link: '/brands/audemars-piguet/royal-oak/15510' },
                { text: '15407 · 41mm 金属/霜金双摆轮镂空', link: '/brands/audemars-piguet/royal-oak/15407' },
                { text: '15416 · 41mm 全陶瓷双摆轮镂空', link: '/brands/audemars-piguet/royal-oak/15416' },
                { text: '26331 · 41mm 纤薄密底熊猫计时', link: '/brands/audemars-piguet/royal-oak/26331' },
                { text: '26239 · 41mm 过渡款一体飞返计时', link: '/brands/audemars-piguet/royal-oak/26239' },
                { text: '26240 · 41mm 现行一体飞返计时主力', link: '/brands/audemars-piguet/royal-oak/26240' },
                { text: '15550 · 37mm 男女通吃光圈自动', link: '/brands/audemars-piguet/royal-oak/15550' },
                { text: '15551 · 37mm 原厂 40 钻圈自动', link: '/brands/audemars-piguet/royal-oak/15551' },
                { text: '77350 · 34mm 全陶瓷配玫瑰金螺丝', link: '/brands/audemars-piguet/royal-oak/77350' },
                { text: '77451 · 34mm 原厂 40 钻圈女装自动', link: '/brands/audemars-piguet/royal-oak/77451' },
                { text: '67650 · 33mm 纤薄双针女装石英', link: '/brands/audemars-piguet/royal-oak/67650' }
              ]
            },
            {
              text: '皇家橡树离岸型（Offshore）',
              collapsed: true,
              items: [
                { text: '15720 · 42mm 专业潜水表 Diver', link: '/brands/audemars-piguet/royal-oak-offshore/15720' },
                { text: '26238 · 42mm 纵三眼一体飞返计时', link: '/brands/audemars-piguet/royal-oak-offshore/26238' },
                { text: '26231 · 37mm 原厂 32 大钻圈胶带计时', link: '/brands/audemars-piguet/royal-oak-offshore/26231' }
              ]
            },
            {
              text: '关联型号与对比记忆',
              collapsed: true,
              items: [
                { text: '看图识表总纲（17款定位器）', link: '/brands/audemars-piguet/comparisons/' },
                { text: '系列对照与盲认', link: '/brands/audemars-piguet/comparisons/series' },
                { text: '15202 vs 16202 · Jumbo 超薄双针两代', link: '/brands/audemars-piguet/comparisons/royal-oak-jumbo-15202-vs-16202' },
                { text: '15500 vs 15510 · 41mm 自动大三针断代', link: '/brands/audemars-piguet/comparisons/royal-oak-41-selfwinding-15500-vs-15510' },
                { text: '15407 vs 15416 · 同轴双摆轮金属与全陶瓷', link: '/brands/audemars-piguet/comparisons/royal-oak-openworked-15407-vs-15416' },
                { text: '26331 vs 26239 vs 26240 · 41mm 计时三代', link: '/brands/audemars-piguet/comparisons/royal-oak-chrono-26331-vs-26239-vs-26240' },
                { text: '33/34/37mm 矩阵 · 石英与原厂钻圈防错价', link: '/brands/audemars-piguet/comparisons/royal-oak-mid-ladies-15550-15551-77350-77451-67650' },
                { text: '离岸型 · 双冠潜水、纵排与横排计时', link: '/brands/audemars-piguet/comparisons/royal-oak-vs-offshore-15720-26238-26231' },
                { text: '15550 / 15551 · 同尺寸的素圈与钻圈', link: '/brands/audemars-piguet/comparisons/royal-oak-37-15550-vs-15551' },
                { text: '三款钻圈 · 先数钻石还是先量表径', link: '/brands/audemars-piguet/comparisons/diamond-bezels-15551-77451-26231' },
                { text: '15510 / 15550 · 41 与 37 毫米大三针', link: '/brands/audemars-piguet/comparisons/selfwinding-15510-vs-15550' },
                { text: '双针有历 · 石英与两代超薄机械', link: '/brands/audemars-piguet/comparisons/two-hands-67650-15202-16202' },
                { text: '26240 / 26238 · 飞返计时横排与纵排', link: '/brands/audemars-piguet/comparisons/flyback-26240-vs-26238' },
                { text: '26331 / 26231 · 同用 2385 的两款计时', link: '/brands/audemars-piguet/comparisons/calibre-2385-26331-vs-26231' }
              ]
            }
          ]
        }
        ]
      }
    ],

    outline: {
      level: [2, 4],
      label: '本页目录'
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Shanghai',
        forceLocale: true
      }
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    sidebarMenuLabel: '知识目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换至浅色模式',
    darkModeSwitchTitle: '切换至深色模式',

    notFound: {
      title: '未找到该页面',
      quote: '访问的链接不存在或尚未整理发布，可从左侧目录或首页继续查阅。',
      linkLabel: '返回知识库介绍',
      linkText: '返回知识库介绍'
    },

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text: string) => {
              const normalized = text.toLowerCase()
              const tokens: string[] = []
              // 提取英文、数字型号及带连字符/斜杠/圆点的编号（如 5711/1a、rm055、15510st.oo.1320st.01）
              const asciiMatches = normalized.match(/[a-z0-9]+(?:[/.-][a-z0-9]+)*/g)
              if (asciiMatches) {
                for (const m of asciiMatches) {
                  tokens.push(m)
                  if (m.includes('/') || m.includes('-') || m.includes('.')) {
                    tokens.push(...m.split(/[/.-]/).filter(Boolean))
                  }
                }
              }
              // 提取中文单字与相邻双字词组，兼顾短词与连续中文语句检索
              const cjkBlocks = normalized.match(/[\u4e00-\u9fff]+/g)
              if (cjkBlocks) {
                for (const block of cjkBlocks) {
                  const chars = Array.from(block)
                  for (let i = 0; i < chars.length; i++) {
                    tokens.push(chars[i])
                    if (i < chars.length - 1) {
                      tokens.push(chars[i] + chars[i + 1])
                    }
                  }
                }
              }
              return tokens
            }
          },
          searchOptions: {
            fuzzy: 0.1,
            prefix: true,
            combineWith: 'AND',
            boost: {
              title: 4,
              titles: 2,
              text: 1
            }
          }
        },
        translations: {
          button: {
            buttonText: '搜索知识库',
            buttonAriaLabel: '搜索知识库'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清空查询',
            backButtonTitle: '关闭搜索',
            noResultsText: '未找到匹配的知识内容',
            footer: {
              selectText: '进入章节',
              selectKeyAriaLabel: '回车确认',
              navigateText: '上下切换',
              navigateUpKeyAriaLabel: '向上箭头',
              navigateDownKeyAriaLabel: '向下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc 键'
            }
          }
        }
      }
    }
  }
})
