<script setup lang="ts">
import { ref, useId } from 'vue'
import './diagram.css'

defineProps<{ seal?: boolean }>()
const id = useId()
const paint = (name: string) => 'url(#' + id + '-' + name + ')'
const tab = ref(0)
const angle = ref(0)
const worn = ref(0)
const texture = ref(0)
const era = ref(1)
const active = ref(0)
const tabs = ['两件式 vs 三件式舷窗壳', '八角倒角光影与翻新对照', '四大标志纹理几何辨识']
const textures = [
  ['鹦鹉螺 / Cubitus', '水平浮雕横纹', '沿一道凸棱从左扫到右，轻转盘面。亮线应平行移动，留意沟底积漆或棱线中断。'],
  ['手雷', '地球经纬棋盘格纹', '从中央向两侧追踪经线，观察弧度和格宽的变化，再看交点是否清晰。'],
  ['女款 7118 / 7010', '柔和波浪纹', '对着相邻两道波峰看反光，检查曲线是否平顺，波谷处有无漆层堆积。'],
  ['Calatrava 6119', '两排金字塔巴黎钉纹', '从外侧抛光亮边向内数，正好两排。转动表圈，看四个斜面依次闪光，检查尖顶是否磨平。'],
] as const
const tips = [
  ['双 P 盾牌印记', 18, 34, '以 2009 年为分水岭，核对机芯印记、壳号与机芯号对应的生产年代。过渡期表款还要对照原始证书与维修记录。'],
  ['手工锐利内角 (Coins rentrants)', 71, 19, '沿镜面倒角追到内折点。手工修出的两条亮线可交成尖角，圆形铣刀通常会留下圆弧。'],
  ['日内瓦波纹、珍珠纹与镜面倒角', 41, 61, '夹板上看宽条带，底板上看叠压圆纹，沿边看连续的镜面亮线。再查螺丝槽口有无毛刺或滑刀痕，排查第三方拆修。'],
  ['纯金属机械固钻（严禁胶水）', 78, 65, '圆钻看起钉形成的瓜爪。槽镶长方钻沿八角弧度切成微梯形，逐颗查看金属槽边和钻间隙，警惕后镶露缝、溢胶。'],
  ['大明火珐琅 EMAIL 与掐丝金丝', 22, 84, '用 10 倍镜打斜光，沿 EMAIL 字样附近的盘缘和开孔边缘找发丝暗裂、崩瓷，再看掐丝金丝与釉面的交界。'],
] as const
const shield = 'M-18 -19H18V2Q18 16 0 23Q-18 16 -18 2Z'
const bezel = 'M-47 -91Q0 -98 47 -91Q62 -89 92 -54Q105 -39 105 0T92 54Q62 89 47 91Q0 98 -47 91Q-62 89 -92 54Q-105 39 -105 0T-92 -54Q-62 -89 -47 -91Z'
const rounded = 'M-43 -89Q14 -97 50 -87C79 -78 98 -51 98 -29Q109 29 87 54Q66 82 42 88Q0 97 -47 89C-79 80 -102 52 -101 14Q-108 -33 -86 -56Q-65 -83 -43 -89Z'
</script>

