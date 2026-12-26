<script setup lang="ts">
import { computed, ref, useId, watch, onBeforeUnmount } from 'vue'
import { useData, withBase } from 'vitepress'
import './course.css'
type Process = [id: string, name: string, src: string, guide: string, steps: string[]]
const processes: Record<string, Process[]> = {
  'patek-philippe': [
    [
      'hob',
      '巴黎钉纹',
      'patek-philippe/study/6119_1.jpg',
      '把 6119 的窄表圈展开看。两组相交的沟槽，在交点之间留下凸起。',
      ['沿一个方向等距开槽。', '换向切过原有纹路。', '看相邻斜面，顶端收成小尖。'],
    ],
    [
      'edge',
      '手工倒角',
      'patek-philippe/craftsmanship/patek-chr-29-535-ps-movement-macro.jpg',
      '对照机芯夹板的亮边。左边看横截面，右边留意倒角宽度。',
      ['沿直角锉出斜面。', '逐级研磨，把锉痕磨细。', '抛出连续亮边。转角处也要看收口。'],
    ],
    [
      'enamel',
      '掐丝珐琅',
      'patek-philippe/craftsmanship/patek-5231j-cloisonne-enamel-dial.jpg',
      '金丝围出色块，海岸线就是分界。逐步看填釉和烧制。',
      ['按轮廓弯折金丝。', '分格填入不同颜色的釉料。', '反复烧制、补釉，修整表面。'],
    ],
  ],
  'richard-mille': [
    [
      'case',
      '三层表壳',
      'richard-mille/craftsmanship/rm-35-03-sport-mode-curved-case.jpg',
      '从侧面看表圈、中壳与底盖。拖动进度将三层装回。',
      ['把表圈和底盖沿孔位对正。', '中壳上下的密封圈就位。', '三层合拢，留意接缝。'],
    ],
    [
      'edge',
      '钛桥板倒角',
      '/images/general/craftsmanship/movement/rm-67-01-titanium-movement.jpg',
      '对照五级钛镂空桥板的微喷砂暗面与外缘抛光亮边，看硬钛倒角怎样做出反差。',
      ['沿硬钛桥板直角锉出均匀斜面。', '逐级细磨消除锉痕，保持棱线挺直。', '手工抛出连续亮边，与深灰暗面形成明暗对比。'],
    ],
    [
      'spline',
      '五齿花键螺丝',
      '/images/general/craftsmanship/case/richard-mille-rm67-01-case-spline.jpg',
      '正视五齿星形螺丝头看专用批头啮合，侧视螺杆看三片壳体怎样定扭夹紧。',
      ['专用五齿花键批头与槽口对正。', '批头完整贴合五瓣凹槽，均匀传递扭矩。', '螺头落座，防拧偏压裂拱形表镜或脆硬表圈。'],
    ],
  ],
  rolex: [
    [
      'flute',
      '三角坑纹圈',
      '/images/general/craftsmanship/case/rolex-day-date-fluted-bezel.jpg',
      '把一段表圈放大，看相邻斜面为什么交替明暗。',
      ['沿圆周等分定位。', '相邻斜面相交成棱。', '光源移动，亮面随角度交替。'],
    ],
    [
      'ceramic',
      '陶瓷圈刻度',
      'rolex/study/126610ln-macro.jpg',
      '从凹下去的数字看 PVD 金属镀层（钢款镀铂金银白、金款镀金）。拖到最后看平面多余镀层怎样被抛去。',
      ['制出凹刻度，高温烧结 Cerachrom 陶瓷。', '真空 PVD 沉积贵金属薄层，覆盖凹槽与表面。', '钻石抛磨去掉平面镀层，仅凹槽内留下金属刻度。'],
    ],
    [
      'seal',
      '蚝式密封',
      'rolex/study/126610ln-side.jpg',
      '剖面里看表冠旋入和密封圈受压。图中橙色表示密封圈。',
      ['表冠旋开，露出把管。', '螺纹啮合，表冠向壳体靠拢。', '表冠就位，端面密封圈受压。'],
    ],
  ],
  'audemars-piguet': [
    [
      'bolt',
      '八角表圈',
      'audemars-piguet/study/15510-screws.jpg',
      '看正面的六角头怎样卡在沉孔里，再看背面的圆螺母。',
      ['八枚六角头沿表圈定位。', '螺杆穿过组件，压合密封垫。', '从背面拧紧圆螺母，正面槽向保持不变。'],
    ],
    [
      'tile',
      '格纹盘',
      'audemars-piguet/craftsmanship/ap-tapisserie-blue-dial-macro.jpg',
      '小/大格纹由古董仿形机刻出截顶方台与菱形底纹；离岸型特大格纹则采用现代高精度冲压。',
      ['古董仿形机带动刀具沿一组方向走刀。', '交叉切出截顶方台，沟槽内保留菱形细网纹。', '切换格纹大小对照（特大格纹离岸款改用精密冲压）。'],
    ],
    [
      'frost',
      '霜金锤击',
      'audemars-piguet/craftsmanship/ap-frosted-gold-double-balance-macro.jpg',
      '钻石尖工具反复敲击金面。密集小凹点把光反射到不同方向。',
      ['先看平整金面上的反光。', '尖端逐点敲出细小凹坑。', '移动光线，观察不同点位的闪光。'],
    ],
  ],
}
const items = processes[useData().page.value.relativePath.split('/')[1]]
const index = ref(0),
  pct = ref(0),
  playing = ref(false),
  density = ref(1)
