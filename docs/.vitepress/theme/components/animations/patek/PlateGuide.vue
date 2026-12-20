<script setup lang="ts" generic="T extends Plate">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import FocusPhoto from '../../FocusPhoto.vue'
import type { Plate } from './plates'
import './reader.css'

const props = defineProps<{ plates: T[]; title: string }>()
const choice = ref(0)
const active = ref(-1)
const plate = computed(() => props.plates[choice.value])
const detail = computed(() => plate.value.spots[active.value])
function select(i: number) {
  choice.value = i
  active.value = -1
}
</script>
<template>
  <section class="pp-lab plate-guide" :aria-label="title">
    <div v-if="plates.length > 1" class="pp-nav">
      <button v-for="(item, i) in plates" :key="item.name" :aria-pressed="i === choice" @click="select(i)">
        {{ item.type }}
      </button>
    </div>
    <div class="pp-split">
      <FocusPhoto
        :frame="plate"
        :target="detail?.[1]"
        :alt="plate.name"
        :zoom="detail ? (detail[3] ?? 2.65) : 1"
      >
        <template v-if="!detail">
          <button
            v-for="([name, [x, y]], i) in plate.spots"
            :key="name"
            class="pp-pin"
            :aria-label="'放大' + name"
            :style="{ left: x / 2 + '%', top: y / 1.74 + '%' }"
            @click="active = i"
          >
            {{ i + 1 }}
          </button>
        </template>
        <button v-else class="restore" @click="active = -1">看全图</button>
      </FocusPhoto>
      <div class="pp-stack">
        <div class="pp-between">
          <strong>{{ plate.name }}</strong>
          <a v-if="plate.link" :href="withBase('/brands/patek-philippe/' + plate.link)"
            >看 {{ plate.model }} →</a
          >
        </div>
        <div class="pp-row">
          <button
            v-for="([name], i) in plate.spots"
            :key="name"
            :aria-pressed="active === i"
            @click="active = active === i ? -1 : i"
          >
            {{ i + 1 }} {{ name }}
          </button>
        </div>
        <div class="pp-note" aria-live="polite">{{ detail?.[2] ?? plate.description }}</div>
        <slot name="more" :plate="plate" />
      </div>
    </div>
  </section>
</template>
<style scoped>
@container (max-width: 26em) {
  .pp-nav button {
    flex: 1 1 28%;
  }
}
.pp-pin {
  position: absolute;
  width: 44px;
  height: 44px;
  transform: translate(-50%, -50%);
  font-weight: 700;
  background: radial-gradient(circle, white 42%, #284a67 44% 48%, transparent 50%);
  color: #284a67;
}
.restore {
  position: absolute;
  bottom: 6px;
  right: 6px;
}
</style>
