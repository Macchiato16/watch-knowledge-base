<script setup lang="ts">
import { ref, useId } from 'vue'
import './diagram.css'

defineProps<{ details?: boolean }>()
const id = useId()
const paint = (name: string) => 'url(#' + id + '-' + name + ')'
const tab = ref(0)
const tightness = ref(0)
const worn = ref(0)
const angle = ref(0)
const texture = ref(0)
const active = ref(0)
const tabs = ['8 颗固定螺栓贯通原理（正面绝不可拧！）', '原厂刀锋倒角 vs 第三方翻新塌棱定损']
const textures = [
  ['Petite Tapisserie', '小格纹 (15202/16202)', 22, '古董仿形雕花机雕切。先看密集方台上的平顶微雕纹，再看沟槽里的菱形网纹。'],
  ['Grande Tapisserie', '大格纹 (15500/15510/26240)', 36, '同样由古董仿形雕花机雕切。经典中大格保留平顶，格间仍可见菱形底纹。'],
  ['Méga Tapisserie', '超大格纹 (15720 / 26238CD)', 66, '现代高精度冲压成型。大块方台起伏更深，搭配宽夜光时标（注意 26231 为 Lady Tapisserie，26238OR 为小格纹）。'],
  ['对比 · 巴黎钉纹', 'Clous de Paris', 32, '四个斜面汇成金字塔尖顶。皇橡格纹是截顶方台，辨别时看顶面，不只看格子大小。'],
] as const
const tips = [
  ['12 点 24K 电铸连体签名', 32, 18, '2022 年起在 15510、26240、15550、15551 等多款换代皇橡上采用 24K 金电铸连体贴花（并非全系无例外统一）。10 倍镜沿字脚找微米级连丝，查无溢胶。'],
  ['正面八角螺栓槽向与沉孔', 82, 32, '沿八角表圈逐颗看：槽向与内圆相切，槽口不应有拧动毛刺，六角沉孔的棱线应清晰锐利。'],
  ['佛罗伦萨锤击霜金 (.GG.)', 18, 68, '卡洛琳娜·布奇与爱彼联创，以钻石尖微锤敲出细密凹点。斜看八角棱线有无磨平的亮斑，霜金面严禁抛光。'],
  ['双摆轮手工锐利内角与 50 周年摆陀', 68, 82, '看 Cal. 3132 镂空桥板的手工内角，两道亮边应交成尖角，区别于 CNC 铣出的圆角。另查周年款：按型号和出厂记录核对 2022 年限定的 50 YEARS 镂空金陀，排查后换。'],
] as const
const hex = 'M-10 0L-5 -8.66H5L10 0L5 8.66H-5Z'
const corner = 'M12 18H162L268 124V194H12Z'
const rounded = 'M12 18H139Q166 18 184 37L249 102Q268 121 268 148V194H12Z'
</script>