const item = computed(() => items[index.value]),
  id = computed(() => item.value[0]),
  p = computed(() => pct.value / 100)
const stage = computed(() => Math.min(2, Math.floor(p.value * 3)))
const t = (i: number) => Math.min(1, Math.max(0, 3 * p.value - i))
const cols = computed(() => (id.value === 'tile' ? [12, 8, 6][density.value] : 10))
const side = computed(() => 240 / cols.value)
const empty = computed(() => 1 - t(0))
let frame = 0
function stop() {
  cancelAnimationFrame(frame)
  playing.value = false
}
function seek(x: number) {
  stop()
  pct.value = x
}
function play() {
  if (playing.value) {
    stop()
    return
  }
  if (pct.value >= 100) pct.value = 0
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    seek([33, 66, 100][stage.value] + (stage.value < 2 ? 1 : 0))
    return
  }
  const offset = performance.now() - pct.value * 64
  playing.value = true
  function tick(n: number) {
    pct.value = Math.min(100, Math.max(0, (n - offset) / 64))
    if (pct.value < 100) frame = requestAnimationFrame(tick)
    else stop()
  }
  frame = requestAnimationFrame(tick)
}
watch(index, () => seek(0))
onBeforeUnmount(stop)
const angle = (i: number, n: number) => (360 * i) / n
const ring = (radius: number, n: number, offset = 0) =>
  Array.from({ length: n }, (_, i) =>
    [
      Math.cos(((i + 0.5) * 2 * Math.PI) / n) * radius + offset,
      Math.sin(((i + 0.5) * 2 * Math.PI) / n) * radius,
    ].join(','),
  ).join(' ')
