<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from '../StudyPanel.vue'

const schools = [
  {
    name: '传统手工', brand: '百达翡丽、爱彼',
    focus: '顺着棱线看手工修整的细节，再看盘面纹饰和机芯内角。',
    checks: [
      ['表圈与表耳', '沿着亮边转动表壳，比较对称位置的宽度。局部变宽、棱线变圆时，核对抛光记录。'],
      ['盘面与指针', '在斜光下寻找珐琅细裂、格纹中断或局部补色，再与同款原始盘面比对。'],
      ['螺丝与夹板', '放大看螺丝槽边有无毛刺，夹板上是否有横穿装饰纹的划痕。']
    ]
  },
  {
    name: '精密工业', brand: '劳力士',
    focus: '沿表圈走一圈，观察重复切面、刻度和镶嵌间距是否均匀。',
    checks: [
      ['三角坑纹', '在同一光源下缓慢转动表圈，留意相邻齿尖是否有局部磨平、反光变散的情况。'],
      ['宝石镶嵌', '先核对具体型号的原厂配置，再看槽位和排列。仅凭宝石整齐程度无法排除后镶。'],
      ['陶瓷字圈', '用斜光检查外沿有无崩口，区分刻度填层磨损和表面附着的污渍。']
    ]
  },
  {
    name: '先锋工程', brand: '理查米尔',
    focus: '先看层压材料沿曲面呈现的纹路，再看镂空桥板如何连接。',
    checks: [
      ['花键螺丝', '放大螺丝槽口，看边缘是否翻起或缺损，结合维修记录判断。'],
      ['层压表壳', '沿表耳、边角和螺丝孔查看，区分自然波纹和局部起毛、分层。'],
      ['喷砂桥板', '从不同角度看哑光表面，留意持续出现的亮斑、划痕和镀层色差。']
    ]
  }
]

const parts = [
  { name: '表壳', page: 'case-finishing', question: '比较表圈上的亮边、切面和层纹。' },
  { name: '表盘', page: 'dial-crafts', question: '从指针下方看进去，能看到颜色分区、交错纹路，还是机芯？' },
  { name: '机芯', page: 'movement-finishing', question: '先找夹板和自动陀，比较边缘、平面与镂空处的明暗变化。' },
  { name: '镶嵌', page: 'gem-setting', question: '看相邻宝石的大小、颜色顺序，再看宝石之间露出的底材。' }
]

type Sample = { file: string; name: string; title: string; detail: string; x: number; y: number; zoom: number; position: string }
// Focal points refer to the centre-cropped square, in percent.
function photo(file: string, name: string, title: string, detail: string, x: number, y: number, zoom: number, position = 'center'): Sample {
  return { file: '/images/' + file, name, title, detail, x, y, zoom, position }
}

const examples = [
  [
    photo('general/craftsmanship/case/ap-royal-oak-15500st-bevel-macro.jpg', '爱彼皇家橡树', '拉丝与亮边', '看八角表圈的上沿。宽面上是细密的平行纹，转到斜面时，光线收成一道窄亮边。', 45, 27, 4),
    photo('general/craftsmanship/case/rolex-day-date-fluted-bezel.jpg', '劳力士星期日历型', '三角坑纹', '沿表圈下沿看，一排倾斜切面把反光分成明暗交替的小格。', 50, 48, 5),
    photo('brands/richard-mille/craftsmanship/rm-35-03-dial-on-off-wnh.jpg', '理查米尔 RM 35-03', '层压曲面', '顺着表圈下沿看，深浅相间的层纹在转角处改变方向。', 37, 86, 4.3)
  ],
  [
    photo('brands/patek-philippe/craftsmanship/patek-5231j-cloisonne-enamel-dial.jpg', '百达翡丽 5231J', '掐丝珐琅', '沿地图的海岸线找细金属丝。不同颜色的珐琅釉被分隔在一个个小区域内。', 47, 46, 2),
    photo('general/craftsmanship/dial/rolex-daytona-meteorite-dial.jpg', '劳力士迪通拿', '陨石纹理', '看小表盘之间的银灰色区域。交叉的天然纹路与规则排列的时标形成对照。', 34, 37, 3.2),
    photo('general/craftsmanship/dial/richard-mille-rm055-openworked-dial.jpg', '理查米尔 RM 055', '镂空层次', '从指针往下看，桥板之间留出空隙，能看到不同深度的轮系。', 49, 52, 2.1)
  ],
  [
    photo('general/craftsmanship/movement/hand-anglage-interior-angles.jpg', '传统机芯修饰', '夹板倒角', '沿夹板的轮廓找细亮线，留意两条斜边在向内转折处怎样相接。', 44, 47, 1.8),
    photo('brands/rolex/craftsmanship/rolex-cal3255-chronergy-parachrom.jpg', '劳力士 3255', '自动陀打磨', '找到中央轴心，再沿半圆形自动陀观察金属表面的光泽和边缘轮廓。', 53, 56, 1.6),
    photo('general/craftsmanship/movement/rm-67-01-titanium-movement.jpg', '理查米尔 RM 67-01', '哑光桥板', '看螺丝附近的深色桥板。大面积哑光让镂空边缘和齿轮的反光更明显。', 56, 39, 2)
  ],
  [
    photo('general/craftsmanship/gem-setting/snow-setting-macro.jpg', '雪花镶嵌示例', '大小错落', '看蓝白宝石的交界处，小颗宝石填进大颗之间的空隙，减少露出的金属。', 49, 40, 2.5),
    photo('general/craftsmanship/gem-setting/rainbow-daytona-baguette.jpg', '劳力士彩虹迪通拿', '渐变排镶', '沿表圈逐颗看长方形宝石，比较相邻色阶和边缘的对齐方式。', 48, 24, 2.8),
    photo('general/craftsmanship/gem-setting/rm-07-01-carbon-tpt-gemset.jpg', '理查米尔 RM 07-01', '碳壳镶嵌', '看表圈上的亮点和深色底材。独立金属爪座把宝石固定在碳纤维复合表壳上。', 30, 42, 2.6)
  ]
]

