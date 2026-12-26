<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

defineProps<{ adjust?: boolean }>()

const clasps = [
  ['Oysterclasp', '折叠扣', '无外翻保险盖。日志型 126334 配 Easylink，翻开易调链节可放长约 5 mm。'],
  ['Oysterlock', '蚝式保险扣', '先掀外翻保险盖，再开主扣。潜航者、GMT、迪通拿与游艇名仕常见，按型号配 Easylink 或 Glidelock。'],
  ['Crownclasp', '隐蔽式皇冠扣', '折叠臂藏在链节下，拨起立体小皇冠开启。常见于元首型表带，部分纪念型表带也采用此扣。'],
]
const extensions = [
  { label: '元首带', system: '无微调', length: 0, steps: 0, detail: '星期日历 228238 无 Easylink。用原厂 1.25 倍链节替换一节普通节，净增约四分之一节，不是扣内行程。' },
  { label: '易调链节', system: 'Easylink', length: 5, steps: 1, detail: '日志型 126334、GMT 126710BLRO、钢迪 126500LN：一折一放，只有收起与展开两种状态。' },
  { label: 'Oysterflex', system: 'Glidelock', length: 15, steps: 6, detail: '游艇名仕 126655、新款胶带迪 126518LN：6 格 × 约 2.5 mm，合计约 15 mm。' },
  { label: '潜航者', system: 'Glidelock', length: 20, steps: 10, detail: '潜航者 126610LN / 126610LV：10 格 × 约 2 mm，合计约 20 mm。' },
]
const selected = ref(2)
const extension = computed(() => extensions[selected.value])
const sizes = [
  ['15–16 cm', 'D', 'E'], ['16–17.5 cm', 'E', 'F'],
  ['17.5–19 cm', 'F', 'G'], ['19+ cm', 'G', 'H'],
]
const wrist = ref(1)
const size = computed(() => sizes[wrist.value])
</script>

