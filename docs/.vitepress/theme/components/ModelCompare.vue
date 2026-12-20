<script setup lang="ts">
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { chooseWatch, type ComparisonSet } from './modelCompare'
import FocusPhoto from './FocusPhoto.vue'
import StudyPanel from './StudyPanel.vue'
import './animations/patek/reader.css'

const props = defineProps<{ collection: ComparisonSet }>()
const ids = computed(() => props.collection.models.map((m) => m.id))
const selection = defineModel<string[]>('selection')
const pair = computed(() => selection.value ?? ids.value.slice(0, 2))
const narrow = ref(false)
const pairChoice = ref<boolean>()
const onlyTwo = computed(() => ids.value.length > 2 && (pairChoice.value ?? narrow.value))
const active = ref(0)
const zoom = ref(1)
const marks = ref(true)
const view = computed(() => props.collection.views[active.value])
const cards = computed(() =>
  (onlyTwo.value ? pair.value : ids.value).map((id) => ({
    ...props.collection.models.find((m) => m.id === id)!,
    item: view.value.photos[id],
  })),
)
const current = ref('')
const large = computed(() => cards.value.find((c) => c.id === current.value))
const dialog = ref<HTMLDialogElement>()
const root = ref<HTMLElement>()
let observer: ResizeObserver | undefined
onMounted(() => {
  const resize = () => {
    if (root.value) narrow.value = root.value.clientWidth < 600
  }
  resize()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(resize)
    observer.observe(root.value!)
  }
})
onBeforeUnmount(() => observer?.disconnect())
function select(i: number, e: Event) {
  selection.value = chooseWatch(pair.value, i, e)
}
function switchView(i: number) {
  active.value = i
  zoom.value = view.value.zoom
}
function enlarge(id: string) {
  current.value = id
  dialog.value?.showModal()
}
function cycle() {
  const available = cards.value.filter((c) => c.item)
  const i = available.findIndex((c) => c.id === current.value)
  current.value = available[(i + 1) % available.length].id
}
watch(
  () => ids.value.join('/'),
  () => {
    selection.value = ids.value.slice(0, 2)
    pairChoice.value = undefined
    switchView(0)
  },
)
</script>
<template>
  <div ref="root" class="model-compare visual">
    <StudyPanel :title="collection.title" v-slot="{ expanded, expand }">
      <section class="pp-lab pp-stack" :class="{ expanded }" aria-label="同步看图对比">
        <div class="pp-between">
          <strong>{{ view.label }} · {{ cards.length }} 款</strong>
          <div class="pp-row">
            <button v-if="ids.length > 2" @click="pairChoice = !onlyTwo">
              {{ onlyTwo ? '展开全部 ' + ids.length + ' 款' : '两款并排' }}
            </button>
            <button v-if="!expanded" class="study-expand" @click="expand">展开对照</button>
          </div>
        </div>
        <div class="pp-pair" v-if="onlyTwo">
          <select
            v-for="(id, i) in pair"
            :key="i"
            :aria-label="i ? '右侧型号' : '左侧型号'"
            :value="id"
            @change="select(i, $event)"
          >
            <option v-for="option in ids" :key="option" :value="option">{{ option.toUpperCase() }}</option>
          </select>
        </div>
        <div class="features pp-features">
          <button
            v-for="(feature, i) in collection.views"
            :key="feature.label"
            :aria-pressed="i === active"
            @click="switchView(i)"
          >
            {{ feature.label }}
          </button>
        </div>
        <div class="gallery" :style="{ '--count': Math.min(3,cards.length) }" aria-live="polite">
          <div v-for="card in cards" :key="card.id" class="column">
            <template v-if="card.item">
              <button
                class="pp-photo photo"
                :aria-label="'放大查看 ' + card.id + ' ' + view.label"
                @click="enlarge(card.id)"
              >
                <b>{{ card.item.variant || card.code }} <span aria-hidden="true">⤢</span></b>
                <FocusPhoto
                  :frame="card.item.frame"
                  :target="card.item.point"
                  :zoom="zoom"
                  :hide-mark="!marks"
                  :alt="(card.item.variant || card.code) + ' ' + view.label"
                />
              </button>
              <div>{{ card.item.caption }}</div>
            </template>
            <div v-else class="pp-note">{{ card.id }} 暂缺对应照片，请切回正面对比。</div>
          </div>
        </div>
        <div class="tools">
          <label
            >同步放大<input v-model.number="zoom" type="range" min="1" max="3.5" step="0.1" /><b
              >{{ zoom.toFixed(1) }}×</b
            ></label
          >
          <button v-if="cards.some((c) => c.item?.point)" @click="marks = !marks">
            {{ marks ? '隐藏标注' : '显示标注' }}
          </button>
          <button @click="zoom = 1">全貌</button>
        </div>
        <small>{{ collection.hint || '点照片可看大图。各图按表壳取景，尺寸请以标称数据为准。' }}</small>
        <div class="links">
          <div v-for="card in cards" :key="card.id">
            <a :href="withBase(card.guide)">{{ card.id.toUpperCase() }} 图鉴</a> <a :href="withBase(card.lab)">操作演示</a>
          </div>
        </div>
        <dialog ref="dialog" aria-label="放大观察" @click.self="dialog?.close()">
          <div v-if="large?.item" class="pp-stack">
            <div class="pp-between">
              <strong>{{ large.item.variant || large.code }} · {{ view.label }}</strong
              ><button autofocus @click="dialog?.close()">关闭</button>
            </div>
            <FocusPhoto
              :frame="large.item.frame"
              :target="large.item.point"
              :zoom="zoom"
              :hide-mark="!marks"
              :alt="large.id + ' ' + view.label"
            />
            <label
              >放大<input type="range" v-model.number="zoom" min="1" max="3.5" step="0.1" />{{
                zoom.toFixed(1)
              }}×</label
            >
            <div>{{ large.item.caption }}</div>
            <div class="pp-row">
              <button v-if="large.item.point" @click="marks = !marks">
                {{ marks ? '隐藏标注' : '显示标注' }}</button
              ><button @click="cycle">同位置看下一款</button>
            </div>
          </div>
        </dialog>
      </section>
    </StudyPanel>
  </div>
