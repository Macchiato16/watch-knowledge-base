<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from '../StudyPanel.vue'

type CategoryId = 'steel-hot' | 'haute-complication' | 'rm-composite'
type PaperState = 'full' | 'extract' | 'watch-only'
type CaseState = 'unpolished' | 'factory-polish' | 'over-polished'
type OriginalState = 'original' | 'replaced-part' | 'aftermarket'
type TitleState = 'clean' | 'card-held' | 'suspect'

const mode = ref<'sim' | 'quiz'>('sim')

const categories: { id: CategoryId; label: string; hint: string }[] = [
  { id: 'steel-hot', label: '热门钢款运动表', hint: '如劳力士钢迪、百达翡丽鹦鹉螺钢款、皇家橡树钢款' },
  { id: 'haute-complication', label: '顶奢复杂与收藏款', hint: '如百达翡丽年历/万年历/双签与高客单正装复杂款' },
  { id: 'rm-composite', label: '先锋复合材质运动款', hint: '如理查米尔 Carbon TPT®、陶瓷与限量运动员款' }
]

const paperOptions: { id: PaperState; label: string }[] = [
  { id: 'full', label: '大全套（原卡/出生纸齐）' },
  { id: 'extract', label: '无原卡，仅有档案或服务单' },
  { id: 'watch-only', label: '单表无卡（Watch Only）' }
]
const caseOptions: { id: CaseState; label: string }[] = [
  { id: 'unpolished', label: '原装未抛（带自然细纹）' },
  { id: 'factory-polish', label: '原厂规范轻抛' },
  { id: 'over-polished', label: '第三方大抛 / 壳缘硬伤' }
]
const originalOptions: { id: OriginalState; label: string }[] = [
  { id: 'original', label: '全原装且代际对期' },
  { id: 'replaced-part', label: '换过非对期件或副厂表带' },
  { id: 'aftermarket', label: '第三方后镶钻 / 后改盘壳' }
]
const titleOptions: { id: TitleState; label: string }[] = [
  { id: 'clean', label: '来源清晰，正常流转' },
  { id: 'card-held', label: '凭证待交付 / 数字账户待核实' },
  { id: 'suspect', label: '低价急售 / 拒核身份或疑似报失' }
]

const category = ref<CategoryId>('steel-hot')
const paper = ref<PaperState>('full')
const caseCond = ref<CaseState>('unpolished')
const originality = ref<OriginalState>('original')
const title = ref<TitleState>('clean')