<template>
  <section v-if="!details" class="ap-visual">
    <strong>8 颗六角固定螺栓贯通结构 ＋ 原厂倒角 vs 翻新塌棱实验室</strong>
    <div class="choices tabs">
      <button v-for="(name, i) in tabs" :key="name" :aria-pressed="tab === i" @click="tab = i">
        {{ name }}
      </button>
    </div>
    <div v-if="!tab">
      <div class="tiles">
        <svg viewBox="-132 -132 264 264" role="img" aria-label="正面八颗六角螺栓固定在八个顶角，槽向始终与内圆相切">
          <defs>
            <linearGradient :id="id + '-steel'" x2="1" y2="1">
              <stop stop-color="#718293" />
              <stop offset=".4" stop-color="#eef3f7" />
              <stop offset=".8" stop-color="#8b9baa" />
              <stop offset="1" stop-color="#dce4eb" />
            </linearGradient>
          </defs>
          <path d="M-49.75 -120H49.75L120 -49.75V49.75L49.75 120H-49.75L-120 49.75V-49.75Z"
            :fill="paint('steel')" stroke="#657788" stroke-width="3" />
          <circle r="88" fill="var(--vp-c-bg)" stroke="#536473" stroke-width="4" />
          <circle r="108" fill="none" stroke="#526779" stroke-dasharray="2 3" />
          <g v-for="i in 8" :key="i" :transform="'rotate(' + (22.5 + (i - 1) * 45) + ') translate(108 0)'">
            <path :d="hex" fill="#f6f7f8" stroke="#435565" stroke-width="1.7" />
            <path d="M0 -8V8" stroke="#344450" stroke-width="2.4" />
          </g>
          <text y="-23">正面 · 六角沉孔</text>
          <text y="5" class="red" font-weight="bold">绝不可拧！</text>
          <text y="31">槽向沿切线排列</text>
        </svg>
        <svg viewBox="0 0 264 264" role="img" aria-label="贯通剖面：固定螺栓穿过四层，背面圆形螺母旋转上移">
          <path d="M12 23H39V45H91V23H118V61H12Z" fill="#a0b0bf" stroke="#596b7a" />
          <rect x="16" y="61" width="98" height="13" fill="#15191e" stroke="#59636d" />
          <path d="M8 74H122V127H8Z" fill="#8195a8" />
          <path d="M12 128H118V158H12Z" fill="#b6c2cc" stroke="#596b7a" />
          <path d="M41 23H89V44H72V207H58V44H41Z" fill="#e5edf3" stroke="#475c6b" />
          <path v-for="i in 12" :key="i" d="M58 0L72 -4" :transform="'translate(0 ' + (158 + i * 4) + ')'" stroke="#506477" />
          <g :transform="'translate(0 ' + (1 - tightness / 100) * 30 + ')'">
            <rect x="39" y="158" width="52" height="22" rx="4" fill="#a8b9c8" stroke="#465767" />
            <path d="M40 175H90" stroke="#edf3f9" stroke-width="2" />
          </g>
          <text x="191" y="40">表圈六角沉孔</text>
          <text x="191" y="72">外露黑色橡胶防水垫圈</text>
          <text x="191" y="105">中壳</text>
          <text x="191" y="148">底盖</text>
          <g :transform="'translate(191 199) rotate(' + (31 + tightness * 5.4) + ')'">
            <circle r="28" fill="#c7d3dc" stroke="#607383" stroke-width="3" />
            <path d="M-26 0H26" stroke="#354958" stroke-width="5" />
            <circle cx="0" cy="-17" r="3" fill="#52687b" />
          </g>
          <text x="65" y="249">侧剖 · 贯通四层</text>
          <text x="191" y="249" class="accent">背面圆形带槽螺母</text>
        </svg>
      </div>
      <article>
        <label>背面拧紧程度　{{ tightness }}%
          <input v-model.number="tightness" type="range" min="0" max="100" :aria-valuetext="tightness + '%'" />
        </label>
        <div aria-live="polite">正面六角头锁在沉孔中不动。背面螺母{{ tightness === 100 ? '已贴紧底盖' : '沿螺纹旋进' }}，各颗拧紧后的槽向自然随机，不必对齐。</div>
      </article>
    </div>
    <div v-else>
      <div class="choices">
        <button v-for="(name, i) in ['原厂锐利态', '过度抛光塌棱态']" :key="name" :aria-pressed="worn === i" @click="worn = i">
          {{ name }}
        </button>
      </div>
      <div class="tiles">
        <svg viewBox="0 0 280 230" role="img" :aria-label="worn ? '磨圆转角、浅沉孔与斜向划痕' : '锐利转角、深沉孔与纵向拉丝'">
          <defs>
            <linearGradient :id="id + '-light'" :gradientTransform="'rotate(' + angle + ' .5 .5)'">
              <stop stop-color="#43586c" />
              <stop :offset=".5 + angle / 120" stop-color="#fff" />
              <stop offset="1" stop-color="#536879" />
            </linearGradient>
            <pattern :id="id + '-brush'" width="16" height="32" patternUnits="userSpaceOnUse">
              <rect width="16" height="32" fill="#a8b8c6" />
              <path :d="worn ? 'M-2 22L14 3M5 34L18 17M1 10L7 2' : 'M2 0V32M10 0V32'" stroke="#788b9c" />
              <path :d="worn ? 'M0 29L16 9' : 'M5 0V32M13 0V32'" stroke="#dce6ee" />
            </pattern>
          </defs>
          <path :d="worn ? rounded : corner" :fill="paint('light')" stroke="#637786" />
          <path :d="worn ? 'M12 30Q68 20 124 32T194 65Q205 86 238 103T254 156L261 194H12Z' : 'M12 30H157L256 129V194H12Z'"
            :fill="paint('brush')" />
          <g transform="translate(132 83) rotate(22.5)">
            <path :d="hex" transform="scale(4)" :stroke="worn ? '#8696a3' : '#304353'" :stroke-width="worn ? 2.4 : 1.6"
              :stroke-linejoin="worn ? 'round' : 'miter'" fill="#758796" />
            <path :d="hex" transform="scale(3.55)" fill="#e4ebef" />
            <path d="M-35 0H35" stroke="#465966" stroke-width="5" />
          </g>
          <path :d="worn ? 'M12 138Q76 151 132 136T226 149Q239 167 231 194H12Z' : 'M12 134H206L236 164V194H12Z'" :fill="paint('light')" />
          <path :d="worn ? 'M12 159Q80 155 149 147T215 194H12Z' : 'M12 146H201L224 169V194H12Z'" :fill="paint('brush')" />
          <text x="140" y="218">八角表圈转角 · 表耳倒角</text>
        </svg>
        <article>
          <label>光照角度　{{ angle > 0 ? '+' : '' }}{{ angle }}°
            <input v-model.number="angle" type="range" min="-45" max="45" :aria-valuetext="angle + '度'" />
          </label>
          <div aria-live="polite">
            <b :class="worn ? 'red' : 'accent'">{{ worn ? '亮带忽宽忽窄' : '沿棱线追光' }}</b>
            <div v-if="worn">转角磨圆，表耳倒角起伏，六角沉孔变浅、孔沿发钝，斜向划痕打乱拉丝。定损时重点记录缺失的金属轮廓。</div>
            <div v-else>镜面倒角等宽，转折利落如刀锋。六角沉孔深而清晰，垂直拉丝整齐地止于棱线。</div>
          </div>
        </article>
      </div>
    </div>
  </section>
  <section v-else class="ap-visual">
    <strong>三大格纹工艺分水岭 ＋ 10 倍镜四大鉴真热点</strong>
    <div class="choices textures">
      <button v-for="([name, model], i) in textures" :key="name" :aria-pressed="texture === i" @click="texture = i">
        {{ name }}<br />{{ model }}
      </button>
    </div>
    <div class="tiles" aria-live="polite">
      <svg viewBox="0 0 280 170" role="img" :aria-label="textures[texture][0]">
        <defs>
          <pattern :id="id + '-mesh'" width="6" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0L6 4M6 0L0 4" stroke="#7497ae" stroke-width=".6" />
          </pattern>
          <pattern :id="id + '-tile'" patternUnits="userSpaceOnUse" :width="textures[texture][2]" :height="textures[texture][2]" viewBox="0 0 40 40">
            <g v-if="texture === 3">
              <path d="M0 0H40L20 20Z" fill="#ffebbc" />
              <path d="M40 0V40L20 20Z" fill="#ae753c" />
              <path d="M40 40H0L20 20Z" fill="#694427" />
              <path d="M0 40V0L20 20Z" fill="#d5a86b" />
            </g>
            <g v-else>
              <path d="M4 4H36L30 10H10L10 30L4 36Z" fill="#a3cada" />
              <path d="M36 4V36H4L10 30H30V10Z" fill="#0b2237" />
              <rect x="10" y="10" width="20" height="20" fill="#477797" />
              <path v-if="texture !== 2" v-for="i in 7" :key="i" :d="'M11 ' + (10 + i * 2.5) + 'q9 -2 18 0'" fill="none" stroke="#91b6c9" stroke-width=".8" />
            </g>
          </pattern>
        </defs>
        <rect width="280" height="170" rx="12" fill="#203f59" />
        <rect v-if="texture < 2" width="280" height="170" rx="12" :fill="paint('mesh')" />
        <rect width="280" height="170" rx="12" :fill="paint('tile')" />
        <rect v-if="texture === 2" x="188" y="73" width="88" height="24" rx="3" fill="#e2f9d8" stroke="#a9b8bf" stroke-width="6" />
      </svg>
      <article>
        <b class="accent">{{ textures[texture][0] }}</b>
        <div>{{ textures[texture][3] }}</div>
      </article>
    </div>
    <strong>10 倍镜 · 点选编号查看细节</strong>
    <div class="tiles">
      <div class="face">
        <svg viewBox="-160 -160 320 320" aria-hidden="true">
          <defs>
            <pattern :id="id + '-frost'" width="17" height="15" patternUnits="userSpaceOnUse">
              <rect width="17" height="15" fill="#bd9160" />
              <path d="M1 4L6 1L5 7ZM9 11L15 6L14 13Z" fill="#fff3cd" />
              <path d="M5 7L6 1L9 5ZM2 13L7 9L8 14Z" fill="#825b39" />
            </pattern>
          </defs>
          <circle r="150" fill="#203f59" stroke="#8497a8" stroke-width="8" />
          <path d="M0 0V-149A149 149 0 0 1 149 0Z" fill="#a8b9c7" />
          <path d="M0 0V149A149 149 0 0 1 -149 0Z" :fill="paint('frost')" />
          <path d="M0 0H149A149 149 0 0 1 0 149Z" fill="#364756" />
          <g fill="#ffe3a8" font-family="serif">
            <text x="-66" y="-49" textLength="103" lengthAdjust="spacingAndGlyphs">AUDEMARS</text>
            <text x="-66" y="-29">PIGUET</text>
            <path d="M-117 -49H-15M-91 -29H-41" stroke="#ffe3a8" stroke-width=".7" />
          </g>
          <g transform="translate(55 -65) rotate(40) scale(3.6)">
            <path :d="hex" fill="#edf2f5" stroke="#475b6b" />
            <path d="M-9 0H9" stroke="#475b6b" stroke-width="2" />
          </g>
          <path d="M-126 7L-7 126" stroke="#ffeab9" stroke-width="6" />
          <path d="M14 12H120L85 47L58 25L29 79H14Z" fill="#93a4b1" stroke="#edf4fb" stroke-width="3" />
          <path d="M119 14A120 120 0 0 1 14 119" fill="none" stroke="#dbad68" stroke-width="13" />
          <text x="68" y="68" fill="#ffdfa3">50 YEARS</text>
          <path d="M-150 0H150M0 -150V150" stroke="#8497a8" stroke-width="3" />
          <circle r="22" fill="var(--vp-c-bg)" stroke="#8497a8" stroke-width="2" />
          <text y="5">10×</text>
        </svg>
        <button v-for="([name, left, top], i) in tips" :key="name" :style="{ left: left + '%', top: top + '%' }"
          :aria-label="(i + 1) + ' · ' + name" :aria-pressed="active === i" @click="active = i">
          {{ i + 1 }}
        </button>
      </div>
      <article aria-live="polite">
        <b class="accent">{{ active + 1 }} · {{ tips[active][0] }}</b>
        <div>{{ tips[active][3] }}</div>
        <small>不同表款的检查点合并示意，单一特征不能独立判真。</small>
      </article>
    </div>
  </section>
</template>

<style scoped>
strong {
  display: block;
  margin: 8px 0;
}
article > * {
  display: block;
  margin: 6px 0;
}
.choices.tabs,
.tiles {
  grid-template-columns: 1fr;
}
.choices.textures {
  grid-template-columns: repeat(2, 1fr);
}
input {
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  accent-color: var(--vp-c-brand-1);
}
.face {
  position: relative;
  width: 100%;
  max-width: 380px;
  margin: auto;
}
.face button {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 44px;
  border-radius: 50%;
  box-shadow: 0 2px 8px var(--vp-c-divider);
}
.face button[aria-pressed='true'] {
  color: var(--vp-c-bg);
  background: var(--vp-c-brand-1);
}
@container (min-width: 541px) {
  .choices.tabs,
  .tiles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .choices.textures {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