</template>
<style scoped>
.study-expand {
  display: inline-block;
}
.pp-lab.expanded {
  border: 0;
  margin: 0;
  padding: 10px 0;
}
.features,
.gallery,
.links {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(var(--count, 2), minmax(0, 1fr));
}
.features {
  grid-template-columns: repeat(auto-fit, minmax(95px, 1fr));
  gap: 6px;
}
.gallery {
  align-items: start;
}
.column,
.photo {
  min-width: 0;
  width: 100%;
}
.photo {
  cursor: zoom-in;
  margin-bottom: 6px;
}
.photo b {
  display: block;
  font-size: 0.94em;
  min-height: 2lh;
  text-wrap: balance;
  font-variant-numeric: tabular-nums;
}
.photo span {
  color: var(--vp-c-brand-1);
}
.tools,
label {
  display: flex;
  align-items: center;
  gap: 8px;
}
label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  font-size: max(14px, 0.9em);
  font-variant-numeric: tabular-nums;
}
label input {
  min-width: 0;
  flex: 1;
  accent-color: var(--vp-c-brand-1);
}
.links {
  font-size: max(0.88em, 14px);
  grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
}
.links a {
  display: inline-block;
  line-height: 2.5;
  margin-right: 8px;
}
.pp-lab dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  padding: 14px;
  width: min(96vw, 72vh, 850px);
  max-height: 95vh;
  overscroll-behavior: contain;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
}
dialog::backdrop {
  background: #000a;
}
@container (max-width:560px) {
  .gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    font-size: max(14px, 0.94em);
  }
  .features {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .features button,
  .tools button {
    padding-inline: 4px !important;
  }
  .tools {
    flex-wrap: wrap;
    gap: 6px;
  }
  .tools label {
    flex-basis: 190px;
  }
}
@container (max-width:350px) {
  .tools label {
    flex-basis: 100%;
  }
  .tools button {
    flex: 1;
  }
}
@media (max-width: 767px) {
  .model-compare :deep(.study-dialog) {
    padding-inline: 12px;
  }
}
</style>
