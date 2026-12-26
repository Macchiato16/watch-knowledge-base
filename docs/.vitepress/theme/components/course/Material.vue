<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { find, brands } from './recognition'
import './course.css'
type Shot = [title: string, src: string, note: string]
const pp = 'patek-philippe',
  rm = 'richard-mille',
  rl = 'rolex',
  ap = 'audemars-piguet'
const brand = useData().page.value.relativePath.split('/')[1]
const sets: Record<string, Shot[]> = {
  [pp]: [
    ['316L 钢 · 5711/1A', find('5711').photo, '看表圈垂直拉丝与八角镜面倒角亮边，精钢配额严控常现逆溢价。'],
    ['精钢正装 · 5212A', 'materials/patek-5212a-weekly-calendar-steel.jpg', '非运动系列极罕见的精钢壳款，无贵金属印记。'],
    ['18K 白金 · 5811/1G', find('5811').photo, '白金与精钢同呈银白，必翻表背查 Au750 并称重辨别。'],
    ['950 铂金 · 5711/1P', 'nautilus-core/patek-5711-1p-001-40th-platinum.jpg', '12 颗长方钻时标，必叠加核验 6 点壳缘暗钻、Pt950 与克重。'],
    ['18K 黄金 · 5711J', 'nautilus-core/patek-5711j-001-strap.jpg', '看黄金表圈与表耳皮带端粒的纯正暖金色调。'],
    ['18K 玫瑰金 · 5711R', 'nautilus-core/patek-5711r-001-strap.jpg', '对照黄金款，玫瑰金泛柔和暖红光泽，表扣须单独核印记。'],
    ['钢金间金 · 5821/1AR', 'materials/patek-cubitus-5821-1ar-two-tone.jpg', '表圈、表冠与链带中节为 18K 玫瑰金，中壳护耳与外链节为精钢。'],
    ['Tropical 胶带 · 5167A', 'aquanaut-men/patek-5167a-001.jpg', '经纬格纹复合橡胶带按腕围裁剪不可接回，收表必测剩余格数。'],
  ],
  [rm]: [
    ['Carbon TPT 碳纤', '35-auto/rm-35-02-ca-carbon-tpt.webp', '顺着螺丝孔旁斜切面找黑灰波浪层纹。'],
    ['白 Quartz TPT', 'materials/rm-35-03-quartz-tpt.png', '看白色石英圈口转角层纹与深色中壳分界。'],
    ['红 Quartz TPT', '35-auto/rm-35-02-fq-red-quartz.jpg', '彩色石英纤维靠着色树脂显色，层纹沿弧面流畅延展。'],
    ['Gold Quartz TPT', 'materials/rm-74-02-gold-quartz-tpt.png', '石英纤维薄片间交替压入 22K 5N 红金箔。'],
    ['白 ATZ 陶瓷', '/images/general/materials/ceramic/rm-055-white-ceramic.png', '与白石英并排看：表面均质致密，绝无纤维层纹。'],
    ['黑 TZP 陶瓷', '61/rm-61-01-yohan-blake-tzp.jpg', '亚微米丝绒哑光黑陶，无碳纤维云纹。'],
    ['灰金属陶瓷 CE-G', 'materials/rm-11-05-cermet.png', '11-05 的灰色 Cermet 前圈，与碳中壳、钛底盖分开核对。'],
    ['五级钛 TI', '67-72/rm-67-01-titanium.jpg', '观察表冠旁拉丝与倒角；机芯用钛不代表表壳一定是钛。'],
    ['18K 白金 WG', '67-72/rm-67-01-wg-diamond.jpg', '照片与五级钛极近，必须称重并核对底盖 Au750 印记。'],
    ['镁铝合金 ALMG', '35-manual/rm-035-alumagnesium.jpg', '初代 035 微弧氧化深灰黑均匀面，无层纹，怕磕穿露白。'],
    ['蓝宝石水晶', 'materials/rm-56-02-sapphire.jpg', '整块透明刚玉切削壳体，强光斜光排查壳角与孔边暗裂。'],
  ],
  [rl]: [
    ['904L 蚝式钢', find('126610LN').photo, '核对 Cerachrom 陶瓷外圈下方的 904L 蚝式钢中壳与全拉丝链带。'],
    [
      '18K 白色黄金',
      'daytona-rbow/rolex-daytona-126599rbow-0001-white-gold.webp',
      '白色黄金色泽接近蚝式钢，必核末位 9、称重并查表耳背面 Au750 印记。',
    ],
    ['18K 永恒玫瑰金', 'study/126505-side.jpg', '自熔永恒玫瑰金含少量铂金防氧化褪色，看壳侧暖红光泽与表冠 • 🅞 •。'],
    ['18K 黄金', find('228238').photo, '比较表壳、狗牙圈与元首带的浓郁黄金色调。'],
    ['950 铂金', find('126506').photo, '冰蓝盘为劳力士铂金专属线索，结合末位 6、Pt950 与表冠 • o • 核对。'],
    ['白金钢（末位 4）', find('126334').photo, '126334 仅三角坑纹外圈为 18K 白金，中壳、表冠与链带全为蚝式钢。'],
    ['玫瑰金钢（末位 1）', find('126711CHNR').photo, '外圈、实心金表冠与链带中节为永恒玫瑰金，中壳与外排链节为钢。'],
    ['RLX 钛金属（末位 7）', 'materials/rolex-yacht-master-226627-rlx-titanium.jpg', '五级钛合金轻盈哑光拉丝，顺着表耳看拉丝与抛光倒角。'],
    ['Cerachrom 双色陶', 'study/126710blro-macro.jpg', '一体烧结红蓝双色陶瓷圈与凹刻 PVD 金属数字，脆硬不可抛补。'],
  ],
  [ap]: [
    ['316L 精钢（ST）', find('15510').photo, '沿八角表圈与表耳看垂直拉丝与刀锋镜面倒角，精钢壳无贵金属印记。'],
    ['18K 玫瑰金（OR）', 'royal-oak/ap-15510or-oo-1320or-03.jpg', '暖红全金一体链带，表背必核 Au750、圣伯纳犬头与方形 AP 厂标。'],
    ['18K 黄金（BA）', 'royal-oak/ap-16202ba-oo-1240ba-02.jpg', '纯正暖黄 18K 金，与玫瑰金及 2024 沙金 SG 并排对照核代码。'],
    ['950 铂金（PT）', 'royal-oak/ap-15202pt-oo-1240pt-01.jpg', '正面同呈银白但坠手极沉，必翻表背查 Pt950 印记与整表克重。'],
    ['钛与 BMG（XT）', 'materials/ap-16202xt-titanium-bmg.jpg', '16202XT 拉丝五级钛中壳/主节搭配镜面钯基 BMG 表圈、短连接粒与底盖框。'],
    ['黑陶瓷（CE）', 'materials/ap-15416ce-black-ceramic-openworked.jpg', '全黑陶瓷拉丝与抛光倒角极耐磨但脆硬，严查八角与销孔无微崩。'],
    ['白陶瓷（CB）', 'materials/ap-77350cb-white-ceramic.jpg', '77350CB 纯白陶瓷配 8 颗 18K 玫瑰金六角螺栓与玫瑰金底盖框。'],
    ['云夜蓝 50 陶瓷（CD）', 'materials/ap-ceramic-bleu-nuit-trilogy-cd.jpg', '2025 150 周年云夜蓝 50 深蓝陶瓷三部曲，全陶款底盖环用五级钛防过敏。'],
    ['霜金工艺（.GG.）', 'craftsmanship/ap-frosted-gold-double-balance-macro.jpg', '佛罗伦萨微锤击表面修饰而非新金合金，严禁常规抛光，查转角有无磨秃亮斑。'],
  ],
}
const cases: Record<string, Shot[]> = {
  [pp]: [
    ['修复前（5711R-001）', '/images/brands/patek-philippe/training/worn.jpg', '看 10 点至 2 点表圈平面的横向划痕与上方表耳、皮带贵金属端粒的磕碰。'],
    ['修复后（5711R-001）', '/images/brands/patek-philippe/training/restored.jpg', '沿表圈顶边看垂直拉丝是否连贯、八角抛光倒角宽窄是否保持均等不塌棱。'],
  ],
  [rm]: [
    ['边角磕碰', '35-manual/rm-035-alumagnesium-scratch.jpg', '看深色表面局部露出的浅色痕迹。'],
    ['同款外观', '35-manual/rm-035-alumagnesium.jpg', '另取一只 RM 035，沿表圈找相同位置。'],
  ],
  [rl]: [
    ['元首带', '/images/brands/rolex/training/president.png', '比较处理前后同样悬起时的弧度。'],
    ['间金链带', '/images/brands/rolex/training/jubilee.png', '看带头到扣座的下垂弧度。'],
    ['表扣', '/images/brands/rolex/training/clasp.jpg', '左右比较扣面横向划痕。'],
    ['拆开链节', '/images/brands/rolex/training/pins.webp', '看拆下的轴和分开的链节。'],
    ['表耳', '/images/brands/rolex/training/case.jpg', '对比边角、表耳宽度和表面划痕。'],
  ],
  [ap]: [
    ['修整前（14790）', '/images/brands/audemars-piguet/training/ro-worn.webp', '14790 表圈上沿和六角螺栓沉孔周围有磕碰划痕，核查八角倒角宽窄。'],
    ['修整后（14790）', '/images/brands/audemars-piguet/training/ro-restored.webp', '拆下的表圈可清晰见到六角沉孔（正面螺栓卡死不可转）与重拉直纹。'],
    ['中壳侧棱', '/images/brands/audemars-piguet/training/ro-case.webp', '对照侧面镜面倒角是否连贯笔直、转角是否锐利未塌棱。'],
  ],
}
const tag = brand in sets ? brand : ''
const list = (source: Record<string, Shot[]>) =>
  Object.entries(source)
    .filter(([k]) => !tag || k === tag)
    .flatMap(([k, shots]) =>
      shots.map(([name, file, cue]) => ({
        name: (tag ? '' : brands[k] + ' · ') + name,
        src: file.startsWith('/') ? file : '/images/brands/' + k + '/' + file,
        cue,
      })),
    )