const textures = [
  { name: '拉丝', image: examples[0][0], text: '沿着表圈平面寻找同向细纹。平行纹路把反光拉成一片柔和的光带。', check: '比较同一平面上纹路的方向和粗细，留意局部发亮或乱纹。' },
  { name: '倒角', image: photo('brands/patek-philippe/craftsmanship/patek-nautilus-5811-bezel-bevel-macro.jpg', '百达翡丽鹦鹉螺', '镜面倒角', '看表圈正面与侧面之间的窄斜面。', 43, 54, 2.4), text: '看表圈正面与侧面之间的窄斜面。镜面抛光让它在特定角度出现一道清晰的亮线。', check: '转动表壳，看亮线能否沿轮廓连续延伸。' },
  { name: '日内瓦纹', image: photo('general/functions/perpetual-calendar/patek-cal-240q-movement.jpg', '百达翡丽 240 Q', '日内瓦条纹', '看左侧夹板的条纹。', 42, 40, 1.5, '20% 50%'), text: '观察左侧夹板上的平行宽条带，明暗交替像一道道波浪。与表壳上细密的拉丝对照，留意条纹的宽度。', check: '观察各条纹的边界，留意横向划痕和螺丝孔附近的擦痕。' },
  { name: '微喷砂', image: examples[2][2], text: '细密颗粒把光向多个方向散开。将深色桥板与旁边的亮边放在一起看，明暗差异最明显。', check: '换角度观察，检查颗粒是否均匀，有无局部亮斑。' },
  { name: 'TPT', image: examples[0][2], text: '纤维薄层交错叠压后，曲面切削露出不同层次，形成像地图等高线一样的波纹。', check: '沿边缘观察纹理变化，再看有无起毛、剥离。' }
]

const modes = ['部位对照', '肌理细看', '验表要点']
const mode = ref(0)
const part = ref(0)
const school = ref(0)
const texture = ref(0)
const closeup = ref(true)
const active = computed(() => examples[part.value][school.value])
const surface = computed(() => textures[texture.value])
const photos = computed(() => mode.value === 0 ? examples[part.value] : [surface.value.image])

function crop(item: Sample) {
  if (!closeup.value) return { objectFit: 'contain' as const }
  const offset = (n: number) => Math.max((1-item.zoom)/2, Math.min((item.zoom-1)/2, (0.5-n/100)*item.zoom))
  return { objectPosition: item.position, transform: `translate(${offset(item.x)*100}%, ${offset(item.y)*100}%) scale(${item.zoom})` }
}
</script>

