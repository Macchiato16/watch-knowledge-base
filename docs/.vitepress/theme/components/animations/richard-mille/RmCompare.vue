<script setup lang="ts">
import { computed, onMounted, ref, onBeforeUnmount, watch } from 'vue'
import { withBase } from 'vitepress'
import RmPhoto from './RmPhoto.vue'
import { clues, limitedClue, detail, labIds, landmark, point, type Focus } from './comparison'
import { groups, related, years, groupPath, type Group } from './groups'
import '../patek/reader.css'
const props = defineProps<{ group?: string; ids?: string[]; limited?: boolean }>()
const guide = (id: string) =>
  withBase(detail(id) + (props.limited && id === '035' ? '#rm-035-americas' : '#rm-dial'))
const group = computed<Group>(() => {
  if (props.group) return groups[props.group]
  const ids = props.ids!
  const lesson = related(ids)[0]
  if (lesson && !props.limited) return lesson
  const feature = (id: string): [Focus, string] =>
    props.limited && id === '035' ? [[79, 77], limitedClue] : [landmark[id], clues[id]]
  const views: Group['views'] = [
    ['辨认位置', ...ids.map(feature)],
    [
      '表冠侧',
      ...ids.map(
        (id) => [props.limited && id === '035' ? [143, 95] : [148, 83], feature(id)[1]] as [Focus, string],
      ),
    ],
  ]
  // Only an oblique photo of the Americas edition is available. Never substitute the standard back.
  if (!props.limited) views.push(['表背', ...ids.map((id) => ['back', clues[id]] as [Focus, string])])
  return { ids, title: '自选对比', slug: '', views }
})
const pool = computed(() => props.ids || group.value.ids)
const pair = ref(pool.value.slice(0, 2))
const showPair = ref(false)
const wrapper = ref<HTMLElement>()
const expanded = ref<HTMLDialogElement>()
const current = ref('')
const view = ref(0)
const zoom = ref(1)
const age = ref(0)
const history = computed(() => props.group === 'history')
const label = computed(() => group.value.views[view.value - 1]?.[0] ?? '正面')
const black = computed(() => group.value === groups.carbon && label.value !== '换个配色')
const selected = computed(() => (showPair.value ? pair.value : pool.value))
const cards = computed(() =>
  selected.value.map((id) => {
    const row = group.value.views[view.value - 1]
    const item = row?.[group.value.ids.indexOf(id) + 1] as [Focus, string] | undefined
    return {
      id,
      focus: item?.[0],
      caption: item?.[1] ?? (props.limited && id === '035' ? limitedClue : clues[id]),
    }
  }),
)
const large = computed(() => cards.value.find((c) => c.id === current.value))
function choose(index: number) {
  view.value = index
  zoom.value = cards.value.some((card) => point(card.id, card.focus)) ? 2.2 : 1
}
function replace(index: number, e: Event) {
  const id = (e.target as HTMLSelectElement).value
  if (pair.value.includes(id)) pair.value.reverse()
  else pair.value[index] = id
}
function year(i: number) {
  age.value = i
  pair.value = i === 0 ? pool.value.slice(0, 2) : pool.value.slice(i - 1, i + 1)
  showPair.value = true
  choose(i < 2 ? 1 : 3)
}
function enlarge(id: string) {
  current.value = id
  expanded.value?.showModal()
}
function switchPhoto() {
  const a = selected.value
  current.value = a[(a.indexOf(current.value) + 1) % a.length]
}
let observer: ResizeObserver | undefined
onMounted(() => {
  if (pool.value.length > 2) {
    const update = () => {
      showPair.value = wrapper.value!.clientWidth < 620
    }
    update()
    if (typeof ResizeObserver !== 'undefined') {
      let last = showPair.value
      observer = new ResizeObserver(() => {
        const narrow = wrapper.value!.clientWidth < 620
        if (last !== narrow) {
          showPair.value = narrow
          last = narrow
        }
      })
      observer.observe(wrapper.value!)
    }
  }
})
onBeforeUnmount(() => observer?.disconnect())
watch(
  () => props.ids,
  () => {
    pair.value = pool.value.slice(0, 2)
    choose(0)
  },
)
</script>
<template>
  <section ref="wrapper" class="pp-lab pp-stack rm-compare" aria-label="同步看图对比">
    <div v-if="history" class="pp-stack">
      <div class="years">
        <button v-for="([date, name], i) in years" :key="date" :aria-pressed="age === i" @click="year(i)">
          <b>{{ date }}</b
          ><small>{{ pool[i] }}</small>
        </button>
      </div>
      <div class="pp-note" aria-live="polite">
        <strong>{{ years[age][1] }} · RM {{ pool[age] }}</strong
        ><br />{{ years[age][2] }}
      </div>
    </div>
    <div class="pp-between">
      <strong>{{ props.ids ? '自选对比' : '同步看图' }} · {{ label }}</strong>
      <button v-if="pool.length > 2" @click="showPair = !showPair">
        {{ showPair ? '展开全部 ' + pool.length + ' 款' : '选两款比较' }}
      </button>
    </div>
    <div v-if="pool.length > 2 && showPair" class="pp-pair">
      <select
        v-for="(id, i) in pair"
        :key="i"
        :value="id"
        :aria-label="i ? '右侧型号' : '左侧型号'"
        @change="replace(i, $event)"
      >
        <option v-for="option in pool" :key="option" :value="option">RM {{ option }}</option>
      </select>
    </div>
    <div class="modes" :style="{ '--modes': group.views.length === 3 ? 2 : group.views.length >= 6 ? 4 : 3 }">
      <button
        v-for="(name, i) in ['正面', ...group.views.map((row) => row[0])]"
        :key="name"
        :aria-pressed="view === i"
        @click="choose(i)"
      >
        {{ name }}
      </button>
    </div>
    <div class="cards" :style="{ '--columns': cards.length }" aria-live="polite">
      <div v-for="card in cards" :key="card.id">
        <button class="pp-photo" :aria-label="'放大 RM ' + card.id + ' ' + label" @click="enlarge(card.id)">
          <b>RM {{ card.id }} <span aria-hidden="true">⤢</span></b>
          <RmPhoto :limited="limited" :model="card.id" :focus="card.focus" :zoom="zoom" :dark-case="black" />
        </button>
        <div>{{ card.caption }}</div>
        <small v-if="card.focus === 'back' && card.id === '67-02'">斜背视图</small>
      </div>
    </div>
    <label class="scale"
      >同步放大<input v-model.number="zoom" type="range" min="1" max="3.5" step="0.05" /><b
        >{{ zoom.toFixed(1) }}×</b
      ></label
    >
    <small
      ><template v-if="limited">RM 035 为限量款斜侧图，暂缺对应表背照。</template
      >点图可看大图。切换特征时保留所选型号，照片按表壳取景，不能直接比较尺寸。</small
    >
    <div v-if="props.ids && group.slug">
      <a :href="withBase(groupPath(group))">继续学习 {{ group.title }} →</a>
    </div>
    <div class="links">
      <div v-for="id in selected" :key="id">
        <a :href="guide(id)">{{ id }} 图鉴</a>
        <a v-if="labIds.includes(id)" :href="withBase(detail(id) + '#rm-lab')">操作演示</a>
      </div>
    </div>
    <dialog ref="expanded" aria-label="对照大图" @click.self="expanded?.close()">
      <div v-if="large" class="pp-stack">
        <div class="pp-between">
          <b>RM {{ large.id }} · {{ label }}</b
          ><button autofocus @click="expanded?.close()">关闭</button>
        </div>
        <RmPhoto :limited="limited" :model="large.id" :focus="large.focus" :zoom="zoom" :dark-case="black" />
        <label class="scale"
          >放大<input v-model.number="zoom" type="range" min="1" max="3.5" step="0.05" />{{
            zoom.toFixed(1)
          }}×</label
        >
        <div>{{ large.caption }}</div>
        <button @click="switchPhoto">同位置看下一款 →</button>
      </div>
    </dialog>
  </section>
