<script setup lang="ts">
import { ref } from 'vue'
import './reader.css'

defineProps<{ question: string; choices: string[]; correct: number; why: string; hint: string }>()
const answer = ref(-1)
</script>

<template>
  <section class="pp-lab pp-stack try-it" :aria-label="question">
    <strong>{{ question }}</strong>
    <div class="pp-row">
      <button
        v-for="(choice, i) in choices"
        :key="choice"
        type="button"
        @click="answer = i"
        :aria-pressed="answer === i"
      >
        {{ choice }}
      </button>
    </div>
    <div role="status" v-if="answer >= 0" class="pp-note">
      {{ answer === correct ? '答对了。' + why : hint + ' 再选一次。' }}
    </div>
  </section>
</template>

<style scoped>
.try-it {
  font-size: inherit;
}
.try-it button {
  min-height: 44px;
  white-space: normal;
}
</style>