<template>
  <StudyPanel title="制表工艺对照台" v-slot="{ expanded, expand }">
    <section id="craft-lab" class="craft" aria-label="制表工艺对照台">
      <div class="tools">
        <div class="choices modes">
          <button v-for="(label,i) in modes" :key="label" :aria-pressed="mode===i" @click="mode=i">{{ label }}</button>
        </div>
        <button v-if="!expanded" class="study-expand" @click="expand">展开对照 ↗</button>
      </div>
      <template v-if="mode!==2">
        <div v-if="mode===0" class="choices">
          <button v-for="(item,i) in parts" :key="item.name" :aria-pressed="part===i" @click="part=i">{{ item.name }}</button>
        </div>
        <div v-else class="choices">
          <button v-for="(item,i) in textures" :key="item.name" :aria-pressed="texture===i" @click="texture=i">{{ item.name }}</button>
        </div>
        <div v-if="mode===0" class="question">{{ parts[part].question }}</div>
        <div class="tools zoom">
          <span>点图放大</span>
          <div class="choices">
            <button :aria-pressed="!closeup" @click="closeup=false">看全貌</button>
            <button :aria-pressed="closeup" @click="closeup=true">看局部</button>
          </div>
        </div>
        <div class="samples" :class="{single:mode===1}">
          <div v-for="(item,i) in photos" :key="item.file" class="sample">
            <button class="frame" :aria-label="'放大查看'+item.name+item.title" @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()">
              <img :src="withBase(item.file)" :alt="item.name+' · '+item.title" :style="crop(item)" />
            </button>
            <button v-if="mode===0" class="caption" :aria-pressed="school===i" @click="school=i">
              {{ schools[i].name }}<b>{{ item.title }}</b>
            </button>
          </div>
          <div v-if="mode===1" class="note" aria-live="polite">
            <strong>{{ surface.image.name }} · {{ surface.name }}</strong>
            <div>{{ surface.text }}</div>
            <div class="check">验表时，{{ surface.check }}</div>
          </div>
        </div>
        <div v-if="mode===0" class="note" aria-live="polite">
          <strong>{{ active.name }} · {{ active.title }}</strong>
          <div>{{ active.detail }}</div>
          <a :href="withBase('/general/craftsmanship/'+parts[part].page)">继续学习{{ parts[part].name }}工艺 →</a>
        </div>
      </template>
      <template v-else>
        <div class="choices">
          <button v-for="(item,i) in schools" :key="item.name" :aria-pressed="school===i" @click="school=i">{{ item.name }}</button>
        </div>
        <div class="note" aria-live="polite">
          <strong>{{ schools[school].brand }}</strong>
          <div>{{ schools[school].focus }}</div>
        </div>
        <div v-for="[label,tip] in schools[school].checks" :key="label" class="row">
          <b>{{ label }}</b><span>{{ tip }}</span>
        </div>
        <div class="check">照片只能提供检查线索。判断原装状态，还需核对型号、实物和维修记录。</div>
      </template>
    </section>
  </StudyPanel>
</template>

<style scoped>
.craft {
  container-type: inline-size;
  margin: 18px 0;
  padding: clamp(10px, 2vw, 22px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  font-size: var(--reading-font-size, 16px);
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.craft button { min-height: 44px; font: inherit; color: var(--vp-c-text-2); border-radius: 9px; touch-action: manipulation }
.craft button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px }
.tools, .choices { display: flex; align-items: center; justify-content: space-between; gap: 4px }
.choices { background: var(--vp-c-bg-soft); border-radius: 11px; padding: 3px; font-size: .92em; align-items: stretch }
.choices button { flex: 1; padding: 4px; line-height: 1.4 }
.modes { background: none; flex: 1; padding: 0; font-weight: 600; font-size: 1em }
.tools:first-child { margin-bottom: 12px }
.craft button[aria-pressed=true] { background: var(--vp-c-bg); color: var(--vp-c-brand-1); box-shadow: 0 1px 4px #0001; font-weight: 600 }
.craft .modes button[aria-pressed=true] { background: var(--vp-c-brand-1); color: var(--vp-c-bg) }
.question { margin-top: 16px }
.zoom { color: var(--vp-c-text-2); margin: 10px 0; font-size: .94em }
.zoom button { padding-inline: 12px }
.samples { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(5px, 1.7cqw, 18px) }
.craft .frame { width: 100%; aspect-ratio: 1; display: block; overflow: hidden; background: var(--vp-c-bg-soft); cursor: zoom-in }
.craft .frame img { display: block; width: 100%; height: 100%; margin: 0; object-fit: cover; border-radius: 0 }
.craft .caption { display: block; width: 100%; padding: 9px 1px; margin-top: 6px; font-size: .9em }
.craft .caption b { display: block; color: var(--vp-c-text-1); font-size: 1.05em }
.craft .caption[aria-pressed=true] { background: var(--vp-c-brand-soft); box-shadow: inset 0 0 0 1px var(--vp-c-brand-1) }
.note { margin-top: 14px; padding: 14px; background: var(--vp-c-bg-soft); border-radius: 12px }
.note strong, .note a { display: block }
.note strong { margin-bottom: 5px }
.note a, .check { margin-top: 10px; font-size: .92em }
.check { color: var(--vp-c-text-2) }
.single { grid-template-columns: minmax(0, 42%) 1fr; align-items: center }
.single .note { margin: 0; background: none }
.row { display: grid; grid-template-columns: 7em 1fr; padding: 14px 0; border-bottom: 1px solid var(--vp-c-divider) }
@container (max-width: 540px) {
  .craft .study-expand { display: none }
  .single, .row { grid-template-columns: 1fr }
  .single .sample { width: min(100%, 320px); margin: auto }
  .single .note { padding: 8px 0 }
  .choices button { padding-inline: 1px }
  .zoom button { padding-inline: 10px }
}
@container (min-width: 541px) {
  .craft .study-expand { display: block; font-size: .9em; padding-inline: 12px }
}
</style>
