<script setup lang="ts">
import { computed, ref } from 'vue'
import { dials } from './dials'
import Photo from './Photo.vue'
import './reader.css'
const props = defineProps<{ model: string }>()
const dial = computed(() => dials[props.model])
const current = ref(0)
const pins = ref(true)
const test = ref(false)
const target = ref(0)
const selected = ref(-1)
function pick(i: number) {
  current.value = i
  selected.value = i
  pins.value = true
}
function change() {
  test.value = !test.value
  selected.value = -1
  pins.value = true
}
</script>
<template>
  <section id="pp-dial" class="pp-lab" :aria-label="model + ' 表盘识读'">
    <div class="pp-between">
      <strong>{{ dial.code }}</strong>
      <div class="pp-row">
        <button v-if="!test" :aria-pressed="pins" @click="pins = !pins">
          {{ pins ? '隐藏标注' : '显示标注' }}
        </button>
        <button :aria-pressed="test" @click="change">{{ test ? '返回讲解' : '找部位' }}</button>
      </div>
    </div>
    <div class="pp-split">
      <div class="face">
        <Photo :src="dial.src" :label="dial.code" :focus="dial.crop" />
        <template v-if="pins">
          <button
            v-for="([x, y, label], i) in dial.points"
            :key="label"
            class="pp-pin"
            :style="{ left: x / 2 + '%', top: (y / 174) * 100 + '%' }"
            :aria-label="test ? '位置 ' + (i + 1) : label"
            :aria-pressed="(test ? selected : current) === i"
            @click="pick(i)"
          >
            <span>{{ i + 1 }}</span>
          </button>
        </template>
      </div>
      <div class="pp-stack" aria-live="polite">
        <strong v-if="test">哪一处是「{{ dial.points[target][2] }}」？</strong>
        <div v-else class="pp-row">
          <button
            v-for="([, , label], i) in dial.points"
            :key="label"
            :aria-pressed="current === i"
            @click="pick(i)"
          >
            {{ i + 1 }} {{ label }}
          </button>
        </div>
        <div v-if="!test || selected >= 0" class="pp-note">
          <strong v-if="test"
            >{{ selected === target ? '答对了' : '这是' + dial.points[selected][2] + '，再找找' }}。</strong
          >
          {{ dial.points[current][3] }}
        </div>
        <button
          v-if="test && selected === target"
          @click="target = (target + 1) % dial.points.length; selected = -1"
        >
          下一处 →
        </button>
        <details v-if="['5164', '5261', '5822'].includes(model) && !test">
          <summary>查看另一角度</summary>
          <Photo
            :src="'/images/brands/patek-philippe/study/' + model + '_2.jpg'"
            :label="dial.code + ' 补充图'"
          />
        </details>
        <small>点数字看对应位置，点照片空白处放大原图。标注仅对应图中配置。</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.face {
  position: relative;
  margin-top: 10px;
}
.pp-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  width: clamp(32px, 12cqw, 44px);
  height: clamp(32px, 12cqw, 44px);
  display: grid;
  place-content: center;
  touch-action: manipulation;
}
.pp-pin span {
  display: grid;
  place-content: center;
  border-radius: 50%;
  width: 23px;
  height: 23px;
  background: #fff;
  color: #253a50;
  border: 1px solid #34475b;
  font-weight: 650;
  font-size: 14px;
  box-shadow: 0 1px 4px #0006;
}
.pp-pin[aria-pressed='true'] span {
  background: #214d74;
  color: white;
  border: 2px solid white;
  box-shadow: 0 0 0 4px #eed09a99;
}
</style>