<template>
  <section v-if="seal" class="pp-visual">
    <strong>日内瓦印记 → 2009 PP 印记与 10 倍镜五大验货热点</strong>
    <div class="choices">
      <button
        v-for="(name, i) in ['2009 前 · 日内瓦印记', '2009 后 · PP 印记']"
        :key="name"
        :aria-pressed="era === i"
        @click="era = i"
      >
        <svg viewBox="-24 -24 48 50" aria-hidden="true" class="shield">
          <path :d="shield" fill="none" stroke="currentColor" stroke-width="2" />
          <text v-if="i" y="7" font-size="19" font-family="serif">PP</text>
          <g v-else>
            <path d="M0 -19V22M10 -4V12H6V8H10" fill="none" stroke="currentColor" stroke-width="2" />
            <circle cx="10" cy="-9" r="4" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M-1 -14H-8L-11 -10H-6L-4 -4L-15 -11V-2L-9 2L-15 1L-12 7L-6 5L-10 12L-6 14L-1 7Z" />
          </g>
        </svg>
        {{ name }}
      </button>
    </div>
    <article aria-live="polite">
      <template v-if="era">
        <b>双 P 盾牌</b> · 2009 年启用，覆盖整表外装、机芯与终身维修服务。
        <small>常规大尺寸机械机芯走时标准为 −3/+2 s/d，2024 年起 Spiromax 游丝款收紧至 −1/+2 s/d。</small>
      </template>
      <template v-else>
        <b>半鹰钥匙盾</b> · 当时的日内瓦印记仅规范机芯工艺与日内瓦产地。
        <small>左半盾为半只雄鹰，右半盾为钥匙。验看老表时，外装成色须另查。</small>
      </template>
    </article>
    <div class="tiles">
      <div class="face">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <defs>
            <pattern :id="id + '-grain'" width="16" height="12" patternUnits="userSpaceOnUse">
              <circle v-for="x in [0, 8, 16]" :key="x" :cx="x" :cy="x === 8 ? 6 : 0" r="7"
                fill="none" stroke="currentColor" opacity=".32" />
            </pattern>
            <linearGradient :id="id + '-wave'" spreadMethod="repeat" x2=".18">
              <stop stop-color="#84909d" />
              <stop offset="1" stop-color="#edf2f5" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="160" r="153" :fill="paint('grain')" stroke="var(--vp-c-text-2)" stroke-width="4" />
          <path d="M22 150Q29 61 116 30Q161 14 197 32L164 89L221 79L238 123Q203 181 115 164L49 194Z"
            :fill="paint('wave')" stroke="#67717d" stroke-width="8" />
          <path d="M197 32L164 89L221 79L238 123Q203 181 115 164L49 194" fill="none" stroke="white" stroke-width="3" />
          <g transform="translate(109 109)" fill="#344455">
            <path :d="shield" fill="none" stroke="#344455" stroke-width="2" />
            <text y="6" font-family="serif" font-size="18" font-weight="bold">PP</text>
          </g>
          <g v-for="[x, y] in [[132, 58], [193, 127], [65, 151]]" :key="x" :transform="'translate(' + x + ' ' + y + ')'">
            <circle r="12" fill="#dce2e9" stroke="#485360" stroke-width="3" />
            <path d="M-8 5L8 -5" stroke="#354456" stroke-width="3" />
          </g>
          <g transform="translate(160 160)">
            <g v-for="i in 6" :key="i" :transform="'rotate(' + (i * 12 - 31) + ')'">
              <circle cx="126" r="13" fill="#e2f4ff" stroke="#ae8849" />
              <path d="M114 0L126 -12L138 0L126 12Z" fill="none" stroke="#7895ac" />
              <circle v-for="y in [-10, 10]" :key="y" cx="135" :cy="y" r="3" fill="#b79052" />
            </g>
            <g v-for="i in 6" :key="i" :transform="'rotate(' + (i * 10 + 33) + ')'">
              <path d="M112 -10L140 -12V12L112 10Z" fill="#dff4ff" stroke="#947342" />
              <path d="M112 -10L119 -5H133L140 -12M112 10L119 5H133L140 12M119 -5V5M133 -5V5"
                fill="none" stroke="#89a7bc" />
            </g>
          </g>
          <g fill="#215577" stroke="#eac583" stroke-width="2">
            <path d="M38 209Q99 191 152 232L139 293Q68 279 38 209Z" />
            <path d="M49 207Q85 243 116 213Q116 251 146 260M98 205Q68 231 111 278" fill="none" />
            <circle cx="126" cy="235" r="8" fill="var(--vp-c-bg)" />
          </g>
          <text x="116" y="263" fill="white" font-size="11" transform="rotate(22 116 263)">EMAIL</text>
        </svg>
        <button
          v-for="([name, x, y], i) in tips"
          :key="name"
          :style="{ left: x + '%', top: y + '%' }"
          :aria-label="i + 1 + ' ' + name"
          :aria-pressed="active === i"
          @click="active = i"
        >
          {{ i + 1 }}
        </button>
      </div>
      <article aria-live="polite">
        <b class="accent">{{ active + 1 }} · {{ tips[active][0] }}</b>
        <div>{{ tips[active][3] }}</div>
        <svg v-if="active === 1" viewBox="0 0 260 100" role="img" aria-label="手工尖角与机加工圆弧内角对比">
          <g fill="none" stroke="currentColor" stroke-width="6">
            <path d="M22 22L65 63L108 22" class="accent" />
            <path d="M152 22L177 46Q195 63 213 46L238 22" />
          </g>
          <text x="65" y="91">手工尖锐内折线</text>
          <text x="195" y="91">机加工圆弧内角</text>
        </svg>
        <small>10 倍镜 · 点选编号查看夹板、表圈与珐琅盘局部示意。</small>
      </article>
    </div>
  </section>
  <section v-else class="pp-visual">
    <strong>外装建筑、倒角光影与四大经典纹理实验室</strong>
    <div class="choices">
      <button v-for="(name, i) in tabs" :key="name" :aria-pressed="tab === i" @click="tab = i">
        {{ name }}
      </button>
    </div>
    <div v-if="!tab" aria-live="polite">
      <div class="tiles">
        <article v-for="(name, i) in ['5711 · 三件式', '3700 / 5811 / 5810 · 两件式']" :key="name">
          <b>{{ name }}</b>
          <svg viewBox="0 0 260 160" role="img" :aria-label="name + (i ? '中壳与壳底一体' : '独立底盖接缝')">
            <text x="130" y="18">{{ i ? '正面装入' : '表圈与表镜' }}</text>
            <g :transform="i ? 'rotate(-7 26 62)' : ''">
              <path d="M32 62L49 40H211L228 62Z" fill="var(--vp-c-divider)" stroke="currentColor" />
              <path d="M64 44H196" stroke="var(--vp-c-bg)" stroke-width="10" />
              <path d="M64 47H196" stroke="var(--vp-c-indigo-1)" stroke-width="3" />
            </g>
            <path :d="i ? 'M23 66H61V108H199V66H237V99L210 124H50L23 99Z' : 'M23 66H61V104H31L23 99ZM237 66H199V104H229L237 99Z'"
              fill="var(--vp-c-brand-soft)" stroke="var(--vp-c-brand-1)" stroke-width="2" />
            <rect x="68" y="74" width="124" height="28" rx="5" fill="var(--vp-c-divider)" />
            <text x="130" y="93">机芯</text>
            <g v-if="i">
              <circle cx="26" cy="63" r="8" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="3" />
              <path d="M130 24V65M122 57L130 66L138 57" fill="none" stroke="currentColor" stroke-width="2" />
            </g>
            <g v-else>
              <path d="M34 110H226L210 124H50Z" fill="var(--vp-c-divider)" stroke="currentColor" />
              <path d="M30 107H62M198 107H230" class="red" stroke="currentColor" stroke-width="3" />
            </g>
            <text x="130" y="149" :class="i ? 'accent' : 'red'">{{ i ? '中壳与壳底一体成型' : '红线 · 独立底盖接缝' }}</text>
          </svg>
          <small>{{ i ? '两侧壳耳锁合表圈，机芯从正面装入。图中以铰接方式示意开启方向。' : '表圈、中壳、独立底盖分开加工。沿中壳下缘找底盖的接合线。' }}</small>
        </article>
      </div>
      <strong class="red">两件式表壳背面无底盖接缝！不懂结构强撬背面将直接报废贵金属表壳。</strong>
    </div>
    <div v-else-if="tab === 1">
      <div class="choices">
        <button v-for="(name, i) in ['原厂锐利态', '过度翻新态']" :key="name" :aria-pressed="worn === i" @click="worn = i">
          {{ name }}
        </button>
      </div>
      <div class="tiles">
        <svg viewBox="-140 -115 280 246" role="img" :aria-label="worn ? '倒角宽窄不一，拉丝越界' : '八角表圈，镜面倒角连续'">
          <defs>
            <linearGradient :id="id + '-light'" :gradientTransform="'rotate(' + angle + ' .5 .5)'">
              <stop stop-color="#526478" />
              <stop offset=".22" stop-color="#fff" />
              <stop offset=".4" stop-color="#617183" />
              <stop offset=".68" stop-color="#f9fdff" />
              <stop offset="1" stop-color="#435368" />
            </linearGradient>
            <pattern :id="id + '-satin'" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#adb8c4" />
              <path d="M1 0V4" stroke="#dae1ea" />
              <path d="M3 0V4" stroke="#8794a2" stroke-width=".5" />
            </pattern>
            <pattern :id="id + '-side'" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#68798c" />
              <path d="M0 1H4" stroke="#aab5c1" />
            </pattern>
          </defs>
          <rect x="-129" y="-26" width="258" height="66" rx="10" :fill="paint('side')" />
          <path :d="bezel" transform="translate(0 19)" :fill="paint('side')" stroke="#465467" />
          <path :d="bezel" :fill="paint('light')" stroke="#526478" />
          <path :d="worn ? rounded : bezel" :transform="worn ? 'translate(1 1) scale(.95)' : 'scale(.91)'" :fill="paint('satin')" />
          <g v-if="worn" stroke="#8a97a3" stroke-width="1.4">
            <path v-for="x in [54, 57, 61, 64, 67]" :key="x" :d="'M' + x + ' ' + (x - 143) + 'v26'" />
            <path v-for="x in [-88, -85, -81, -78]" :key="x" :d="'M' + x + ' 34V' + (x + 142)" />
          </g>
          <circle r="74" fill="var(--vp-c-bg)" :stroke="paint('light')" stroke-width="4" />
          <text y="-21">顶面 · 纵向拉丝</text>
          <text y="5" class="accent">镜面倒角 · {{ angle }}°</text>
          <text y="31">侧壁 · 横向拉丝</text>
        </svg>
        <article>
          <label>
            光照角度　{{ angle > 0 ? '+' : '' }}{{ angle }}°
            <input v-model.number="angle" type="range" min="-45" max="45" :aria-valuetext="angle + '度'" />
          </label>
          <div aria-live="polite">
            <b :class="worn ? 'red' : 'accent'">{{ worn ? '右上、左下 · 拉丝越界' : '沿八个转角追踪亮线' }}</b>
            <div v-if="worn">转角被磨圆，倒角忽宽忽窄，纵向拉丝越过抛光边界。磨掉的金属难以补回，原厂轮廓受损会拉低二手估值。</div>
            <div v-else>缓慢改变光照角度。镜面亮带沿倒角移动，转角处宽度均匀，顶面和侧壁的拉丝各自止于棱线。</div>
          </div>
        </article>
      </div>
    </div>
    <div v-else>
      <div class="choices textures">
        <button v-for="([name, pattern], i) in textures" :key="name" :aria-pressed="texture === i" @click="texture = i">
          {{ name }}<br />{{ pattern }}
        </button>
      </div>
      <div class="tiles" aria-live="polite">
        <svg viewBox="-140 -90 280 180" role="img" :aria-label="textures[texture][1]">
          <defs>
            <clipPath :id="id + '-window'">
              <rect x="-136" y="-85" width="272" height="170" rx="14" />
            </clipPath>
            <linearGradient :id="id + '-gold'">
              <stop stop-color="#93632f" />
              <stop offset=".36" stop-color="#fff6ce" />
              <stop offset=".67" stop-color="#b67c3d" />
              <stop offset="1" stop-color="#ffebac" />
            </linearGradient>
          </defs>
          <g v-if="texture === 3" :clip-path="paint('window')">
            <g transform="translate(0 195)">
              <circle r="265" fill="#84562f" :stroke="paint('gold')" stroke-width="16" />
              <g v-for="row in 2" :key="row">
                <g v-for="i in 15" :key="i" :transform="'rotate(' + (i - 8) * 6 + ') translate(0 ' + (row * 25 - 269) + ')'">
                  <path d="M-13 -12H13L0 0Z" fill="#fff2c2" />
                  <path d="M13 -12L12 12L0 0Z" fill="#b5783f" />
                  <path d="M12 12H-12L0 0Z" fill="#6e4327" />
                  <path d="M-12 12L-13 -12L0 0Z" fill="#e7b678" />
                </g>
              </g>
              <circle r="204" fill="var(--vp-c-bg)" :stroke="paint('gold')" stroke-width="5" />
            </g>
            <text y="37">外缘抛光亮边</text>
            <text y="60" class="accent">两排巴黎钉</text>
          </g>
          <g v-else :clip-path="paint('window')">
            <rect x="-140" y="-90" width="280" height="180" :fill="['#284d6a', '#394d47', '#527894'][texture]" />
            <g v-for="line in 11" :key="line" :transform="'translate(0 ' + (line - 6) * 18 + ')'" fill="none">
              <path
                :d="texture === 2 ? 'M-140 0q35 -16 70 0t70 0t70 0t70 0' : 'M-140 0H140'"
                stroke="#132733" stroke-width="5"
              />
              <path
                :d="texture === 2 ? 'M-140 0q35 -16 70 0t70 0t70 0t70 0' : 'M-140 0H140'"
                stroke="#c2e1ef" transform="translate(0 3)"
              />
            </g>
            <g v-if="texture === 1" fill="none">
              <g v-for="i in 13" :key="i" :transform="'translate(' + (i - 7) * 25 + ' 0)'">
                <path :d="'M' + (7 - i) * 5 + ' -90Q' + (i - 7) * 5 + ' 0 ' + (7 - i) * 5 + ' 90'"
                  stroke="#132733" stroke-width="4" />
              </g>
            </g>
          </g>
        </svg>
        <article>
          <b class="accent">10 倍镜 · {{ textures[texture][1] }}</b>
          <div>{{ textures[texture][2] }}</div>
        </article>
      </div>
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
.choices {
  grid-template-columns: 1fr;
}
.choices.textures {
  grid-template-columns: repeat(2, 1fr);
}
.shield {
  max-width: 44px;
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
@container (max-width: 540px) {
  .tiles {
    grid-template-columns: 1fr;
  }
}
@container (min-width: 541px) {
  .choices,
  .choices.textures {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
  }
}
</style>