</template>
<style scoped>
.modes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(85px, 1fr));
  gap: 6px;
}
.cards,
.years,
.links {
  display: grid;
  grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
  gap: 10px;
}
.cards {
  line-height: 1.55;
}
.cards > div {
  min-width: 0;
}
.pp-photo {
  width: 100%;
  cursor: zoom-in;
  margin-bottom: 8px;
}
.pp-photo b {
  display: block;
  padding-bottom: 6px;
}
.pp-photo span {
  color: var(--vp-c-brand-1);
}
.scale {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-size: 0.94em;
  font-variant-numeric: tabular-nums;
}
.scale input {
  flex: 1;
  min-width: 0;
  accent-color: var(--vp-c-brand-1);
}
.links {
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  font-size: 0.92em;
}
.links a {
  display: inline-block;
  line-height: 2.3;
  margin-right: 4px;
}
.rm-compare dialog {
  margin: auto;
  position: fixed;
  inset: 0;
  padding: 16px;
  width: min(96vw, 74vh, 840px);
  max-height: 94vh;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: rgb(0 0 0/0.7);
}
@container (max-width:600px) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    font-size: max(0.94em, 14px);
  }
  .modes {
    grid-template-columns: repeat(var(--modes), minmax(0, 1fr));
  }
  .years {
    gap: 4px;
  }
  .years button,
  .modes button {
    padding-inline: 4px !important;
  }
}
</style>
