<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from '../StudyPanel.vue'

type StageKey = 'supply' | 'primary' | 'secondary' | 'aftersales'

interface BrandEco {
  id: string
  name: string
  en: string
  role: string
  ownership: string
  scale: string
  image: string
  alt: string
  links: { label: string; to: string }[]
  stages: Record<StageKey, { headline: string; summary: string; points: string[] }>
}

const stages: { key: StageKey; step: string; label: string; chapter: string; chapterLabel: string }[] = [
  { key: 'supply', step: '①', label: '生产供给', chapter: '/general/ecosystem/primary-market', chapterLabel: '深入：产能与稀缺成因 →' },
  { key: 'primary', step: '②', label: '一级渠道', chapter: '/general/ecosystem/primary-market', chapterLabel: '深入：一级渠道与配额博弈 →' },
  { key: 'secondary', step: '③', label: '二级流转', chapter: '/general/ecosystem/secondary-market', chapterLabel: '深入：二级生态与定价体系 →' },
  { key: 'aftersales', step: '④', label: '售后闭环', chapter: '/general/ecosystem/after-sales', chapterLabel: '深入：保修与售后闭环 →' }
]

const brands: BrandEco[] = [
  {
    id: 'pp',
    name: '百达翡丽',
    en: 'Patek Philippe',
    role: '核心重点 · 传统顶奢与收藏标杆',
    ownership: '日内瓦独立家族企业（斯登家族）',
    scale: '年产约数万枚级（克制控量）',
    image: '/images/general/ecosystem/patek-philippe-geneva-salon.jpg',
    alt: '百达翡丽日内瓦沙龙建筑外立面',
    links: [
      { label: '品牌历史与系列', to: '/brands/patek-philippe/' },
      { label: '出生纸与保修政策', to: '/brands/patek-philippe/warranty-evolution' },
      { label: '百达翡丽收表实务', to: '/brands/patek-philippe/trade-condition' }
    ],
    stages: {
      supply: {
        headline: '手工工时 + PP 印记双约束',
        summary: '高度垂直自产，复杂机芯手工倒角、珐琅与调校周期长，年产量长期克制。',
        points: ['复杂功能与珍稀手工艺款单枚周期数月起步', '严格执行百达翡丽印记整表品控与终生修缮承诺']
      },
      primary: {
        headline: '三大直营沙龙 + 精选合作网点收缩',
        summary: '全球仅日内瓦、巴黎、伦敦三家直营沙龙；上海/北京源邸为合作旗舰，近年持续精简传统 AD。',
        points: ['热门运动款（鹦鹉螺/手雷）与超复杂申请款（Application Piece）审核极严', '纽约蒂芙尼（Tiffany & Co.）双签零售合作构成顶级稀缺符号']
      },
      secondary: {
        headline: '高客单收藏核心，不做官方 CPO 零售',
        summary: '停产经典与稀有复杂款高度依赖专业二手表商与 Phillips、佳士得等国际拍卖行定价。',
        points: ['原装出生纸（Certificate of Origin）与未重抛壳型对估值影响极大', '常规正装与热门运动款二级分化显著，高客单款常见寄售或定向寻货']
      },
      aftersales: {
        headline: '2024 年 5 月起五年质保 + 历史档案摘录',
        summary: '支持自 1839 年起全历史古董修复；不补发出生纸，满 10 年可申官方档案摘录。',
        points: ['档案摘录仅作历史生产销售誊录，不可替代原始出生纸', '老款与珍稀表款送官服须提前沟通配件保留原则']
      }
    }
  },
  {
    id: 'rm',
    name: '理查米尔',
    en: 'Richard Mille',
    role: '核心重点 · 先锋材质与圈层顶奢',
    ownership: '瑞士独立运营超高端先锋品牌',
    scale: '年产约五千余枚级（极度稀缺）',
    image: '/images/general/ecosystem/richard-mille-rm030.jpg',
    alt: '理查米尔 RM 030 自动上链腕表实拍',
    links: [
      { label: '品牌历史与系列', to: '/brands/richard-mille/' },
      { label: '保修纸与数字建档', to: '/brands/richard-mille/warranty-evolution' },
      { label: '理查米尔收表实务', to: '/brands/richard-mille/trade-condition' }
    ],
    stages: {
      supply: {
        headline: '极低年产量 + 高废品率特种加工',
        summary: '深度协作顶尖机芯伙伴与自建高难度壳体产线，TPT 复合层压、陶瓷与蓝宝石加工耗时极长。',
        points: ['三片式双曲面酒桶壳需两百余道精密铣削与手工修整', '全球年产出仅数千枚级别，单款限量与联名属性极强']
      },
      primary: {
        headline: '全球全面单一品牌精品店（Mono-brand）',
        summary: '撤出传统多品牌表行，通过直营与区域独家战略伙伴精品店高度集中管控客户名单与分配。',
        points: ['新客多需从常规款建立建档记录，核心运动与限量款配额极难获取', '严格管控配件外流与客户转卖行为']
      },
      secondary: {
        headline: '专业二手商 + 官方授权二手体系并行',
        summary: '官方已布局 Westime、Ninety、NX One、Value of Time 等授权二手专卖（附 24 个月国际保修），但货源主力仍在专业二级市场。',
        points: ['单只交易额极高，对保修凭证、数字建档与壳体防“改碳/后钻”核验极其苛刻', '热门主力款流动性高于超复杂限量款，高客单孤品多依赖全球同行调货或寄售']
      },
      aftersales: {
        headline: '高度绑定官方维修体系与专用工装',
        summary: '大量表款采用五级钛花键螺丝与高度镂空结构，对专用扭力工具、装配工艺和原厂配件要求极高。',
        points: ['常见 3+2 与附条件五年保修，须结合原件条款、服务册或区块链数字护照（含防报失与链上过户）核对', '私自拆修极易造成花键螺丝损伤或 TPT/陶瓷崩角，维修成本极高']
      }
    }
  },
  {
    id: 'rolex',
    name: '劳力士',
    en: 'Rolex',
    role: '流通基石 · 硬通货与行情基准',
    ownership: '汉斯·威尔斯多夫基金会持有',
    scale: '年产百万枚量级（规模与控量平衡）',
    image: '/images/general/ecosystem/rolex-boutique-ad.jpg',
    alt: '劳力士授权经销商专柜内部陈列',
    links: [
      { label: '品牌历史与系列', to: '/brands/rolex/' },
      { label: '历代保卡与白牌', to: '/brands/rolex/warranty-evolution' },
      { label: '劳力士收表实务', to: '/brands/rolex/trade-condition' }
    ],
    stages: {
      supply: {
        headline: '高度垂直整合的工业精密天花板',
        summary: '自建贵金属铸造、陶瓷烧结与机芯产线，百万级产出下仍保持极高一致性与整表 -2/+2 秒标准。',
        points: ['面对全球庞大消费基数，热门钢壳运动款与特殊盘迪通拿仍长期供需紧平衡', '标准化程度高，是新人建立材质、成色与价格认知的最佳基准']
      },
      primary: {
        headline: '庞大授权经销商（AD）网络 + 宣布收购宝齐莱',
        summary: '以全球特约零售商为核心阵地，持续优化网点质量，并于 2023 年 8 月宣布收购宝齐莱（保持独立运营）。',
        points: ['热门款实行登记排队与长期客户优先分配，冷热款冷热不均', '近年多地推行激活保卡、撕膜交付等防倒卖措施']
      },
      secondary: {
        headline: '二级成交体量最大，RCPO 官方二手入局',
        summary: '价格透明度最高、变现速度最快；2022 年底起依托 AD 体系推出官方二手认证计划（RCPO，表龄至少两年）。',
        points: ['常规热门款多采用现金买断快周转，单只毛利率低于顶奢低频款', 'RCPO 附两年官方国际保证，同等条件下零售报价往往包含一定认证与质保溢价']
      },
      aftersales: {
        headline: '五年国际保证 + 全球标准化劳服（RSC）',
        summary: '全球服务中心网点完善、流程标准化程度高，走时与防水兜底能力强。',
        points: ['2020 年起光面深绿 NFC 卡与 2026 年中起雾面木纹深绿卡均可感应跳官网，但跳页与绿吊牌扫码均不能独立证真', '官方保养对后镶钻、后改盘及非原装配件极为严格，可能拒修或要求换回原厂件']
      }
    }
  },
  {
    id: 'ap',
    name: '爱彼',
    en: 'Audemars Piguet',
    role: '补充关注 · 一体式豪华运动代表',
    ownership: '汝拉山谷创始家族独立经营',
    scale: '年产约五万枚级（聚焦核心系列）',
    image: '/images/brands/audemars-piguet/overview/ap-royal-oak-26240st-blue.jpg',
    alt: '爱彼皇家橡树 26240ST 蓝盘飞返计时实拍',
    links: [
      { label: '品牌历史与系列', to: '/brands/audemars-piguet/' },
      { label: '保卡、Hi-Care 与 AP Coverage', to: '/brands/audemars-piguet/warranty-evolution' },
      { label: '爱彼收表实务', to: '/brands/audemars-piguet/trade-condition' }
    ],
    stages: {
      supply: {
        headline: '传统手工修饰 + 聚焦皇家橡树家族',
        summary: '以八角拉丝倒角表壳与格纹盘闻名，整体产量克制，核心热款高度集中在皇家橡树与离岸型。',
        points: ['精钢、陶瓷与霜金等热门运动表壳拉丝倒角工时要求极高', 'CODE 11.59 等圆形线在一二级市场的表现与皇家橡树差异明显']
      },
      primary: {
        headline: '几乎全面撤出传统 AD，转向精品店与 AP House',
        summary: '四大品牌中直营化转型最彻底之一，通过直营精品店与私密会所式 AP House 直接触达藏家。',
        points: ['新客多需从常规款或离岸型/CODE 11.59 建立档案，逐步解锁皇家橡树核心配额', '数字账户绑定与阶段性发卡管理显著提高了倒卖门槛']
      },
      secondary: {
        headline: '围绕皇家橡树与离岸型流通，推出官方认证二手平台',
        summary: '皇家橡树热门尺寸与镂空/陶瓷款关注度高，品牌亦已在部分市场推出官方认证二手交易平台 The Watch Keepers。',
        points: ['八角表圈棱线与正面嵌入式六角螺栓极怕粗暴抛光与外行硬拧', '二级收表必须严核原厂钻圈与后镶钻、序列号与保修号两套编码']
      },
      aftersales: {
        headline: '五年质保（直营自动 / Hi-Care 延保）+ AP Coverage',
        summary: '基础保修 2 年，直营渠道购入可自动延至 5 年，其他授权渠道可在原购两年内申请延保；AP Coverage 为独立两年专项保障。',
        points: ['AP Coverage 覆盖入室盗窃、抢劫及功能性损坏，转手须另核新表主适用状态与是否报失', '涉及双摆轮镂空、全陶瓷壳与飞返机芯故障优先走官方售后']
      }
    }
  }
]