<template>
  <section v-if="!adjust" class="rlx-visual bracelets" aria-label="三大原厂表扣结构与三档微调行程标尺对照">
    <strong>三大原厂表扣结构 × 三档微调行程</strong>
    <div class="tiles">
      <article v-for="([name, title, detail], index) in clasps" :key="name">
        <b>{{ name }}</b><small>{{ title }}</small>
        <svg viewBox="0 0 220 96" aria-hidden="true">
          <g stroke="currentColor" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
            <path d="M9 62H41L94 75Q105 78 115 74L175 58H211M42 62L104 67L175 58" />
            <g v-if="index < 2">
              <path class="accent" d="M40 61L44 47Q108 29 177 44L181 59L169 62L166 53Q103 42 52 55L50 63Z" fill="var(--vp-c-brand-soft)" />
              <g v-if="index === 1" class="green">
                <path d="M182 55L150 15L138 20L172 58Z" fill="var(--vp-c-green-soft)" />
                <path d="M134 14Q111 12 104 31M101 22L104 31L113 26" stroke-width="2" />
              </g>
            </g>
            <g v-else>
              <rect v-for="link in 8" :key="link" :x="link * 24 - 9" y="38" width="22" height="19" rx="6" />
              <path class="accent" d="M96 17L99 35H121L124 17L116 26L110 11L104 26Z" fill="var(--vp-c-brand-soft)" />
            </g>
            <circle v-for="left in [41, 175]" :key="left" :cx="left" :cy="left === 41 ? 62 : 58" r="4" fill="var(--vp-c-bg)" />
          </g>
        </svg>
        <small>{{ detail }}</small>
      </article>
    </div>
    <strong>四档微调行程直观比较</strong>
    <div class="choices">
      <button v-for="(item, index) in extensions" :key="item.label" type="button" :aria-pressed="selected === index" @click="selected = index">
        {{ item.label }}<small>{{ item.system }} · {{ item.length }} mm</small>
      </button>
    </div>
    <article aria-live="polite">
      <b class="accent">{{ extension.label }} · {{ extension.length ? `最大释放约 ${extension.length} mm` : '扣内行程 0 mm' }}</b>
      <svg viewBox="0 0 320 92" role="img" :aria-label="`统一比例标尺，${extension.length} 毫米，${extension.steps} 格`">
        <rect x="20" y="14" width="280" height="21" rx="5" fill="var(--vp-c-bg-soft)" />
        <rect class="bar accent" x="20" y="14" :width="extension.length * 14" height="21" rx="5" />
        <path v-for="step in extension.steps" :key="step" :d="`M${20 + step * extension.length * 14 / extension.steps} 14v21`" stroke="var(--vp-c-bg)" stroke-width="2" />
        <g stroke="currentColor" opacity=".65">
          <path d="M20 44H300" />
          <path v-for="mark in 21" :key="mark" :d="`M${20 + (mark - 1) * 14} 44v${(mark - 1) % 5 ? 6 : 13}`" />
        </g>
        <text v-for="mark in [0, 5, 10, 15, 20]" :key="mark" :x="20 + mark * 14" y="76">{{ mark }}</text>
      </svg>
      <small>{{ extension.detail }}</small>
    </article>
  </section>
  <section v-else class="rlx-visual bracelets" aria-label="Oysterflex 内部结构、固定尺码与陶瓷套管对比">
    <strong>Oysterflex 剖面与金属链节防磨结构</strong>
    <div class="tiles">
      <article>
        <b>Oysterflex · 纵向剖面</b>
        <svg viewBox="0 0 280 164" role="img" aria-label="黑色弹性体包裹钛镍合金片，底面有缓冲鳍片">
          <path d="M15 68Q140 15 265 68V99Q140 48 15 99Z" fill="var(--vp-c-black)" stroke="var(--vp-c-text-2)" />
          <path d="M22 81Q140 31 258 81" stroke="var(--vp-c-white)" stroke-width="5" fill="none" />
          <path d="M45 84Q75 75 105 72L61 108ZM175 72Q205 75 235 84L219 108Z" opacity=".75" />
          <path d="M140 41V24M138 57V90M61 103V129H103" stroke="currentColor" fill="none" />
          <text x="140" y="17">黑色高性能弹性体</text><text x="140" y="105" class="accent">钛镍合金片</text><text x="165" y="134">纵向缓冲鳍片</text>
        </svg>
        <small>两段各藏一片超弹性钛镍合金金属片。外层包覆黑色高性能弹性体，内侧纵向缓冲鳍片贴腕，减少表头滑动。</small>
      </article>
      <article>
        <b>金链节 · 销轴横截面</b>
        <svg viewBox="0 0 280 164" role="img" aria-label="左侧空心链节孔位磨损，右侧实心链节的陶瓷套管环绕销轴">
          <g v-for="side in [0, 1]" :key="side" :transform="`translate(${68 + side * 144} 69)`">
            <rect x="-54" y="-42" width="108" height="84" rx="26" stroke="currentColor" stroke-width="4" :fill="side ? 'var(--vp-c-warning-soft)' : 'none'" />
            <ellipse v-if="!side" class="warning" rx="34" ry="21" stroke="currentColor" stroke-width="4" fill="none" stroke-dasharray="6 3" />
            <circle v-else class="green" r="19" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="9" />
            <circle :cx="side ? 0 : -14" r="12" />
            <text y="67" :class="side ? 'green' : 'warning'">{{ side ? '陶瓷套管护轴' : '磨损间隙增大' }}</text>
          </g>
        </svg>
        <small>部分老款空心金链节的销轴磨细、孔位磨大后，整带会松垮。部分现代贵金属实心链节内置陶瓷套管，减缓磨损，并非永不松动。</small>
      </article>
    </div>
    <strong>Oysterflex C–H 码段组合速查</strong>
    <div class="choices">
      <button v-for="([range], index) in sizes" :key="range" type="button" :aria-pressed="wrist === index" @click="wrist = index">{{ range }}</button>
    </div>
    <article aria-live="polite">
      <b>{{ size[0] }} · 试戴示例 {{ size[1] }} + {{ size[2] }}</b>
      <div class="pair"><b>6 点段 · {{ size[1] }}</b><b>12 点段 · {{ size[2] }}</b></div>
      <small>并非官方定码表。表壳、扣位与腕形都会影响配码。翻看两段内侧字母码与零件号，按实装 Glidelock 约 15 mm 或 Easylink 约 5 mm 的剩余行程试戴，确认表扣居中。</small>
      <b class="red">内藏金属片，绝对不可剪裁。长度不合须换段。</b>
    </article>
  </section>
</template>

<style scoped>
.bracelets { display: grid; gap: 10px; }
.bracelets .choices, .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0; }
.bracelets svg, .pair { margin-block: 8px; }
.bracelets small { margin-block: 4px; }
.pair b { text-align: center; border-radius: 6px; padding: 10px 0; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
@container (min-width: 580px) { .bracelets .choices { grid-template-columns: repeat(4, 1fr); } }
@media (prefers-reduced-motion: no-preference) { .bar { transition: width .28s ease; } }
</style>