const point = (i: number) => [((i * 97) % 248) + 36, ((i * 41) % 124) + 51]
const uid = useId()
const satinId = `craft-satin-${uid}`
const alloyId = `craft-alloy-${uid}`
function gridSize(i: number) {
  density.value = i
  seek(100)
}
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="工艺分步演示">
    <div class="pp-nav">
      <button v-for="(row, i) in items" :key="i" :aria-pressed="index === i" @click="index = i">
        {{ row[1] }}
      </button>
    </div>
    <div>{{ item[3] }} 点「演示」连看三步，也可以拖动进度。</div>
    <div class="pp-split">
      <svg viewBox="0 0 320 216" class="stage" role="img" :aria-label="item[1] + item[4][stage]">
        <defs>
          <linearGradient :id="satinId">
            <stop stop-color="#61707d" />
            <stop offset=".28" stop-color="#f6fafc" />
            <stop offset=".67" stop-color="#8996a0" />
            <stop offset="1" stop-color="#cdd5dc" />
          </linearGradient>
          <linearGradient :id="alloyId" x2="0" y2="1">
            <stop stop-color="#a66b37" />
            <stop offset=".45" stop-color="#ffe2aa" />
            <stop offset="1" stop-color="#aa6f47" />
          </linearGradient>
        </defs>
        <g v-if="id === 'hob'" transform="translate(40 58)">
          <rect width="240" height="100" rx="10" :fill="`url(#${satinId})`" stroke="#43515b" />
          <rect x="0" y="16" width="240" height="68" fill="#8998a4" />
          <path d="M0 16H240M0 84H240" stroke="#f8fafc" stroke-width="2" />
          <path
            v-for="i in 9"
            :key="'hc' + i"
            :d="'M' + 24 * i + ' 16v' + 68 * t(0)"
            stroke="#293d49"
            stroke-width="1.8"
          />
          <path :d="'M0 50h' + 240 * t(1)" stroke="#263c4b" stroke-width="2" />
          <g v-for="row in 2" :key="'hr' + row" :opacity="t(2)">
            <g
              v-for="col in 10"
              :key="'hcell' + row + '-' + col"
              :transform="'translate(' + (col - 1) * 24 + ' ' + (16 + (row - 1) * 34) + ')'"
            >
              <path d="M1 1H23V33H1Z" fill="#8495a1" />
              <path d="M1 1H23L12 17Z" fill="#fcfbf3" />
              <path d="M1 33H23V1L12 17Z" fill="#3f5869" />
              <path d="M1 33L12 17L23 33Z" fill="#192e43" />
            </g>
          </g>
          <path
            v-if="stage < 2"
            :transform="
              stage === 0
                ? 'translate(48 ' + (16 + 68 * t(0)) + ')'
                : 'translate(' + 240 * t(1) + ' 50) rotate(-90)'
            "
            d="M0 0l-6 -21h12Z"
            fill="#b06b39"
            stroke="#683f1c"
          />
          <text x="120" y="120" text-anchor="middle" fill="#43515b" font-size="11">6119 表圈 · 精确两排巴黎钉纹 ＋ 外缘细光面</text>
        </g>
        <g v-else-if="id === 'tile'" transform="translate(40 48)">
          <rect width="240" height="120" fill="#557387" />
          <path
            v-for="i in cols - 1"
            :key="i"
            :d="'M' + side * i + ' 0v' + 120 * t(0)"
            stroke="#293d49"
            stroke-width="2"
          />
          <path
            v-for="i in cols / 2 - 1"
            :key="i"
            :d="'M0 ' + side * i + 'h' + 240 * t(1)"
            stroke="#263c4b"
            stroke-width="2"
          />
          <g
            v-for="i in (cols * cols) / 2"
            :key="'cell' + i"
            :transform="
              'translate(' +
              ((i - 1) % cols) * side +
              ' ' +
              Math.floor((i - 1) / cols) * side +
              ') scale(' +
              side / 24 +
              ')'
            "
            :opacity="t(2)"
          >
            <path d="M1 1H23V23H1Z" fill="#8495a1" />
            <path d="M1 1H23L12 12Z" fill="#fcfbf3" />
            <path d="M1 23H23V1L12 12Z" fill="#3f5869" />
            <path d="M1 23L12 12L23 23Z" fill="#192e43" />
            <rect x="4" y="4" width="16" height="16" fill="#36546b" />
          </g>
          <path
            v-if="stage < 2"
            :transform="
              stage === 0
                ? 'translate(' + side * 2 + ' ' + 120 * t(0) + ')'
                : 'translate(' + 240 * t(1) + ' ' + side * 2 + ') rotate(-90)'
            "
            d="M0 0l-6 -23h12Z"
            fill="#b06b39"
            stroke="#683f1c"
          />
        </g>
        <g v-else-if="id === 'edge'">
          <path
            :d="'M30 175V67H' + (135 - 36 * t(0)) + 'L135 ' + (67 + 36 * t(0)) + 'V175Z'"
            :fill="`url(#${satinId})`"
            stroke="#43515b"
          />
          <path
            :d="'M' + (135 - 36 * t(0)) + ' 67L135 ' + (67 + 36 * t(0))"
            :stroke="stage === 2 ? '#fff' : '#af743c'"
            stroke-width="5"
          />
          <path d="M172 178V50H286V178Z" :fill="`url(#${satinId})`" />
          <rect x="172" y="50" width="16" height="128" :fill="stage === 2 ? '#fff' : '#bd925d'" :opacity="t(0)" />
          <path
            v-for="i in 24"
            :key="i"
            :d="'M172 ' + (54 + 5 * (i - 1)) + 'l16 -3'"
            stroke="#263b48"
            :opacity="t(0) * (1 - t(1))"
          />
          <g
            :transform="
              'translate(' +
              (135 - 18 * t(0)) +
              ' ' +
              (67 + 18 * t(0)) +
              ') rotate(45) translate(' +
              Math.sin(p * 40) * 16 +
              ' -6)'
            "
          >
            <rect
              x="-50"
              y="-12"
              width="100"
              height="12"
              rx="3"
              :fill="['#5f635c', '#bb8353', '#fffdf3'][stage]"
            />
          </g>
        </g>
        <g v-else-if="id === 'enamel'">
          <circle cx="160" cy="108" r="89" :fill="`url(#${alloyId})`" />
          <circle cx="160" cy="108" r="81" fill="#fff3d8" />
          <g :opacity="t(1)">
            <circle cx="160" cy="108" r="81" fill="#236486" />
            <path
              d="M101 69 Q132 80 148 47L190 54 183 80 209 98 168 112 151 162 129 140 133 118 114 113Z"
              fill="#64a49b"
            />
            <path d="M137 90L168 112L183 80 157 71Z" fill="#ddb371" />
          </g>
          <path
            d="M101 69 Q132 80 148 47L190 54 183 80 209 98 168 112 151 162 129 140 133 118 114 113Z M137 90L168 112L183 80 157 71Z"
            pathLength="1"
            :stroke-dasharray="t(0) + ' 1'"
            fill="none"
            stroke="#ce9a48"
            stroke-width="2.8"
            stroke-linejoin="round"
          />
          <circle cx="160" cy="108" r="81" fill="#fc853d" :opacity="Math.sin(t(2) * Math.PI) * 0.58" />
          <path
            d="M104 91Q121 44 176 46"
            fill="none"
            stroke="white"
            stroke-width="7"
            stroke-linecap="round"
            :opacity="t(2) * 0.65"
          />
        </g>
        <g v-else-if="id === 'tpt'">
          <g v-for="i in 10" :key="i" :transform="'translate(36 ' + (169 - i * (7 + 7 * (1 - t(1)))) + ')'">
            <path :d="'M0 0H' + (240 - i * 7 * t(2)) + 'l-5 7H0Z'" :fill="i % 2 ? '#344455' : '#899aa7'" />
            <path
              v-for="j in 17"
              :key="j"
              :d="'M' + 10 * (j - 1) + ' 1l' + (i % 2 ? 6 : -2) + ' 5'"
              stroke="#dde6ea"
              opacity=".5"
            />
          </g>
          <path
            v-if="stage === 2"
            :d="'M' + (276 - 70 * t(2)) + ' 102l' + 70 * t(2) + ' 63'"
            stroke="#d8943c"
            stroke-width="4"
          />
        </g>
        <g v-else-if="id === 'case'">
          <g
            v-for="(f, i) in ['#576572', '#203444', '#e2d8bc']"
            :key="i"
            :transform="'translate(0 ' + (1 - i) * (23 + 45 * empty) + ' )'"
          >
            <path d="M48 101Q160 71 272 101V121Q160 96 48 121Z" :fill="f" stroke="#566576" />
            <path
              v-if="i < 2"
              d="M58 99Q160 73 262 99"
              stroke="#d07838"
              stroke-width="4"
              fill="none"
              :opacity="t(1)"
            />
          </g>
          <g v-for="x in [70, 250]" :key="x" :transform="'translate(' + x + ' ' + (-62 + 62 * t(2)) + ')'">
            <path d="M0 76v62" stroke="#748292" stroke-width="6" />
            <rect x="-10" y="68" width="20" height="9" rx="2" :fill="`url(#${satinId})`" />
          </g>
        </g>
        <g v-else-if="id === 'spline' || id === 'bolt'">
          <g transform="translate(97 106)">
            <template v-if="id === 'bolt'">
              <polygon :points="ring(87, 8)" :fill="`url(#${satinId})`" stroke="#37454e" />
              <circle r="58" fill="#2b4157" />
              <g v-for="i in 8" :key="i" :transform="'rotate(' + (i * 45 + 22.5) + ') translate(0 -70)'">
                <polygon :points="ring(8, 6)" :fill="stage ? '#f3e6ce' : '#87919e'" stroke="#435666" />
                <path d="M-6 0h12" stroke="#344353" stroke-width="1.6" />
              </g>
            </template>
            <g v-else :transform="'rotate(' + (t(1) * 360 + t(2) * 72) + ')'">
              <circle r="66" :fill="`url(#${satinId})`" />
              <circle r="38" fill="#283844" />
              <rect
                v-for="i in 5"
                :key="i"
                x="-10"
                y="-50"
                width="20"
                height="32"
                rx="8"
                :transform="'rotate(' + 72 * i + ')'"
                fill="#283844"
              />
              <g :opacity="t(0)" :transform="'rotate(' + 36 * empty + ')'">
                <rect
                  v-for="i in 5"
                  :key="i"
                  x="-8"
                  y="-46"
                  width="16"
                  height="46"
                  rx="6"
                  :transform="'rotate(' + 72 * i + ')'"
                  fill="#d6aa66"
                />
              </g>
            </g>
          </g>
          <g transform="translate(247 0)">
            <rect x="-44" y="72" width="88" height="24" :fill="`url(#${satinId})`" stroke="#435666" />
            <rect x="-40" y="96" width="80" height="6" fill="#26313a" />
            <rect x="-44" y="102" width="88" height="28" :fill="`url(#${satinId})`" stroke="#435666" />
            <rect x="-44" y="132" width="88" height="20" :fill="`url(#${satinId})`" stroke="#435666" />
            <g :transform="'translate(0 ' + (-36 + 36 * t(1)) + ')'">
              <rect x="-18" y="57" width="36" height="15" rx="3" fill="#b5986b" />
              <rect x="-6" y="72" width="12" height="86" fill="#506478" />
              <path v-for="i in 14" :key="i" :d="'M-6 ' + (78 + i * 5) + 'l12 -3'" stroke="white" />
            </g>
            <g v-if="id === 'bolt'" :transform="'translate(0 ' + (186 - 34 * t(2)) + ')'">
              <rect x="-20" width="40" height="18" rx="5" :fill="`url(#${alloyId})`" stroke="#6d4c25" />
              <path :d="'M' + Math.sin(t(2) * 16) * 14 + ' 1v16'" stroke="#6d4c25" stroke-width="3.6" />
            </g>
          </g>
        </g>
        <g v-else-if="id === 'flute'" transform="translate(160 108)">
          <circle r="78" :stroke="`url(#${satinId})`" stroke-width="28" fill="#19364a" />
          <g v-for="i in 44" :key="i" :transform="'rotate(' + angle(i, 44) + ')'">
            <path
              d="M0 -92L-6 -64H0Z"
              fill="#fffbee"
              :opacity="0.2 + 0.74 * t(1) * Math.abs(Math.sin(i / 7 + t(2) * 4))"
            />
            <path d="M0 -92V-64H6Z" fill="#24323f" :opacity="t(1) * 0.85" />
            <path d="M0 -92V-63" stroke="#5b6164" :opacity="t(0)" />
          </g>
        </g>
        <g v-else-if="id === 'ceramic'">
          <rect x="30" y="24" width="260" height="74" rx="12" fill="#152736" />
          <text
            x="155"
            y="76"
            text-anchor="middle"
            style="font-size: 42px"
            :style="{ fill: t(1) > 0.4 ? '#faf1d4' : '#415461' }"
          >
            |　30　|
          </text>
          <path :d="'M30 145H113V' + (145 + 24 * t(0)) + 'H172V145H290V192H30Z'" fill="#162433" />
          <path d="M30 145H113V169H172V145H290" stroke="#dfe6ec" stroke-width="6" fill="none" :opacity="t(1)" />
          <path d="M30 145H113M172 145H290" stroke="#162433" stroke-width="7" :opacity="t(2)" />
          <rect v-if="stage === 2" :x="18 + 233 * t(2)" y="119" width="50" height="22" rx="6" :fill="`url(#${satinId})`" />
        </g>
        <g v-else-if="id === 'seal'">
          <path d="M25 32H87V82H181V138H87V188H25Z" :fill="`url(#${satinId})`" />
          <path d="M42 110H269" stroke="#425564" stroke-width="16" />
          <path
            v-for="i in 10"
            :key="i"
            :d="'M' + (90 + i * 8) + ' 80l7 9M' + (90 + i * 8) + ' 140l7 -9'"
            stroke="#576b7c"
            stroke-width="4"
          />
          <ellipse
            v-for="i in [83, 137]"
            :key="i"
            cx="187"
            :cy="i"
            :rx="10 - 4 * t(2)"
            :ry="7 + 4 * t(2)"
            fill="#be6534"
          />
          <g :transform="'translate(' + (82 - 70 * t(1) - 12 * t(2)) + ',0)'">
            <path d="M93 55H232V165H93V139H193V81H93Z" :fill="`url(#${satinId})`" stroke="#35475d" />
            <path v-for="i in 6" :key="i" :d="'M200 ' + (64 + i * 13) + 'h30'" stroke="#4e697a" stroke-width="4" />
          </g>
        </g>
        <g v-else>
          <rect x="28" y="47" width="264" height="142" rx="8" :fill="`url(#${alloyId})`" />
          <rect
            v-if="stage === 0"
            :x="40 + 180 * t(0)"
            y="47"
            width="42"
            height="142"
            fill="#fff"
            opacity=".32"
          />
          <g v-for="i in Math.floor(t(1) * 340)" :key="i" :transform="'translate(' + point(i).join(' ') + ')'">
            <circle r="3.3" fill="#99602d" />
            <path d="M-3 0Q0 6 3 0" fill="#fff" :opacity="0.3 + 0.7 * Math.abs(Math.sin(i * 27 + t(2) * 7))" />
          </g>
          <path
            v-if="stage === 1"
            d="M0 0l-7 -15v-28H7v28Z"
            fill="#4f626c"
            :transform="
              'translate(' +
              point(Math.floor(t(1) * 340))[0] +
              ' ' +
              (point(Math.floor(t(1) * 340))[1] - 9 * Math.abs(Math.cos(p * 150))) +
              ')'
            "
          />
        </g>
      </svg>
      <div class="stack">
        <button
          class="frame pp-photo"
          aria-label="放大实物"
          @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
        >
          <img
            loading="lazy"
            :src="withBase(item[2].startsWith('/') ? item[2] : '/images/brands/' + item[2])"
            :alt="item[1] + '实物'"
            style="object-fit: cover; pointer-events: auto"
          />
        </button>
      </div>
    </div>
    <div class="pp-row" v-if="id === 'tile'">
      <button
        v-for="(n, i) in ['小格纹', '大格纹', '特大格纹']"
        :key="n"
        :aria-pressed="density === i"
        @click="gridSize(i)"
      >
        {{ n }}
      </button>
    </div>
    <div class="pp-note">{{ stage + 1 }} / 3　{{ item[4][stage] }}</div>
    <input aria-label="工艺进度" type="range" v-model.number="pct" min="0" max="100" class="ring" @input="stop" />
    <div class="pp-row">
      <button @click="seek(0)">复位</button
      ><button class="active" @click="play">{{ playing ? '暂停' : pct >= 100 ? '重播' : '演示' }}</button
      ><button @click="seek([34, 67, 100][stage])">下一步</button>
    </div>
  </section>
</template>
