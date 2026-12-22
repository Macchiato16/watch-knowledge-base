<script setup lang="ts">
import { computed, ref } from 'vue'
import Photo from './Photo.vue'
import { dials } from './dials'

const round = ref(false)
const compare = ref(false)
const pair = ref(['卡拉卓华', '鹦鹉螺'])

// Align whole watches in square frames. The image viewer uses the original photos.
const twenty4 = computed(() =>
  round.value
    ? {
        code: '7300/1200A-001',
        focus: [50, 56, 1.11],
        src: '/images/brands/patek-philippe/overview/7300-1200a-001.png',
        cue: '圆形自动上链款，6 点开日期窗。',
      }
    : {
        code: '4910/1200A-001',
        focus: [50, 58, 1.15],
        src: '/images/brands/patek-philippe/overview/4910-1200a-001.png',
        cue: '长方形石英款，链带呈手镯式。',
      },
)
const plates = computed(() => [
  {
    name: '卡拉卓华',
    code: '6119G-001',
    focus: [50, 55, 1.08],
    src: '/images/brands/patek-philippe/training/6119g-001.png',
    cue: '圆形表壳，细长的表耳之间接着皮带。',
  },
  {
    name: '黄金椭圆',
    code: '5738P-001',
    focus: [50, 56, 1.11],
    src: '/images/brands/patek-philippe/overview/5738p-001.png',
    cue: '椭圆轮廓，上下略平，两侧带弧度。',
  },
  {
    name: 'Gondolo',
    code: '7041R-001',
    focus: [50, 61, 1.26],
    src: '/images/brands/patek-philippe/overview/7041r-001.png',
    cue: '枕形表壳，四边微鼓，四角收圆。',
  },
  { name: 'Twenty~4', ...twenty4.value },
  {
    name: '复杂功能',
    code: '5231G-001',
    focus: [50, 56, 1.1],
    src: '/images/brands/patek-philippe/overview/5231g-001.png',
    cue: '世界时，地图外有 24 小时环和城市环。',
  },
  {
    name: '超级复杂功能',
    code: '5236P-001',
    focus: [50, 55, 1.08],
    src: '/images/brands/patek-philippe/training/5236p-001.png',
    cue: '万年历，星期、日期、月份排在同一扇长窗里。',
  },
  { ...dials['5711'], focus: [50, 51, 1], name: '鹦鹉螺', cue: '圆润八角表圈，两侧有护耳，钢链由宽到窄。' },
  { ...dials['5167'], focus: [50, 55, 1.08], name: '手雷', cue: '圆润八角表圈，格纹从盘面延伸到胶带。' },
  { ...dials['5821'], focus: [50, 52, 1], name: 'Cubitus', cue: '方形表壳，四角收圆，两侧有护耳。' },
])
const visible = computed(() =>
  compare.value ? pair.value.map((name) => plates.value.find((plate) => plate.name === name)!) : plates.value,
)
function selectSide(side: number, event: Event) {
  const name = (event.target as HTMLSelectElement).value
  if (pair.value[1 - side] === name) pair.value.reverse()
  else pair.value[side] = name
}
</script>

<template>
  <section class="collection" aria-label="九个系列实物对照">
    <div class="display-mode" role="group" aria-label="系列对照方式">
      <button type="button" :aria-pressed="!compare" @click="compare = false">九个系列总览</button>
      <button type="button" :aria-pressed="compare" @click="compare = true">两款并排</button>
    </div>
    <div class="series-plates" :class="{ compare }">
      <figure v-for="(item, side) in visible" :key="side">
        <select
          v-if="compare"
          :aria-label="side ? '右侧系列' : '左侧系列'"
          :value="item.name"
          @change="selectSide(side, $event)"
        >
          <option v-for="plate in plates" :key="plate.name" :value="plate.name">{{ plate.name }}</option>
        </select>
        <Photo :src="item.src" :focus="item.focus" :label="item.name + ' ' + item.code + ' 正面，' + item.cue" />
        <figcaption>
          <strong v-if="!compare">{{ item.name }}</strong>
          <span class="reference">{{ compare ? item.code : item.code.slice(0, 4) }}</span>
          <span v-if="compare" class="cue">{{ item.cue }}</span>
          <button v-if="compare && item.name === 'Twenty~4'" type="button" @click="round = !round">
            {{ round ? '看长方形款' : '看圆形款' }}
          </button>
        </figcaption>
      </figure>
    </div>
    <div v-if="!compare" class="variant">
      <span>Twenty~4 还有{{ round ? '长方形石英款' : '圆形自动上链款' }}</span>
      <button type="button" @click="round = !round">{{ round ? '看长方形款' : '看圆形款' }}</button>
    </div>
  </section>
</template>

<style scoped>
.collection {
  margin: 1.25em auto;
  container-type: inline-size;
}
.series-plates {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1em clamp(6px, 2cqw, 16px);
  margin: 1em auto 0;
  max-width: 33em;
}
.compare {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 32em;
}
figure {
  margin: 0;
  min-width: 0;
}
.series-plates .pp-photo {
  aspect-ratio: 1;
  background: white;
  border: 1px solid var(--vp-c-divider);
}
figcaption {
  margin: 0.4em 0 0;
  font-size: max(14px, 0.93em);
  line-height: 1.5;
  text-align: center;
  color: var(--vp-c-text-2);
}
strong,
.reference,
.cue {
  display: block;
}
strong {
  color: var(--vp-c-text-1);
  text-wrap: balance;
}
.reference {
  font-family: var(--vp-font-family-mono);
  font-size: max(13px, 0.93em);
  overflow-wrap: anywhere;
}
.cue {
  margin-top: 0.35em;
}
.variant {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6em;
  margin-top: 0.8em;
  font-size: max(14px, 0.9em);
  color: var(--vp-c-text-2);
}
.variant button,
figcaption button {
  min-height: 44px;
  padding: 0 0.45em;
  margin-top: 0.3em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 8px;
}
.display-mode {
  display: flex;
  max-width: 24em;
  margin: 0 auto;
  padding: 4px;
  gap: 4px;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
}
.display-mode button,
select {
  min-height: 44px;
  font: inherit;
  font-size: 0.93em;
  color: var(--vp-c-text-1);
  border-radius: 8px;
}
.display-mode button {
  flex: 1;
}
.display-mode button[aria-pressed='true'] {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  background: var(--vp-c-bg);
  box-shadow: 0 1px 3px rgb(0 0 0 / 8%);
}
select {
  width: 100%;
  margin-bottom: 0.55em;
  padding-inline: 0.4em;
  background: var(--vp-c-bg-soft);
  appearance: auto;
}
</style>
