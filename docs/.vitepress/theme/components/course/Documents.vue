<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { find } from './recognition'
import './course.css'
type Point = [title: string, x: number, y: number, hint: string]
type Sheet = [title: string, file: string, fields: Point[]]
const sheets: Record<string, Sheet[]> = {
  'patek-philippe': [
    [
      '1973 · 3580A',
      'pp-vintage-1970s-parchment-certificate.jpg',
      [
        ['出生纸', 48, 38, '图中偏黄的折页，找文件标题。'],
        ['地区登记卡', 32, 79, '左下角的登记卡与上方的出生纸分开登记。'],
        ['日本官方维修单与信封', 75, 58, '右侧为 2001/2003 年日本官方维修保证书（含机芯号与壳号）及信封，须与原始出生纸分开登记并交叉核号。'],
      ],
    ],
    [
      '1997 · 5015',
      'pp-1990s-handwritten-certificate-5015.jpg',
      [
        ['抬头', 50, 23, '先看 Certificate of Origin。'],
        ['型号与机芯（无壳号栏）', 47, 42, '找 5015 与机芯号/机芯型号；该年代老纸常无 Boîte 表壳号栏，登记壳号须核实表或开盖留底。'],
        ['售出日期', 47, 86, '日期章写着 25 MAR 1997，即 1997 年 3 月 25 日。'],
      ],
    ],
    [
      '2008 · 5712G',
      'pp-2008-certificate-5712g.jpg',
      [
        ['完整型号', 51, 23, '型号为 5712G-001。下方依次是机芯号和机芯型号，此版式亦不列 Boîte 表壳号。'],
        ['售出日期', 28, 83, 'July 26, 2008 是 2008 年 7 月 26 日，交接与保修均以这一行为准。'],
        ['四字母代码', 15, 88, 'PEPN 对照 PATEKHRONS 读作 0308（2008 年 3 月配发线索），绝不能当作售出日期。'],
      ],
    ],
    [
      '2019 · 5524R',
      'pp-modern-pp-seal-certificate-5524r.jpg',
      [
        ['完整型号', 52, 39, '从左到右读 5524R-001；同行下方并列 Mouvement/Boîte（左机芯号、右表壳号）。'],
        ['盘面和表带', 49, 53, 'BRUN DEGRADE 渐变棕盘、OR ROSE 18K 玫瑰金、VEAU 小牛皮；TIFFANY 仅代表经销渠道，非双签盘。'],
        ['售出日期', 42, 81, '手写日期为 2019 年 8 月 11 日；2024 年 5 月 1 日起首售新表质保延至 5 年，二手不重启。'],
      ],
    ],
    [
      '档案摘录',
      'pp-extract-from-the-archives-seal.jpg',
      [
        ['档案标题', 65, 47, '看前方证书的标题 Extract from the Archives。'],
        ['档案字段', 56, 66, '把档案记录逐项与实物比对。'],
        ['印章', 35, 85, '认清文件种类后单独登记。'],
      ],
    ],
  ],
  rolex: [
    [
      '2007–2013 · 绿金卡',
      'rolex-2007-first-gen-plastic-card.jpg',
      [
        ['地区代码', 20, 42, '图中 160 为早期经销地区线索（838 内地、888 香港）。'],
        ['型号与序列号', 38, 60, '本例 116400 搭配字头序列号，红牌时代享 2 年国际保修。'],
        ['经销商', 66, 44, '背面登记特约零售商店名与地址。'],
        ['购表日期', 82, 68, '下方购表日期须与发票及签售习惯交叉核对。'],
      ],
    ],
    [
      '2014–2020 · 白底绿边',
      '/images/brands/rolex/training/cards-white.jpg',
      [
        ['正面型号与号', 23, 50, '左图正面标型号与随机序列号；非美版卡面通常不列盘色。'],
        ['背面磁条与店名', 72, 48, '右图磁条下方填零售商信息；2015 年 7 月起切绿标享 5 年保。'],
        ['日期栏', 78, 76, '核查 Date of Purchase 有无擦改、补写或空白未填。'],
      ],
    ],
    [
      '2015 · 美版卡＋白吊牌',
      'rolex-2015-white-green-card-white-tag.jpg',
      [
        ['白色流水号吊牌', 30, 56, '吊牌印完整尾码 M116500LN-0002，是锁定原配盘色/表带的关键证据。'],
        ['美版白绿卡特例', 72, 68, '北美版白绿卡左下常印表带号（78590）与盘色（BLACK），非美版多无此栏。'],
      ],
    ],
    [
      '2020–2026 · 光面深绿',
      '/images/brands/rolex/training/cards-green.jpg',
      [
        ['光面深绿卡面', 26, 45, '2020 年起取消地区码并内置 NFC；2026 年 4 月中旬起陆续换装雾面木纹新卡。'],
        ['背面三行字段', 76, 50, '型号、序列号、日期全部移至背面，不印后四位配置尾码。'],
      ],
    ],
    [
      '深绿卡背三行字段',
      '/images/brands/rolex/training/cards-back.jpg',
      [
        ['表头型号', 58, 49, '仅印 126711CHNR 不印尾码，查盘色或板带/五珠须结合白/绿吊牌与实表。'],
        ['8 位随机序列号', 58, 56, '须与表镜下 6 点内影圈序列号逐位一致。'],
        ['日期栏（防篡改焦点）', 61, 66, '本图日期已打码示意；2026 新木纹卡在此栏新增防篡改精细底纹。'],
      ],
    ],
  ],
  'audemars-piguet': [
    [
      '2017 前 · 纸质保修册',
      'ap-legacy-warranty-booklet-pre2017.jpg',
      [
        ['保修册封面', 34, 44, '2017 年前采用多语种装订纸质保修册，基础保修 2 年，不适用现代在线 2+3=5 年延保。'],
        ['必翻拍销售内页', 67, 43, '单看封面无法核号，必须翻拍内页核对表壳号、机芯号、完整型号、授权店章与首售日期。'],
      ],
    ],
    [
      '绿卡正面＋木盒书册',
      'ap-modern-green-nfc-card-front-box.jpg',
      [
        ['深绿 NFC 保卡正面', 53, 54, '正面无表号仅带右下 NFC 标识；NFC 刷屏不能独立鉴真，必须翻拍卡背双号与表背同框核对。'],
        ['随盒书册（核机芯号！）', 29, 47, '注意左册清晰印着 CALIBRE 4302 / ROYAL OAK——若随离岸 15720（Cal. 4308）交接必属错袋！'],
      ],
    ],
    [
      '2017+ 绿卡背面四栏',
      'ap-modern-green-card-back-qrcode.jpg',
      [
        ['SERIAL N°（表身序列号）', 55, 28, '现代字母字头序列号（如 K 字头），必须与表壳背面刻字逐位核清一致。'],
        ['WARRANTY N°（16 位保修号）', 55, 37, '16 位分组保修编号，用于登录 AP Account 官网账号查验或激活 2+3=5 年延保。'],
        ['DESCRIPTION（无尾码坑！）', 55, 46, '只印 Royal Oak 等系列泛称，不印完整四段尾码、盘色或钻圈！防改盘改钻必核发票与 AP Account。'],
        ['二维码（仅跳转入口）', 17, 66, '扫码跳转官网登记页，绝不能独立鉴真；右下附 +3 年延保官网提示。'],
      ],
    ],
  ],
  'richard-mille': [
    [
      '一代 · 2006 老纸',
      'rm-stage1-2006-early-papers-box.jpg',
      [
        ['早期纯白保修纸', 45, 36, '2000 年代素净纯白纸本，无酒桶底纹、无全息字带、无碳纤激活卡，切勿拿现代标准误判。'],
        ['厚重老款表盒', 74, 62, '早期体量厚重的外盒与收纳盒，核对原件年份逻辑。'],
        ['原厂花键螺丝刀', 26, 72, '部分早期表款随盒附带原厂专用花键螺丝刀，属加分原配附件。'],
      ],
    ],
    [
      '二代 · 2015 A4 纸',
      'rm-warranty-sheet-5year-hologram.jpg',
      [
        ['保修条款', 42, 24, '先读 Conditions 明确写的是 3+2 还是附条件 5 年，不能只盯标题。'],
        ['型号（手写 RM033）', 32, 62, '本例手写 RM033（自动款 RG 精品店版），切勿一眼扫成 RM 035。'],
        ['个体编号', 39, 73, '与表壳底盖刻字逐位核对；限量版另核限量序号。'],
        ['购表记录', 62, 79, '同栏核对精品店章、签字与首售日期。'],
        ['底部钢印压痕区', 24, 85, '纸面下半区正反面压印凹凸钢印，实物用手可触、斜光可见立体印纹。'],
      ],
    ],
    [
      '二代 · 碳纤激活卡',
      'rm-activation-warranty-card-carbon.jpg',
      [
        ['激活卡', 50, 21, '与序列号及官服档案绑定，但单有一张激活卡不能替代遗失的 A4 纸按大全套估价。'],
        ['交付礼盒夹', 51, 62, '随盒资料夹内单据逐项清点。'],
      ],
    ],
    [
      '二代 · 官方服务册',
      'rm-service-booklet-portfolio.jpg',
      [
        ['Service Booklet', 51, 48, '不能只看黑色封面，必须翻拍全部填字内页核对编号、第 3 年服务章与工单。'],
        ['黑色皮质资料夹', 37, 78, '检查夹层中的原厂历次维修工单与对应说明书。'],
      ],
    ],
    [
      '三代 · 区块链数字护照',
      'rm-stage3-digital-passport-app.jpg',
      [
        ['型号与限量编号', 50, 26, '在官方 Richard Mille Certification App 内现场核对，绝不凭静态截图结算。'],
        ['激活与权属状态', 50, 52, '核清激活日期、无丢失/被盗报失标记，并确认买方现场接收链上过户。'],
        ['官服维护记录', 50, 76, '核对 3-Year Maintenance 等官服记录，注意数字过户不重启保期。'],
      ],
    ],
  ],
}
type Case = [ref: string, page: number, ask: string, answer: number, reason: string]
const tasks: Record<string, Case[]> = {
  'patek-philippe': [
    [
      '5711',
      1,
      '卖家说这张 1997 出生纸配图中的钢款 5711。型号能对上吗？',
      1,
      '纸面型号是 5015（且 1997 年尚无 5711），与图中鹦鹉螺 5711 完全不符，先查是否错袋。',
    ],
    [
      '5712',
      2,
      '卖家拿这张 2008 出生纸（5712G-001）配图中 5712/1A 钢链款，能直接放行吗？',
      1,
      '纸上写的是白金皮带款 5712G-001，与精钢链带 5712/1A 材质、表带均不符，严禁混配。',
    ],
    [
      '5167',
      4,
      '客户按“5167 原始出生纸”交接这张文件（前景为 5073P 档案摘录），能按出生纸收吗？',
      1,
      '前景抬头为 Extract from the Archives（档案摘录）且属 5073P，文件类型与型号双重不符；档案摘录绝不能替代原始出生纸。',
    ],
    [
      '5711',
      3,
      '收到 2019 花边出生纸（5524R-001）照片，但未拍实表背透的机芯号与壳号，能确认表证合一吗？',
      2,
      '花边纸虽同列 Mouvement/Boîte，但缺少实表编号实拍无法交叉逐位核对，必须补拍实表编号与型号后再验。',
    ],
  ],
  rolex: [
    [
      '126711CHNR',
      4,
      '只核对表头型号，深绿卡背面型号与这只间金沙士圈一致吗？',
      0,
      '两边均为 126711CHNR；但图中序列号与日期被遮挡，真实收表还须核全号与无遮挡日期。',
    ],
    [
      '126500LN',
      0,
      '卖家拿这张 2007 绿金卡配图中 126500LN 新钢迪，能对上吗？',
      1,
      '卡面型号是 116400（格磁）且年代为 2007 绿金卡，与 2023 后发布的 126500LN 完全不符。',
    ],
    [
      '126710BLNR',
      3,
      '卖家只发了深绿卡正面照并称手机刷 NFC 跳了官网，能直接定级大全套吗？',
      2,
      'NFC 跳页不能独立验真，必须补拍卡背完整型号/序列号/日期、内影 6 点序列号及流水号吊牌。',
    ],
    [
      '126334',
      1,
      '这张非美版白绿卡未列盘色，卖家说原配薄荷绿五珠，如何验证？',
      2,
      '非美版保卡不印盘色与表带尾码，须补拍原厂白/绿流水号吊牌（-0028）或原购发票交叉核实。',
    ],
  ],
  'richard-mille': [
    [
      'RM 035',
      1,
      '卖家说这张 2015 保修纸配图中的 RM 035。手写型号能对上吗？',
      1,
      '纸上手写的是 RM033（RG 精品店版），与图中手动 RM 035 型号不符，先排查错袋。',
    ],
    [
      'RM 35-02',
      2,
      '客户只拍来这张碳纤激活卡，称可按标准大全套结算。能直接放行吗？',
      2,
      '单有一张碳纤激活卡不能替代原始 A4 保修纸，必须补拍完整保修纸、店章签售日与表背编号。',
    ],
    [
      'RM 35-03',
      3,
      '卖家只发了黑色服务册封面照片，能直接确认满三年前做过官方保养吗？',
      2,
      '封面看不出任何编号和盖章记录，必须翻拍服务册全部填字内页与历次官服工单。',
    ],
  ],
  'audemars-piguet': [
    [
      '15510',
      2,
      '绿卡背面写着 Royal Oak，仅凭这张卡背照能确认表身一致且原配蓝盘吗？',
      2,
      'DESCRIPTION 只印系列大类不印盘色与尾码，且缺实表背刻字对照，必须补拍表背序列号并查 AP Account / 原购凭证。',
    ],
    [
      '15720',
      1,
      '卖家把这套配件随离岸潜水 15720（Cal. 4308）交付，仔细看左侧说明书能直接算全原配吗？',
      1,
      '左侧书册明确印着 CALIBRE 4302 / ROYAL OAK，与离岸潜水 15720（Cal. 4308）明显错袋，且缺卡背编号照！',
    ],
    [
      '16202',
      0,
      '卖家拿 2017 年前的纸质保修册配 2022 年才发布的 50 周年 Jumbo 16202，能对上吗？',
      1,
      '年代彻底冲突！16202 于 2022 年才面世，应配深绿色 NFC 电子保卡，绝不可能配 2017 年前的老纸质保修册。',
    ],
    [
      '15510',
      1,
      '卖家只发了绿卡正面照并称“手机刷 NFC 弹官网，肯定在 5 年保内”，能按 5 年大全套打款吗？',
      2,
      'NFC 跳页不能鉴真也不显示保期！必须补拍卡背 SERIAL/WARRANTY 双号，并登录 AP Account 核实 2+3 延保截止日与无报失记录。',
    ],
  ],
}
const brand = useData().page.value.relativePath.split('/')[1],
  docs = sheets[brand],
  list = tasks[brand]