const assessment = computed(() => {
  if (title.value === 'suspect') {
    return {
      tone: 'danger',
      liquidity: '立即叫停 · 严禁盲目入库',
      buyers: '不进入正常流通',
      service: '极高风险：后续可能面临送修受阻、暂扣核查与权利人追索',
      action: '一票否决：必须先完成卖家实名核验、原始购表凭证追查及失窃记录排查，无法确权一律拒收。',
      drivers: ['权属与失窃风险高于一切成色与价格因素，任何“捡漏心态”都可能带来本金全损风险。']
    }
  }

  let score = 100
  const drivers: string[] = []

  if (paper.value === 'extract') {
    score -= category.value === 'steel-hot' ? 14 : 22
    drivers.push('档案摘录或服务单只能作为历史出厂或送修线索，不能替代原始出生纸/保卡，高端藏家敏感度明显更高。')
  } else if (paper.value === 'watch-only') {
    score -= category.value === 'steel-hot' ? 22 : 36
    drivers.push(
      category.value === 'steel-hot'
        ? '热门钢款单表仍具一定实用接盘人群，但相比大全套流通速度与估值明显打折。'
        : '百达翡丽高阶复杂款与理查米尔一旦缺失原始证书/保修纸，二级信任成本激增，接受度与估值折损幅度显著大于常规劳力士。'
    )
  }

  if (caseCond.value === 'factory-polish') {
    score -= category.value === 'haute-complication' ? 10 : 6
    drivers.push('原厂规范保养轻抛保留了基础壳形，但对追求“未动过”的资深藏家而言，仍略逊于原装未抛状态。')
  } else if (caseCond.value === 'over-polished') {
    score -= category.value === 'rm-composite' ? 35 : 28
    drivers.push(
      category.value === 'rm-composite'
        ? 'TPT 壳体分层、陶瓷崩角通常无法靠普通抛光恢复，可能需要高价更换受损部件；花键螺丝损伤还须检查螺纹与安装位。'
        : '原厂倒角磨圆、壳形棱线模糊、表耳变瘦或印记磨浅属于不可逆骨相毁损，远比自然佩戴细纹更伤估值。'
    )
  }

  if (originality.value === 'replaced-part') {
    score -= 22
    drivers.push('非对期盘针、副厂表带或无单据换件会拉低收藏属性，必须在交接单逐项列明并核验原件去向。')
  } else if (originality.value === 'aftermarket') {
    score -= 48
    drivers.push('后改与后钻会影响腕表原装性，涉及壳体加工或更换的还可能损害结构与防水性能，严禁按原装表口径报价。')
  }

  if (title.value === 'card-held') {
    score -= 18
    drivers.push('原始凭证尚未交付或数字账户信息待核实，可能影响后续核保与交割，收表前须书面明确处理方式与违约责任。')
  }

  if (!drivers.length) {
    drivers.push('当前组合属于二级市场最受认可的理想流通态：原装度清晰、附件齐备且权属干净，定价透明度最高。')
  }

  const service =
    originality.value === 'aftermarket'
      ? '高危：存在官方拒保、拒修或要求自费恢复原厂配置的风险'
      : originality.value === 'replaced-part'
        ? '需注意：送官服前须确认换件处理方案，老款还要提前核实是否影响对期旧件'
        : paper.value !== 'full'
          ? '凭证缺失：不可直接承诺官方在保，须向品牌核实付费保养及适用保修条件'
          : title.value === 'card-held'
            ? '受限：凭证未齐或数字账户未核实前，官方质保核验与交割存在不便'
            : '正常受理：可按官方保修条款核保或安排付费保养'

  if (originality.value === 'aftermarket') {
    return {
      tone: 'warn',
      liquidity: '极慢 · 受众极窄',
      buyers: '仅限明确知情并接受改装的特定买家',
      service,
      action: '谨慎评估：通常不建议常规买断压资；若承接须在合同与口头双确认“后改/后钻”事实及无官服保障。',
      drivers
    }
  }

  if (score >= 86 && paper.value === 'full') {
    return {
      tone: 'good',
      liquidity: category.value === 'steel-hot' ? '快 · 基准硬通货' : '稳健 · 顶奢主流好货',
      buyers: '自戴买家、资深藏家与同行均易接受',
      service,
      action:
        category.value === 'steel-hot'
          ? '适合买断快周转或置换，重点按实时同行成交锚点控好进货价差。'
          : '高客单好货：可结合资金周转评估买断，或采用透明抽佣寄售匹配精准买家。',
      drivers
    }
  }

  if (score >= 64) {
    return {
      tone: 'mid',
      liquidity: '中等 · 需价格让利对冲瑕疵',
      buyers: '偏重性价比的自戴买家为主，挑剔藏家易流失',
      service,
      action: '收表必须充分计提折损与潜在整备成本，交接单逐项写明缺失附件或品相缺陷，避免后续纠纷。',
      drivers
    }
  }

  return {
    tone: 'warn',
    liquidity: '较慢 · 折价幅度大且议价周期长',
    buyers: '仅吸引强价格敏感型买家或拆件/翻修渠道',
    service,
    action: '严控压资风险：优先考虑低预期寄售或审慎压价，核实完原装机芯与维修成本后再决定是否收表。',
    drivers
  }
})

interface QuizItem {
  scene: string
  question: string
  choices: string[]
  correct: number
  why: string
  link: string
  linkLabel: string
}

