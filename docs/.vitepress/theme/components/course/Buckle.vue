<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import './course.css'
const brand = useData().page.value.relativePath.split('/')[1]
const lessons: Record<string, [string, string, string, string][]> = {
  'patek-philippe': [
    [
      'four',
      '四锁扣',
      '按两侧释放键，注意四个铜色锁合点先让开，折叠臂随后打开。',
      '对照 5740 的扣座，认清释放键与内部锁钩。',
    ],
    ['flip', '老式翻盖', '先掀开外侧保险盖，再打开内侧折叠臂。', '合扣时先收好折叠臂，再压下翻盖。'],
    ['press', '手雷压扣', '从扣盖边缘提起，观察扣舌离开扣座。', '看扣唇与座上的压合位置。'],
    ['buttons', '手雷双按', '左右两侧同时按压，观察按钮缩进和扣臂展开。', '检查按钮回弹，再把两侧扣臂压回。'],
  ],
  rolex: [
    ['easy', 'Easylink', '打开外盖，把折回的易调链节释放。', '短链节翻出，表带放长约 5 mm（见于日志、GMT、链带迪通拿等）。'],
    [
      'glide',
      'Glidelock',
      '以潜航者为例：打开扣盖，抬起带端沿齿槽滑动，再压回锁定。',
      '潜航者 10 格 × 2 mm ≈ 20 mm；游艇与新胶带迪配 Oysterflex 专属短滑轨（6 格 × 2.5 mm ≈ 15 mm）。',
    ],
    ['flex', 'Oysterflex', '移开黑色弹性体外层，看内藏钛镍合金片；点下方「正面 / 翻面」看贴腕缓冲鳍片。', '外层弹性体贴肤、内藏超弹性金属片不可剪裁，背面纵向缓冲鳍片稳固表头。'],
  ],
  'audemars-piguet': [
    ['quick', '离岸型快拆', '点击「翻看背面释放片」或上下拖动翻面，按下表耳背面的金属释放片让卡爪松开。', '沿表带方向抽出带头，装回后务必轻拉表带两端复核锁止。'],
    ['fold', '双按蝴蝶扣', '按压扣座两侧的隐藏释放键，同步打开左右两侧折叠臂。', '合扣时依次压回两侧扣臂，确认卡爪锁紧、贵金属款核扣内成色印记。'],
    ['links', '陶瓷链节', '拉开暗黑陶瓷链节，观察内藏金属轴销与轴孔的横向穿插位置。', '陶瓷脆硬不可抛补，转到侧面细查销孔边缘与 45° 倒角有无微崩。'],
  ],
  'richard-mille': [
    [
      'lug',
      '带头螺丝',
      '看螺丝、轴和带头怎样固定。转动模型找到侧面的连接处。',
      '对照实物观察带头孔位与螺丝槽口。',
    ],
    ['fold', '折叠扣', '打开两侧折叠臂，看胶带接到扣座的地方。', '检查转轴和带尾，再合上折叠扣。'],
    ['pin', '针扣', '提起扣针，找到带孔。', '调整带尾后，让扣针落入对应的孔。'],
  ],
}
const items = lessons[brand],
  idx = ref(0),
  mode = computed(() => items[idx.value][0])
const open = ref(false),
  explode = ref(false),
  angle = ref(-26),
  tilt = ref(52),
  slide = ref(0),
  locked = ref(true)
const hinge = computed(() => ['four', 'buttons', 'press', 'flip', 'fold'].includes(mode.value))
const link = computed(() => ['lug', 'quick', 'links'].includes(mode.value))
const rubber = computed(() => ['quick', 'lug', 'buttons', 'press', 'flex', 'pin'].includes(mode.value))
function reset() {
  open.value = explode.value = false
  angle.value = -26
  tilt.value = 52
  slide.value = 0
  locked.value = true
}
watch(idx, reset)
function toggle() {
  if (!open.value || locked.value) {
    explode.value = false
    open.value = !open.value
  }
}
let lastX = 0,
  lastY = 0
