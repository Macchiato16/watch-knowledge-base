<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import StudyPanel from '../../StudyPanel.vue'
import { lessons, type Lesson } from './lessons'
import './lab.css'

const props = defineProps<{ lesson: keyof typeof lessons }>()
const data: Lesson = lessons[props.lesson]
const mode = ref(0)
const selected = ref<number>()
const mechanism = ref(false)
</script>

<template>
  <StudyPanel :title="data.title" v-slot="{ expanded, expand }">
    <section id="function-lab" class="function-lab" :aria-label="data.title">
      <div class="lab-nav">
        <div class="lab-group">
          <button v-for="(label,i) in ['原理演示','实表对照','随堂练习']" :key="label"
            :aria-pressed="mode === i" @click="mode = i">{{ label }}</button>
        </div>
        <button v-if="!expanded" class="study-expand" @click="expand">展开查看 ↗</button>
      </div>
      <div v-show="mode === 0" :class="{ 'show-mechanism': mechanism }">
        <div class="lab-cue">{{ data.cue }}</div>
        <slot :mechanism="mechanism" :switchView="() => mechanism = !mechanism" />
      </div>
      <div v-if="mode === 1" class="lab-photos">
        <figure v-for="[file,label,detail] in data.photos" :key="file">
          <button class="lab-photo" :aria-label="'放大查看'+label" @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()">
            <img :src="withBase(file.startsWith('/') ? file : '/images/general/functions/'+(data.folder ?? lesson)+'/'+file)" :alt="label" />
          </button>
          <figcaption><strong>{{ label }}</strong>{{ detail }}</figcaption>
        </figure>
        <small>点图放大。演示为原理示意，零件布局以具体型号为准。</small>
      </div>
      <div v-if="mode === 2" class="lab-quiz">
        <strong>{{ data.question }}</strong>
        <button v-for="(choice,i) in data.choices" :key="choice" :aria-pressed="selected === i"
          @click="selected = i">{{ 'ABC'[i] }}　{{ choice }}</button>
        <div role="status">
          <template v-if="selected !== undefined">
            <b>{{ selected === data.answer ? '答对了' : '再想一想' }}</b>　{{ data.why }}
          </template>
        </div>
        <button v-if="selected !== undefined" @click="selected = undefined; mode = 0">回到演示验证</button>
      </div>
    </section>
  </StudyPanel>
</template>