const quiz: QuizItem[] = [
  {
    scene: '收表报价异议',
    question: '客户发来 Chrono24 截图，显示同款挂牌价 80 万，质疑为什么我们回收价只报 65 万。最准确的解释重点是？',
    choices: [
      '直接说 Chrono24 上全都是假表，没有参考意义',
      '说明挂牌价是卖方期望售价，可能含经营成本、零售利润与议价空间且税运费还可能另计，不等于实际成交与回收价',
      '承诺先按 75 万收下，之后卖不出去再找客户退差价'
    ],
    correct: 1,
    why: '平台挂牌价是卖方期望售价，通常包含经营成本、零售利润与议价空间，跨境税费及运保费还可能另计；回收价锚定的是同行批发成交价，并需覆盖资金占用与行情回撤风险。',
    link: '/general/ecosystem/secondary-market',
    linkLabel: '回看：四层价格瀑布与挂牌价误区 →'
  },
  {
    scene: '百达翡丽附件核验',
    question: '一只 2012 年售出的百达翡丽遗失了出生纸，但客户刚从官方申请了一张“档案摘录（Extract）”。交接与定价时应如何定性？',
    choices: [
      '档案摘录只能核对历史出厂与首售记录，不能替代出生纸，仍须记为“原始出生纸未见”',
      '官方出具的档案摘录等同于补办的出生纸，可按大全套定价',
      '只要有档案摘录，说明这只表一定没有经过任何改装或换件'
    ],
    correct: 0,
    why: '百达翡丽原厂不补发出生纸；档案摘录仅誊录原厂历史档案，既不能替代出生纸，也不能独立证明腕表当前未发生后期改装。',
    link: '/general/ecosystem/after-sales',
    linkLabel: '回看：档案摘录与官方保修政策 →'
  },
  {
    scene: '劳力士保卡核验',
    question: '客户当场用手机贴近劳力士深绿卡，屏幕立刻弹出了劳力士官方网站页面，表示“这下肯定保真了”。正确判断是？',
    choices: [
      'NFC 能跳转官网说明这张卡与这只表都已通过官方实时鉴真',
      '只要是深绿卡就一定还在五年保修期内，不用看日期',
      '跳转官网不能独立证明腕表真伪，仍须核对卡面序列号与表身刻字并完成实表机芯检测'
    ],
    correct: 2,
    why: '手机感应跳页并非防伪闭环，仍需防范假卡、换芯或“真卡套假表”，且新表五年保证严格从卡背首次售出日期起算。',
    link: '/brands/rolex/warranty-evolution',
    linkLabel: '延伸：劳力士深绿卡与核保实务 →'
  },
  {
    scene: '拍卖行情解读',
    question: '某稀有百达翡丽在国际拍卖行以 100 万瑞郎“落槌（Hammer Price）”，新闻标题报道最终成交约 127 万瑞郎。这多出来的 27 万主要来自哪里？',
    choices: [
      '拍卖行代收的品牌专柜配货费',
      '买家佣金（Buyer’s Premium）等相关拍场费用',
      '原表主临时加价的运输保险费'
    ],
    correct: 1,
    why: '拍卖公开成交价通常为“落槌价 + 阶梯式买家佣金”，含佣总价常比落槌价高两成至近三成（按拍行、场次及金额分段计收）；做行情参照时必须区分落槌价、含佣总价与常规二级零售价。',
    link: '/general/ecosystem/secondary-market',
    linkLabel: '回看：顶级拍卖行在生态中的角色 →'
  },
  {
    scene: '成色与抛光评估',
    question: '同型号、同配置、附件相当的两只鹦鹉螺：A 表带有自然细小佩戴划痕但壳形与倒角保留完好；B 表翻新得毫无划痕，但八角表圈亮边已被抛圆变宽。二级市场通常更认可哪一只？',
    choices: [
      'A 表：壳形保留较好，轻微自然细纹远好于不可逆的抛垮失形',
      'B 表：只要肉眼看起来像新的一样亮，就一定卖得更贵',
      '两者价值完全一致，只需要看表盒是否齐全'
    ],
    correct: 0,
    why: '原厂倒角宽度、壳形棱线与表耳厚度一旦被过度抛光磨塌便不可逆，资深藏家与专业同行普遍奉行“宁收原装细纹，不收大抛失形”。',
    link: '/general/ecosystem/valuation-and-risk',
    linkLabel: '回看：原装度与壳型估值权重 →'
  },
  {
    scene: '老表官方保养风险',
    question: '一只早期停产的珍贵收藏级老款腕表，对期盘针自然微黄。送品牌官方服务中心保养前，最关键的注意事项是什么？',
    choices: [
      '不用沟通，直接勾选“全套外观翻新 + 换新盘针”，越新越值钱',
      '官方售后一定会免费赠送一张新的原始出生纸',
      '提前书面确认盘针、圈片及抛光方案，若因功能或安全要求需换件，先评估对收藏价值的影响再决定'
    ],
    correct: 2,
    why: '收藏级老款送修前务必与官方书面确认是否保留原件与是否抛光；若必须换件，应先评估对收藏溢价的影响再决定是否接受维修方案。',
    link: '/general/ecosystem/after-sales',
    linkLabel: '回看：二手售后的四大高频坑点 →'
  },
  {
    scene: '高客单交易模式选择',
    question: '一位客户想出让一枚行情高、单价数百万、但目标买家圈层极窄的限量理查米尔，且心理预期贴近终端零售价。哪种合作方式通常更合理？',
    choices: [
      '按终端零售价直接现金买断，自己承担全部跌价与压资周期',
      '坦诚说明高客单低频款的流通周期与价差，优先协商透明佣金的寄售代卖（Consignment）',
      '直接拒接所有单价超过一百万的腕表'
    ],
    correct: 1,
    why: '高客单低频稀缺款占用资金大、匹配买家周期长；当客户追求贴近终端价而非即时套现时，寄售代卖既能帮客户争取更高到手价，也能控制表商库存波动风险。',
    link: '/general/ecosystem/secondary-market',
    linkLabel: '回看：买断、寄售、置换与调货对比 →'
  },
  {
    scene: '权属与风控底线',
    question: '陌生卖家带着一只无盒无卡的热门皇家橡树上门，报价明显低于同行批发价，但以“保护隐私”为由拒绝提供身份核验与来源说明，催促立刻现金成交。应当如何处理？',
    choices: [
      '坚守风控红线拒绝盲目成交，严防失窃表、报失表或涉案权属纠纷',
      '利润空间很大，只要机芯是真的就赶紧先收下来',
      '只要签一份手写收条，就算之后发生权属争议也能免责'
    ],
    correct: 0,
    why: '低价急售、无附件且拒绝身份核验是典型高危组合。存在报失或权属争议的腕表，后续可能面临送修受阻、暂扣核查、权利人追索及资金损失。',
    link: '/general/ecosystem/valuation-and-risk',
    linkLabel: '回看：收售三大交易风控红线 →'
  }
]

