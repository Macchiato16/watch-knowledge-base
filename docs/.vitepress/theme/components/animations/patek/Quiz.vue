<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Photo from './Photo.vue'
const props = defineProps<{ items: { name: string; src: string; why: string; focus?: number[] }[] }>()
const index = ref(0)
const choice = ref('')
const options = ref<string[]>([])
const item = computed(() => props.items[index.value])
function next() {
  const list = props.items.filter((x) => x !== item.value)
  const draw = () => list.splice(Math.floor(Math.random() * list.length), 1)[0]
  const target = draw()
  index.value = props.items.indexOf(target)
  const answers = [draw().name, draw().name]
  answers.splice(Math.floor(Math.random() * 3), 0, target.name)
  options.value = answers
  choice.value = ''
}
onMounted(next)
</script>
<template>
  <div class="pp-split">
    <Photo :src="item.src" :focus="item.focus" label="待辨认的腕表" />
    <div class="pp-stack">
      <strong>图中是哪一款？</strong>
      <button v-for="o in options" :key="o" :aria-pressed="choice === o" @click="choice = o">{{ o }}</button>
      <div role="status" v-if="choice" class="pp-note">
        <strong>{{ choice === item.name ? '答对了' : '再核对一下' }} · {{ item.name }}</strong>
        <div>{{ item.why }}</div>
      </div>
      <button @click="next">下一题 →</button>
    </div>
  </div>
</template>