const viewMode = ref<'brand' | 'stage'>('brand')
const brandIndex = ref(0)
const stageIndex = ref(0)

const activeBrand = computed(() => brands[brandIndex.value])
const activeStage = computed(() => stages[stageIndex.value])
</script>

<template>
  <StudyPanel title="四品牌全生命周期生态对照台" v-slot="{ expanded, expand }">
    <section class="eco-lab" aria-label="四品牌全生命周期生态对照台">
      <div class="eco-bar">
        <div class="eco-modes" role="group" aria-label="切换浏览维度">
          <button type="button" :aria-pressed="viewMode === 'brand'" @click="viewMode = 'brand'">按品牌看全链路</button>
          <button type="button" :aria-pressed="viewMode === 'stage'" @click="viewMode = 'stage'">按环节横比四品牌</button>
        </div>
        <button v-if="!expanded" type="button" class="study-expand" @click="expand">展开对照 ↗</button>
      </div>

      <template v-if="viewMode === 'brand'">
        <div class="eco-tabs" role="group" aria-label="选择品牌">
          <button
            v-for="(b, i) in brands"
            :key="b.id"
            type="button"
            :aria-pressed="brandIndex === i"
            @click="brandIndex = i"
          >
            {{ b.name }}
          </button>
        </div>

        <div class="eco-hero" aria-live="polite">
          <div class="eco-thumb">
            <img :src="withBase(activeBrand.image)" :alt="activeBrand.alt" loading="lazy" />
          </div>
          <div class="eco-meta">
            <div class="eco-role">{{ activeBrand.role }}</div>
            <strong>{{ activeBrand.name }}（{{ activeBrand.en }}）</strong>
            <div class="eco-facts">
              <span><b>产权：</b>{{ activeBrand.ownership }}</span>
              <span><b>量级：</b>{{ activeBrand.scale }}</span>
            </div>
            <div class="eco-links">
              <a v-for="l in activeBrand.links" :key="l.to" :href="withBase(l.to)">{{ l.label }} →</a>
            </div>
          </div>
        </div>

        <div class="eco-grid">
          <article v-for="s in stages" :key="s.key" class="eco-card">
            <div class="eco-card-head">
              <span class="eco-step">{{ s.step }} {{ s.label }}</span>
              <b>{{ activeBrand.stages[s.key].headline }}</b>
            </div>
            <p>{{ activeBrand.stages[s.key].summary }}</p>
            <ul>
              <li v-for="p in activeBrand.stages[s.key].points" :key="p">{{ p }}</li>
            </ul>
            <a class="eco-more" :href="withBase(s.chapter)">{{ s.chapterLabel }}</a>
          </article>
        </div>
      </template>

      <template v-else>
        <div class="eco-tabs" role="group" aria-label="选择生态环节">
          <button
            v-for="(s, i) in stages"
            :key="s.key"
            type="button"
            :aria-pressed="stageIndex === i"
            @click="stageIndex = i"
          >
            {{ s.step }} {{ s.label }}
          </button>
        </div>

        <div class="eco-stage-bar" aria-live="polite">
          <span>当前横向对比：<strong>{{ activeStage.step }} {{ activeStage.label }}</strong></span>
          <a :href="withBase(activeStage.chapter)">{{ activeStage.chapterLabel }}</a>
        </div>

        <div class="eco-grid">
          <article v-for="b in brands" :key="b.id" class="eco-card">
            <div class="eco-card-head">
              <span class="eco-step">{{ b.name }} · {{ b.scale }}</span>
              <b>{{ b.stages[activeStage.key].headline }}</b>
            </div>
            <p>{{ b.stages[activeStage.key].summary }}</p>
            <ul>
              <li v-for="p in b.stages[activeStage.key].points" :key="p">{{ p }}</li>
            </ul>
            <a class="eco-more" :href="withBase(b.links[2].to)">进入{{ b.name }}收表实务 →</a>
          </article>
        </div>
      </template>
    </section>
  </StudyPanel>