const sides: Record<string, Shot[]> = {
  [pp]: [
    ['5711 · 钢壳', 'study/5711_5.jpg', '看表圈直纹与壳侧的过渡。'],
    ['5811 · 白金壳', 'study/5811_1.jpg', '对着光看表冠护肩和表圈斜面。'],
    ['5822 · 铂金壳', 'study/5822_3.jpg', '比较方壳的宽倒角和表冠。'],
    ['5261 · 玫瑰金', 'study/5261_4.jpg', '看中壳、表圈和表耳。'],
    ['5811 · 微距', 'craftsmanship/patek-nautilus-5811-bezel-bevel-macro.jpg', '沿八角表圈看抛光亮边。'],
  ],
  [rm]: [
    ['67-01 · 壳侧', 'study-rm/rm-67-01-side.png', '看薄壳与带头连接处。'],
    ['11-03 · 壳侧', 'study-rm/rm-11-03-side.png', '比较按键周围的壳层。'],
    [
      '花键微距',
      '/images/general/craftsmanship/case/richard-mille-rm67-01-case-spline.jpg',
      '看表面纹理和螺丝凹槽。',
    ],
    ['碳纤维微距', '/images/brands/richard-mille/materials/rm-35-02-carbon-tpt.jpg', '沿表圈转角找层纹。'],
  ],
  [rl]: [
    ['潜航者 · 表冠侧', 'study/126610ln-side.jpg', '从陶瓷圈看到钢壳。'],
    ['铂金迪 · 壳侧', 'study/126506-side.jpg', '找表冠和计时按钮。'],
    ['黄金 · 坑纹圈', 'study/228238-side.jpg', '看切面在转角处的反光。'],
    ['陶瓷刻度', 'study/126610ln-macro.jpg', '观察凹陷刻度和边缘的亮圈。'],
    ['扣盖', 'study/126506-clasp.jpg', '贴近看中节和侧节的反光区别。'],
  ],
  [ap]: [
    ['15510 · 表耳', 'study/15510-side.jpg', '逐段看倒角的亮边。'],
    ['16202 · 薄壳', 'study/16202-side.jpg', '比较头节连接的角度。'],
    [
      '钢圈微距',
      '/images/general/craftsmanship/case/ap-royal-oak-15500st-bevel-macro.jpg',
      '看垂直拉丝与外缘亮面。',
    ],
    ['霜金微距', 'craftsmanship/ap-frosted-gold-double-balance-macro.jpg', '看小凹点之间的明暗。'],
  ],
}
const stamps: Shot[] = [
  ['18K 与 750', '/images/general/materials/hallmark-750.jpg', '两种写法对照，记录印记所在零件。'],
  ['Pt950', '/images/general/materials/hallmark-pt950.jpg', '放大看 Pt 和数字，留意相邻的其他印记。'],
  ['背面的位置', '/images/general/materials/hallmark-caseback.jpg', '从背透外沿开始找小字。'],
]
const rlStamps: Shot[] = [
  ['四表耳 · Au750（126505）', '/images/brands/rolex/study/126505-back.jpg', '现代劳力士贵金属款四耳背面分别刻 Au750、圣伯纳狗头、天平与皇冠。'],
  ['四表耳 · Pt950（126506）', '/images/brands/rolex/study/126506-back.jpg', '铂金款四耳背面刻 Pt950 与圣伯纳狗头，126506 另带背透。'],
  ['密底四耳 · 18K 黄金（228238）', '/images/brands/rolex/study/228238-back.jpg', '实心密底星期日历型：放大四个表耳背面核查印记锐度防过度抛光。'],
  ['通用印记 · 750 与 Pt950', '/images/general/materials/hallmark-pt950.jpg', '核对金属符号与纯度数字：Au750 为 18K 金，Pt950 为 950 铂金。'],
]
const ppStamps: Shot[] = [
  ['5740/1G · 白金四印记（Au750）', '/images/brands/patek-philippe/nautilus-comp/patek-5740-1g-001-back.png', '表背四角可见 Au750、圣伯纳犬头、天平与 PPCo 厂标，与正面银白壳对照区分精钢。'],
  ['5822P · 铂金背透（Pt950）', '/images/brands/patek-philippe/cubitus/patek-5822p-001-caseback.jpg', '方壳背透右下方刻 Pt950、左上方刻 PPCo 椭圆厂标；6 点表圈下侧另嵌长方暗钻。'],
  ['CHR 29-535 PS · 四表耳 Pt950', '/images/brands/patek-philippe/craftsmanship/patek-chr-29-535-ps-movement-macro.jpg', '四个表耳背面清晰分布 Pt950、天平、圣伯纳犬头与 PPCo 厂标，放大核查边缘锐度。'],
  ['5711/1P · 6 点壳缘铂金暗钻', '/images/brands/patek-philippe/materials/patek-platinum-6-oclock-diamond.jpg', '传统百达翡丽铂金款在 6 点表耳间壳缘隐蔽镶嵌圆钻，仍须叠核 Pt950 与克重防后改。'],
]
const apStamps: Shot[] = [
  ['18K 白金 · Au750（26239BC）', '/images/brands/audemars-piguet/study/26239-back.jpg', '银白表壳容易与精钢混淆：6 点底盖边缘清晰刻有 Au750、方形 AP 厂标与圣伯纳犬头。'],
  ['18K 玫瑰金 · Au750（26238OR）', '/images/brands/audemars-piguet/study/26238-back.jpg', '背透 6 点位刻 Au750 与方形 AP 厂标，外圈可见 8 颗背面锁紧的圆形带槽螺母。'],
  ['密底玫瑰金 · Au750（26231OR）', '/images/brands/audemars-piguet/study/26231-back.jpg', '密底离岸右缘刻 Au750 与 AP 厂标，表耳背面可见双侧快拆释放键。'],
  ['黑陶瓷＋钛底盖环（77350CE）', '/images/brands/audemars-piguet/study/77350-back.jpg', '全陶瓷表壳搭配深灰五级钛金属底盖环防过敏抗裂，77350 另配 8 颗玫瑰金背螺母。'],
]
const activeStamps =
  tag === pp
    ? ppStamps
    : tag === ap
      ? apStamps
      : tag === rm
        ? stamps.filter(([name]) => name !== 'Pt950')
        : tag === rl
          ? rlStamps
          : stamps