const page = ref(
  brand === 'patek-philippe' ? 3 : brand === 'audemars-piguet' ? 2 : brand === 'richard-mille' ? 1 : 0,
),
  pin = ref(-1),
  mode = ref(0),
  attempt = ref(0),
  answer = ref(-1),
  field = ref(0)
function offset(i: number) {
  const points = docs[page.value][2]
  const [, x, y] = points[i]
  return points.some(([, a, b], k) => k !== i && Math.abs(x - a) < 11 && Math.abs(y - b) < 14)
    ? i % 2 === 0
      ? -7
      : 7
    : 0
}
const item = computed(() => docs[page.value]),
  target = computed(() => item.value[2][pin.value]),
  task = computed(() => list[attempt.value])
const paper = brand === 'patek-philippe'
const zoomTransform = computed(() => {
  if (!target.value) return
  const [, x, y] = target.value
  const scale = item.value[1] === 'pp-2008-certificate-5712g.jpg' ? 3.4 : 2.6
  // The paper detail is centered in a short viewport, other images use their own full height.
  const origin = paper ? 0 : 50
  return `translate(${origin - x * scale}%, ${origin - y * scale}%) scale(${scale})`
})
const choose = (i: number) => {
  page.value = i
  pin.value = -1
  field.value = 0
  answer.value = -1
}
const nextField = () => {
  pin.value = -1
  field.value = (field.value + 1) % item.value[2].length
}
const url = computed(() =>
  withBase(
    item.value[1].startsWith('/') ? item.value[1] : '/images/brands/' + brand + '/warranty/' + item.value[1],
  ),
)
function change(i: number) {
  mode.value = i
  choose(i === 2 ? task.value[1] : page.value)
}
function nextCase() {
  attempt.value = (attempt.value + 1) % list.length
  change(2)
}
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="表证核对">
    <div class="pp-nav">
      <button
        v-for="(s, i) in ['年代对照', '找字段', '表证配对']"
        :key="s"
        @click="change(i)"
        :aria-pressed="mode === i"
      >
        {{ s }}
      </button>
    </div>
    <div v-if="mode !== 2" class="pp-row">
      <button v-for="([s], i) in docs" :key="s" :aria-pressed="page === i" @click="choose(i)">{{ s }}</button>
    </div>
    <b v-if="mode === 1">在图上找「{{ item[2][field][0] }}」</b>
    <div class="pp-split">
      <div class="sheet">
        <img loading="lazy" :src="url" :alt="item[0]" @click="pin = -1" />
        <button
          v-for="([label, x, y], i) in item[2]"
          :key="i"
          class="pp-pin mark"
          :style="{ left: x + offset(i) + '%', top: y + '%' }"
          :aria-label="'标记 ' + (i + 1)"
          :aria-pressed="pin === i"
          @click="pin = i"
        >
          {{ i + 1 }}
        </button>
      </div>
      <div v-if="mode === 2" class="stack">
        <div v-if="brand === 'patek-philippe' && task[0] === '5524R'" class="pp-note">
          客户登记单 · 5524R-001<br />表壳号未填，暂缺实表照片
        </div>
        <div v-else class="frame"><img loading="lazy" :src="withBase(find(task[0]).photo)" alt="待核对腕表" /></div>
        <strong>{{ task[2] }}</strong>
        <div class="pp-row">
          <button
            v-for="(t, i) in ['相符', '不符', '需补图']"
            :key="i"
            @click="answer = i"
            :aria-pressed="answer === i"
          >
            {{ t }}
          </button>
        </div>
        <div v-if="answer >= 0" role="status">
          {{ answer === task[3] ? '答对了' : '再看字段' }} · {{ task[4] }}
        </div>
        <button @click="nextCase()">换一组 →</button>
      </div>
      <div v-else class="stack">
        <div v-if="!mode" class="pp-row">
          <button v-for="([s], i) in item[2]" :key="s" :aria-pressed="pin === i" @click="pin = i">{{ s }}</button>
        </div>
        <template v-if="target">
          <div class="zoom" :class="{ paper }">
            <img
              loading="lazy"
              :src="url"
              alt="字段放大"
              :style="{
                transform: zoomTransform,
                transformOrigin: 'top left',
              }"
            />
          </div>
          <div role="status">
            {{ mode ? (pin === field ? '答对了 · ' : '这里是 ') : '' }}{{ target[0] }} · {{ target[3] }}
          </div>
        </template>
        <small v-else>点照片上的编号查看局部。</small>
        <button v-if="mode && field === pin" @click="nextField">下一处 →</button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.sheet,
.zoom {
  width: 100%;
  max-width: 390px;
  margin: auto;
  position: relative;
  border-radius: 8px;
  overflow: hidden;
}
.sheet img,
.zoom img {
  width: 100%;
  display: block;
  margin: 0;
}
.sheet .mark {
  width: 24px;
  height: 24px;
  font-size: 13px;
  line-height: 20px;
}
.zoom.paper {
  aspect-ratio: 2 / 1;
}
.zoom.paper img {
  position: absolute;
  left: 50%;
  top: 50%;
}
</style>