const qIndex = ref(0)
const picks = ref<number[]>(quiz.map(() => -1))

const currentQ = computed(() => quiz[qIndex.value])
const currentPick = computed(() => picks.value[qIndex.value])
const answeredCount = computed(() => picks.value.filter((p) => p >= 0).length)
const correctCount = computed(() => picks.value.filter((p, i) => p === quiz[i].correct).length)

function choose(choiceIndex: number) {
  picks.value[qIndex.value] = choiceIndex
}

function resetQuiz() {
  picks.value = quiz.map(() => -1)
  qIndex.value = 0
}
</script>

<template>
  <StudyPanel title="二手估值拆解与一线情景自测" v-slot="{ expanded, expand }">
    <section class="val-lab" aria-label="二手估值拆解与一线情景自测">
      <div class="val-bar">
        <div class="val-modes" role="group" aria-label="切换模式">
          <button type="button" :aria-pressed="mode === 'sim'" @click="mode = 'sim'">估值因子定性拆解</button>
          <button type="button" :aria-pressed="mode === 'quiz'" @click="mode = 'quiz'">
            一线情景自测（{{ answeredCount }}/{{ quiz.length }}）
          </button>
        </div>
        <button v-if="!expanded" type="button" class="study-expand" @click="expand">展开练习 ↗</button>
      </div>

      <template v-if="mode === 'sim'">
        <div class="val-group">
          <span class="val-label">① 选一类代表货品</span>
          <div class="val-pills">
            <button
              v-for="c in categories"
              :key="c.id"
              type="button"
              :aria-pressed="category === c.id"
              @click="category = c.id"
            >
              {{ c.label }}
            </button>
          </div>
          <small class="val-hint">{{ categories.find((c) => c.id === category)?.hint }}</small>
        </div>

        <div class="val-controls">
          <div class="val-group">
            <span class="val-label">② 附件与保卡</span>
            <div class="val-stack-btns">
              <button v-for="o in paperOptions" :key="o.id" type="button" :aria-pressed="paper === o.id" @click="paper = o.id">
                {{ o.label }}
              </button>
            </div>
          </div>

          <div class="val-group">
            <span class="val-label">③ 壳型与抛光</span>
            <div class="val-stack-btns">
              <button
                v-for="o in caseOptions"
                :key="o.id"
                type="button"
                :aria-pressed="caseCond === o.id"
                @click="caseCond = o.id"
              >
                {{ o.label }}
              </button>
            </div>
          </div>

          <div class="val-group">
            <span class="val-label">④ 原装与改装</span>
            <div class="val-stack-btns">
              <button
                v-for="o in originalOptions"
                :key="o.id"
                type="button"
                :aria-pressed="originality === o.id"
                @click="originality = o.id"
              >
                {{ o.label }}
              </button>
            </div>
          </div>

          <div class="val-group">
            <span class="val-label">⑤ 权属与流通态</span>
            <div class="val-stack-btns">
              <button v-for="o in titleOptions" :key="o.id" type="button" :aria-pressed="title === o.id" @click="title = o.id">
                {{ o.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="val-result" :class="'tone-' + assessment.tone" aria-live="polite">
          <div class="val-metrics">
            <div><span>流通速度</span><b>{{ assessment.liquidity }}</b></div>
            <div><span>主流接盘人群</span><b>{{ assessment.buyers }}</b></div>
            <div><span>官方售后资格</span><b>{{ assessment.service }}</b></div>
            <div><span>收售处置建议</span><b>{{ assessment.action }}</b></div>
          </div>
          <ul class="val-drivers">
            <li v-for="d in assessment.drivers" :key="d">{{ d }}</li>
          </ul>
          <small class="val-note">说明：本工具仅用于演示各因子对流通与估值的定性传导方向，不构成具体型号报价或鉴定结论。</small>
        </div>
      </template>

      <template v-else>
        <div class="quiz-head">
          <div class="quiz-dots" role="group" aria-label="题号切换">
            <button
              v-for="(item, i) in quiz"
              :key="item.scene"
              type="button"
              :aria-pressed="qIndex === i"
              :class="{
                done: picks[i] >= 0,
                ok: picks[i] === item.correct,
                bad: picks[i] >= 0 && picks[i] !== item.correct
              }"
              @click="qIndex = i"
            >
              {{ i + 1 }}
            </button>
          </div>
          <span class="quiz-score">已答对 {{ correctCount }} / {{ quiz.length }}</span>
        </div>

        <div class="quiz-card" aria-live="polite">
          <span class="quiz-tag">情景 {{ qIndex + 1 }} · {{ currentQ.scene }}</span>
          <strong class="quiz-q">{{ currentQ.question }}</strong>
          <div class="quiz-choices">
            <button
              v-for="(choice, i) in currentQ.choices"
              :key="choice"
              type="button"
              :aria-pressed="currentPick === i"
              :class="{
                'is-right': currentPick >= 0 && i === currentQ.correct,
                'is-wrong': currentPick === i && i !== currentQ.correct
              }"
              @click="choose(i)"
            >
              {{ ['A', 'B', 'C'][i] }}. {{ choice }}
            </button>
          </div>

          <div v-if="currentPick >= 0" class="quiz-explain" role="status">
            <strong>{{ currentPick === currentQ.correct ? '判断准确' : '再核对一下业务边界' }}</strong>
            <p>{{ currentQ.why }}</p>
            <a :href="withBase(currentQ.link)">{{ currentQ.linkLabel }}</a>
          </div>
        </div>

        <div class="quiz-nav">
          <button type="button" :disabled="qIndex === 0" @click="qIndex--">上一题</button>
          <button v-if="qIndex < quiz.length - 1" type="button" @click="qIndex++">下一题</button>
          <button v-else type="button" @click="resetQuiz">重新练习</button>
        </div>
      </template>
    </section>
  </StudyPanel>