function grab(e: PointerEvent) {
  lastX = e.clientX
  lastY = e.clientY
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function move(e: PointerEvent) {
  if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return
  angle.value += e.clientX - lastX
  tilt.value = Math.max(-160, Math.min(160, tilt.value + lastY - e.clientY))
  lastX = e.clientX
  lastY = e.clientY
}
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="表带与表扣三维结构">
    <div class="pp-nav">
      <button v-for="(row, i) in items" :key="i" :aria-pressed="i === idx" @click="idx = i">{{ row[1] }}</button>
    </div>
    <div>{{ items[idx][2] }}</div>
    <div
      class="space"
      :class="[{ open, explode, rubber, locked, ceramic: mode === 'links' }, mode]"
      @pointerdown="grab"
      @pointermove="move"
      aria-label="拖动旋转三维模型"
    >
      <div class="model" :style="{ transform: 'rotateX(' + tilt + 'deg) rotateZ(' + angle + 'deg)' }">
        <template v-if="hinge">
          <div class="box base"></div>
          <div
            v-for="side in [1, -1]"
            :key="side"
            class="mount"
            :style="{ transform: 'rotateZ(' + (side === 1 ? 0 : 180) + 'deg)' }"
          >
            <div class="box strap"></div>
            <div class="box hinge"></div>
            <div class="arm">
              <div class="box beam"></div>
              <div class="box wing"></div>
              <div class="box tooth" v-for="y in [-18, 18]" :key="y" :style="{ top: y + 'px' }"></div>
            </div>
            <div v-if="['four', 'buttons', 'fold'].includes(mode)" class="box push"></div>
            <div
              v-for="y in ['four', 'buttons', 'fold'].includes(mode) ? [-18, 18] : []"
              :key="y"
              :style="{ top: y + 'px' }"
              class="box hook"
            ></div>
          </div>
          <div v-if="mode === 'flip'" class="box lid"></div>
          <div v-for="x in [-49, 49]" :key="'line' + x" class="guide" :style="{ left: x + 'px' }"></div>
        </template>
        <template v-else-if="mode === 'pin'">
          <div class="box band"></div>
          <div class="frame-buckle"></div>
          <div v-for="x in [20, 55, 90]" :key="x" class="hole" :style="{ left: x + 'px' }"></div>
          <div class="box needle"></div>
        </template>
        <template v-else-if="link">
          <div class="box housing"></div>
          <div class="box connector"></div>
          <div class="box tenon"></div>
          <div v-if="mode !== 'quick'" class="axle"></div>
          <div v-else class="box trigger"></div>
        </template>
        <template v-else-if="mode === 'flex'">
          <div class="box band"></div>
          <div class="box core"></div>
          <div class="box shell"></div>
          <div class="box pad" v-for="y in [-27, 16]" :key="y" :style="{ top: y + 'px' }"></div>
        </template>
        <template v-else>
          <div class="box track"></div>
          <div
            v-if="mode === 'glide'"
            v-for="i in 11"
            :key="i"
            class="box slot"
            :style="{ left: -68 + i * 10 + 'px' }"
          ></div>
          <div
            class="box slider"
            :style="{
              transform:
                'translate3d(' +
                (mode === 'easy' ? (open ? 34 : 0) : slide * 10) +
                'px,0,' +
                (locked ? 13 : 31) +
                'px)',
            }"
          ></div>
          <div v-if="mode === 'easy'" class="box foldback"></div>
          <div class="box cover"></div>
        </template>
      </div>
    </div>
    <div class="pp-row">
      <button class="active" :disabled="!locked" @click="toggle">
        {{ open ? '复原结构' : hinge ? '打开表扣' : mode === 'glide' ? '打开滑轨' : '展开结构' }}
      </button>
      <button v-if="hinge" :aria-pressed="explode" @click="explode = !explode; if (explode) open = false">分层看</button>
      <button @click="tilt = ['flex', 'quick'].includes(mode) ? (tilt > 110 ? 52 : 155) : tilt === 5 ? 68 : 5">
        {{
          mode === 'flex'
            ? tilt > 110
              ? '翻回正面'
              : '翻看背面缓冲鳍'
            : mode === 'quick'
              ? tilt > 110
                ? '翻回正面'
                : '翻看背面释放片'
              : '正面 / 侧面'
        }}
      </button><button @click="reset">复位</button>
    </div>
    <template v-if="mode === 'glide'">
      <label
        >放长约 {{ slide * 2 }} mm<input
          class="ring"
          type="range"
          min="0"
          max="10"
          :disabled="locked || !open"
          v-model.number="slide"
      /></label>
      <button :disabled="!open" @click="locked = !locked">{{ locked ? '抬起带端' : '压回锁定' }}</button>
    </template>
    <div class="hint">{{ open ? items[idx][3] : '在模型上左右拖动转向，上下拖动翻面。铜色标出活动部件。' }}</div>
  </section>
