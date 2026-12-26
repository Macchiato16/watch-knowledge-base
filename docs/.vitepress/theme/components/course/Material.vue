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
    ['钢 · 5711', find('5711').photo, '看表圈平面的直纹，再看倒角的亮边。'],
    ['白金 · 5811', find('5811').photo, '白金和精钢都显银白，翻到贵金属印记再核对。'],
    ['铂金 · 5711', 'nautilus-core/patek-5711-1p-001-40th-platinum.jpg', '找钻石时标，另核 6 点壳侧暗钻。'],
    ['黄金 · 5711J', 'nautilus-core/patek-5711j-001-strap.jpg', '看黄金表圈与皮带端粒的颜色。'],
    ['玫瑰金 · 5711R', 'nautilus-core/patek-5711r-001-strap.jpg', '对照黄金款，特别看两侧端粒。'],
    ['白金 · Au750', 'nautilus-comp/patek-5740-1g-001-back.png', '5740 表背左上方是含金量印记。'],
    ['铂金 · Pt950', 'cubitus/patek-5822p-001-caseback.jpg', '5822 表背右下方找铂金成色。'],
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
    ['精钢', find('15510').photo, '沿表圈八个转角观察拉丝。'],
    ['钛与 BMG', 'materials/ap-16202xt-titanium-bmg.jpg', '16202XT 的钛金属壳搭配抛光块状金属玻璃表圈。'],
    ['黑陶瓷', 'materials/ap-15416ce-black-ceramic-openworked.jpg', '看表圈平面和链节的细纹。'],
    ['白陶瓷', 'materials/ap-77350cb-white-ceramic.jpg', '与黑陶瓷比较亮边。'],
    ['霜金', 'craftsmanship/ap-15550ba-frosted-gold.jpg', '转角处散布细碎反光。'],
    ['白金霜金', 'craftsmanship/ap-frosted-gold-double-balance-macro.jpg', '看镂空款的颗粒表面和抛光倒角。'],
  ],
}
const cases: Record<string, Shot[]> = {
  [pp]: [
    ['修复前', '/images/brands/patek-philippe/training/worn.jpg', '看 10 点方向至 2 点方向的横向划痕和上方链节。'],
    ['修复后', '/images/brands/patek-philippe/training/restored.jpg', '沿表圈顶边看拉丝是否连贯，比较倒角宽度。'],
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
    ['修整前', '/images/brands/audemars-piguet/training/ro-worn.webp', '14790 的表圈上沿和螺丝周围有使用痕迹。'],
    ['修整后', '/images/brands/audemars-piguet/training/ro-restored.webp', '拆下的表圈能看清螺丝孔周围的直纹。'],
    ['中壳', '/images/brands/audemars-piguet/training/ro-case.webp', '对照侧面抛光边的连续程度。'],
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
const activeStamps =
  tag === rm ? stamps.filter(([name]) => name !== 'Pt950') : tag === rl ? rlStamps : stamps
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
      ><button v-if="!materialLesson || tag === rm || tag === rl" :aria-pressed="mode === 1" @click="reset(1)">实物磨损</button>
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