const pools = [list(sets), list(cases), list(sides), activeStamps.map(([name, src, cue]) => ({ name, src, cue }))]

const materialLesson = useData().page.value.relativePath.endsWith('/materials.md')
const mode = ref(useData().page.value.relativePath.includes('trade-condition') ? 1 : 0),
  zoom = ref(1),
  x = ref(50),
  y = ref(50)
const choices = ref([0, tag || mode.value === 1 ? 1 : sets[pp].length])
const pool = computed(() => pools[mode.value])
function reset(i: number) {
  mode.value = i
  choices.value = [0, !tag && i === 0 ? sets[pp].length : 1]
  zoom.value = 1
  x.value = y.value = 50
}
function inspect(e: MouseEvent) {
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect()
  x.value = Math.round(((e.clientX - box.left) * 100) / box.width)
  y.value = Math.round(((e.clientY - box.top) * 100) / box.height)
  zoom.value = zoom.value === 1 ? 2.8 : 1
}
function detail(i: number, a: number, b: number) {
  zoom.value = i ? 2.6 : 1
  x.value = a
  y.value = b
}
</script>
<template>
  <section class="pp-lab pp-stack academy" :aria-label="materialLesson ? '材质与局部特征对照' : '材质与真实磨损'">
    <div class="pp-nav">
      <button :aria-pressed="mode === 0" @click="reset(0)">
        {{ tag === rm ? 'TPT 与陶瓷' : '材质对照' }}</button><button :aria-pressed="mode === 2" @click="reset(2)">
        壳侧与微距</button
      ><button :aria-pressed="mode === 3" @click="reset(3)">成色印记</button
      ><button v-if="!materialLesson || Boolean(cases[tag]?.length)" :aria-pressed="mode === 1" @click="reset(1)">实物磨损</button>
    </div>
    <div class="twins">
      <div v-for="(idx, k) in choices" :key="k" class="stack">
        <select v-model="choices[k]" :aria-label="k ? '右侧材质示例' : '左侧材质示例'">
          <option v-for="(shot, i) in pool" :key="i" :value="i">{{ shot.name }}</option>
        </select>
        <button class="frame pp-photo" @click="inspect" :aria-label="'同步放大' + pool[idx].name">
          <img
            loading="lazy"
            :src="withBase(pool[idx].src)"
            :alt="pool[idx].name"
            :style="{ transform: 'scale(' + zoom + ')', transformOrigin: x + '% ' + y + '%' }"
          />
        </button>
        <span>{{ pool[idx].cue }}</span>
      </div>
    </div>
    <label
      >点照片定位细节 · 同步放大 {{ zoom }} 倍<input
        class="ring"
        v-model.number="zoom"
        type="range"
        min="1"
        max="4"
        step=".1"
    /></label>
    <div class="pp-row">
      <button
        v-for="([name, a, b], i) in [
          ['全图', 50, 50],
          ['上沿', 50, 18],
          ['壳侧', 80, 50],
          ['表耳', 34, 73],
        ] as const"
        :key="name"
        @click="detail(i, a, b)"
      >
        {{ name }}
      </button>
    </div>
  </section>
</template>