</template>

<style scoped>
.eco-lab {
  container-type: inline-size;
  margin: 18px 0;
  padding: clamp(12px, 2vw, 22px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  font-size: var(--reading-font-size, 16px);
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.eco-lab button {
  min-height: 44px;
  font: inherit;
  border-radius: 10px;
  color: var(--vp-c-text-2);
  touch-action: manipulation;
  transition: background 0.15s, color 0.15s;
}
.eco-lab button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.eco-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}
.eco-modes,
.eco-tabs {
  display: flex;
  gap: 4px;
  padding: 3px;
  border-radius: 11px;
  background: var(--vp-c-bg-soft);
}
.eco-modes {
  flex: 1;
  background: none;
  padding: 0;
}
.eco-modes button,
.eco-tabs button {
  flex: 1;
  padding: 6px 8px;
  line-height: 1.35;
  font-size: 0.92em;
}
.eco-modes button {
  background: var(--vp-c-bg-soft);
  font-weight: 600;
}
.eco-modes button[aria-pressed='true'] {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}
.eco-tabs button[aria-pressed='true'] {
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  box-shadow: 0 1px 4px #0001;
  font-weight: 600;
}
.eco-hero {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  gap: 14px;
  align-items: center;
  margin: 14px 0;
  padding: 12px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.eco-thumb {
  aspect-ratio: 4 / 3;
  border-radius: 9px;
  overflow: hidden;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}
.eco-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin: 0;
}
.eco-role {
  font-size: 0.86em;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.eco-meta strong {
  display: block;
  font-size: 1.08em;
  margin: 2px 0 6px;
}
.eco-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  font-size: 0.9em;
  color: var(--vp-c-text-2);
}
.eco-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 8px;
  font-size: 0.88em;
}
.eco-stage-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 14px 0;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  font-size: 0.94em;
}
.eco-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.eco-card {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}
.eco-card-head {
  margin-bottom: 8px;
}
.eco-step {
  display: block;
  font-size: 0.84em;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  margin-bottom: 2px;
}
.eco-card-head b {
  display: block;
  font-size: 1em;
  color: var(--vp-c-text-1);
}
.eco-card p {
  margin: 0 0 8px;
  font-size: 0.93em;
  color: var(--vp-c-text-2);
}
.eco-card ul {
  margin: 0 0 10px;
  padding-left: 1.15em;
  font-size: 0.9em;
  color: var(--vp-c-text-1);
}
.eco-card li {
  margin: 4px 0;
}
.eco-more {
  margin-top: auto;
  font-size: 0.88em;
  font-weight: 500;
}
@container (max-width: 580px) {
  .eco-lab .study-expand {
    display: none;
  }
  .eco-hero {
    grid-template-columns: 1fr;
  }
  .eco-thumb {
    max-width: 240px;
  }
  .eco-grid {
    grid-template-columns: 1fr;
  }
  .eco-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container (min-width: 581px) {
  .eco-lab .study-expand {
    display: block;
    font-size: 0.88em;
    padding-inline: 12px;
    background: var(--vp-c-bg-soft);
  }
}
</style>