</template>

<style scoped>
.val-lab {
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
.val-lab button {
  min-height: 44px;
  font: inherit;
  border-radius: 10px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  padding: 7px 10px;
  text-align: left;
  touch-action: manipulation;
}
.val-lab button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.val-lab button:disabled {
  opacity: 0.45;
  cursor: default;
}
.val-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
}
.val-modes {
  display: flex;
  flex: 1;
  gap: 6px;
}
.val-modes button {
  flex: 1;
  text-align: center;
  font-weight: 600;
  font-size: 0.92em;
}
.val-modes button[aria-pressed='true'] {
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
}
.val-label {
  display: block;
  font-size: 0.88em;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-bottom: 6px;
}
.val-pills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.val-pills button {
  text-align: center;
  font-size: 0.9em;
}
.val-hint {
  display: block;
  margin-top: 6px;
  font-size: 0.86em;
  color: var(--vp-c-text-2);
}
.val-controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}
.val-stack-btns {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.val-stack-btns button {
  font-size: 0.88em;
  line-height: 1.4;
}
.val-pills button[aria-pressed='true'],
.val-stack-btns button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  box-shadow: inset 0 0 0 1px var(--vp-c-brand-1);
  font-weight: 600;
}
.val-result {
  margin-top: 16px;
  padding: 14px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border-left: 4px solid var(--vp-c-brand-1);
}
.val-result.tone-good {
  border-left-color: var(--vp-c-green-1, #18794e);
}
.val-result.tone-mid {
  border-left-color: var(--vp-c-yellow-1, #b88200);
}
.val-result.tone-warn {
  border-left-color: var(--vp-c-warning-1, #d97706);
}
.val-result.tone-danger {
  border-left-color: var(--vp-c-danger-1, #dc2626);
}
.val-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}
.val-metrics span {
  display: block;
  font-size: 0.82em;
  color: var(--vp-c-text-2);
}
.val-metrics b {
  display: block;
  font-size: 0.94em;
  color: var(--vp-c-text-1);
}
.val-drivers {
  margin: 12px 0 8px;
  padding-left: 1.15em;
  font-size: 0.91em;
}
.val-drivers li {
  margin: 4px 0;
}
.val-note {
  display: block;
  font-size: 0.84em;
  color: var(--vp-c-text-2);
}
.quiz-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}
.quiz-dots {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.quiz-dots button {
  min-width: 40px;
  min-height: 40px;
  padding: 4px;
  text-align: center;
  font-size: 0.88em;
  font-weight: 600;
}
.quiz-dots button[aria-pressed='true'] {
  box-shadow: inset 0 0 0 2px var(--vp-c-brand-1);
}
.quiz-dots button.ok {
  background: var(--vp-c-green-soft, rgba(16, 185, 129, 0.16));
  color: var(--vp-c-green-1, #18794e);
}
.quiz-dots button.bad {
  background: var(--vp-c-danger-soft, rgba(244, 63, 94, 0.14));
  color: var(--vp-c-danger-1, #dc2626);
}
.quiz-score {
  font-size: 0.9em;
  color: var(--vp-c-text-2);
}
.quiz-card {
  padding: 14px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.quiz-tag {
  display: inline-block;
  font-size: 0.84em;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}
.quiz-q {
  display: block;
  margin-bottom: 12px;
  font-size: 1.02em;
}
.quiz-choices {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.quiz-choices button {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.93em;
  line-height: 1.5;
  padding: 10px 12px;
}
.quiz-choices button.is-right {
  border-color: var(--vp-c-green-1, #18794e);
  background: var(--vp-c-green-soft, rgba(16, 185, 129, 0.14));
}
.quiz-choices button.is-wrong {
  border-color: var(--vp-c-danger-1, #dc2626);
  background: var(--vp-c-danger-soft, rgba(244, 63, 94, 0.14));
}
.quiz-explain {
  margin-top: 12px;
  padding: 12px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 0.92em;
}
.quiz-explain strong {
  display: block;
  margin-bottom: 4px;
}
.quiz-explain p {
  margin: 0 0 6px;
}
.quiz-nav {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 12px;
}
.quiz-nav button {
  min-width: 96px;
  text-align: center;
  font-weight: 600;
  font-size: 0.92em;
}
@container (max-width: 560px) {
  .val-lab .study-expand {
    display: none;
  }
  .val-pills,
  .val-controls,
  .val-metrics {
    grid-template-columns: 1fr;
  }
}
@container (min-width: 561px) {
  .val-lab .study-expand {
    display: block;
    font-size: 0.88em;
    padding-inline: 12px;
  }
}
</style>