</template>
<style scoped>
.space {
  height: clamp(235px, 66cqw, 310px);
  background: var(--reading-buckle-stage, radial-gradient(ellipse at center, #f4f1e9, #e4dfd5));
  position: relative;
  perspective: 790px;
  overflow: hidden;
  touch-action: none;
  cursor: grab;
  border-radius: 10px;
}
.space:after {
  content: '';
  position: absolute;
  inset: 64% 17% 14%;
  border-radius: 50%;
  background: #17243026;
  filter: blur(20px);
}
.model,
.model div {
  position: absolute;
  transform-style: preserve-3d;
  transition: transform 0.68s cubic-bezier(0.3, 0.07, 0.2, 1);
}
.model {
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  transition: none;
  z-index: 1;
}
@container (max-width:330px) {
  .model {
    scale: 0.76;
  }
}
@container (max-width:265px) {
  .model {
    scale: 0.64;
  }
}
.box {
  --metal: linear-gradient(112deg, #526475, #c0c8ce 15%, #fcfcfb 32%, #9ba8b2 54%, #ede8dc 83%, #657689);
  --d: 7px;
  background: var(--metal);
  border-radius: 3px;
  box-shadow:
    0 0 0 1px #38465599,
    inset 0 1px 2px white;
}
.box:before,
.box:after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--metal);
  border: 1px solid #3b5063;
  border-radius: inherit;
  transform: translateZ(calc(-1 * var(--d)));
  filter: brightness(0.72);
}
.box:after {
  inset: 0 0 auto;
  height: var(--d);
  transform-origin: top;
  transform: rotateX(-90deg);
  box-shadow: 0 var(--w, 0px) #667480;
}
.guide {
  width: 1px;
  height: 94px;
  top: -47px;
  background: #b49353;
  opacity: 0;
  transform: rotateX(90deg) translateY(22px);
}
.explode .guide {
  opacity: 0.8;
}
.base {
  width: 150px;
  height: 78px;
  left: -75px;
  top: -39px;
  transform: translateZ(-9px);
  --d: 13px;
}
.strap {
  width: 63px;
  height: 64px;
  left: 75px;
  top: -32px;
}
.rubber .strap,
.band,
.rubber .connector,
.shell,
.pad {
  --metal: linear-gradient(104deg, #1d262e, #445461, #16232b);
}
.ceramic .housing,
.ceramic .connector,
.ceramic .tenon {
  --metal: linear-gradient(115deg, #12161b, #2b323b 38%, #47505c 52%, #1d2229 76%, #0c0f13);
}
.hinge {
  left: 65px;
  top: -34px;
  width: 9px;
  height: 68px;
  border-radius: 7px;
}
.arm {
  left: 70px;
  transform: translateZ(7px);
  transition-delay: 0s !important;
}
.open .arm {
  transform: translateZ(7px) rotateY(105deg);
  transition-delay: 0.27s !important;
}
.flip.open .arm {
  transition-delay: 0.54s !important;
}
.explode .arm {
  transform: translateZ(50px) rotateY(23deg);
}
.beam {
  top: -21px;
  left: -65px;
  width: 66px;
  height: 42px;
}
.wing {
  top: -33px;
  left: -68px;
  width: 55px;
  height: 66px;
  transform: translateZ(8px);
}
.tooth {
  left: -59px;
  height: 8px;
  width: 9px;
  transform: translateZ(-7px);
  --d: 11px;
}
.hook,
.push,
.lid,
.core,
.trigger,
.tenon,
.needle,
.slot,
.foldback {
  --metal: linear-gradient(135deg, #ab652b, #ffdb95, #bd804c);
}
.hook {
  left: 14px;
  height: 9px;
  width: 17px;
  transform: translateZ(-5px);
}
.push {
  left: -19px;
  top: -49px;
  height: 11px;
  width: 38px;
  border-radius: 6px;
  transform: translateZ(0);
}
.hook,
.push,
.lid {
  transition-delay: 0.42s !important;
}
.open .push {
  transform: translateY(9px);
  transition-delay: 0s !important;
}
.open .hook {
  transform: translate3d(-12px, 0, -8px);
  transition-delay: 0s !important;
}
.explode .hook {
  transform: translateZ(10px);
}
.lid {
  width: 60px;
  height: 53px;
  left: -30px;
  top: -26px;
  transform-origin: top;
  transform: translateZ(16px);
}
.open .lid {
  transform: translateZ(16px) rotateX(132deg);
  transition-delay: 0s !important;
}
.band,
.shell {
  left: -115px;
  top: -37px;
  width: 230px;
  height: 74px;
}
.core {
  width: 211px;
  height: 38px;
  left: -106px;
  top: -19px;
  transform: translateZ(5px);
}
.shell {
  transform: translateZ(13px);
}
.open .core {
  transform: translateZ(31px);
}
.open .shell {
  transform: translateZ(69px);
}
.pad {
  width: 134px;
  left: -67px;
  height: 12px;
  transform: translateZ(-8px);
}
.frame-buckle {
  width: 92px;
  height: 102px;
  left: -48px;
  top: -51px;
  border: 9px solid #a4b1b8;
  box-shadow: 0 4px 0 #566573;
  border-radius: 20px;
  transform: translateZ(14px);
}
.hole {
  width: 12px;
  height: 12px;
  top: -6px;
  border-radius: 50%;
  background: black;
  transform: translateZ(2px);
}
.needle {
  width: 82px;
  height: 6px;
  left: -43px;
  top: -3px;
  transform: translateZ(17px);
  transform-origin: left;
}
.open .needle {
  transform: translateZ(17px) rotateY(-52deg);
}
.housing {
  width: 115px;
  height: 110px;
  left: -106px;
  top: -55px;
  --d: 21px;
}
.connector {
  width: 107px;
  height: 63px;
  left: 12px;
  top: -31px;
  --d: 15px;
}
.tenon {
  width: 43px;
  height: 25px;
  left: -14px;
  top: -13px;
  transform: translateZ(5px);
}
.axle {
  height: 132px;
  width: 8px;
  background: linear-gradient(90deg, #875128, #ffc077, #583019);
  border-radius: 5px;
  transform: translateZ(9px);
}
.axle {
  top: -66px;
}
.open .axle {
  transform: translate3d(0, -80px, 37px);
}
.open .connector {
  transform: translateX(34px);
  transition-delay: 0.25s;
}
.open .tenon {
  transform: translate3d(34px, 0, 17px);
  transition-delay: 0.25s;
}
.trigger {
  left: 0;
  top: -24px;
  width: 20px;
  height: 48px;
  transform: translateZ(-12px);
}
.open .trigger {
  transform: translate3d(-14px, 0, -4px);
}
.track,
.cover {
  width: 180px;
  height: 90px;
  left: -125px;
  top: -45px;
}
.cover {
  transform-origin: top;
  transform: translateZ(22px);
}
.open .cover {
  transform: translateZ(22px) rotateX(85deg);
}
.slider {
  width: 82px;
  left: -94px;
  top: -21px;
  height: 42px;
}
.slot {
  width: 5px;
  top: -36px;
  height: 72px;
  transform: translateZ(6px);
}
.foldback {
  width: 34px;
  height: 47px;
  top: -24px;
  left: -12px;
  transform: translateZ(16px);
  transform-origin: right;
}
.open .foldback {
  transform: translateZ(16px) rotateY(180deg);
}
</style>
