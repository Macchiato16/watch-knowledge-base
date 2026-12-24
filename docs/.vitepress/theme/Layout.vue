<script setup lang="ts">
import { useData } from 'vitepress'
import { nextTick, onMounted } from 'vue'
import StudyReading from './components/StudyReading.vue'
import './study.css'
import DefaultTheme from 'vitepress/theme-without-fonts'
import ImageViewer from './components/ImageViewer.vue'
import ReadingToolbar from './components/ReadingToolbar.vue'

const { page } = useData()
const { Layout } = DefaultTheme
onMounted(() => {
  nextTick(() => document.dispatchEvent(new Event('wkb:ready')))
})
</script>

<template>
  <Layout class="study-layout">
    <template #layout-bottom>
      <StudyReading v-if="!page.isNotFound" :key="page.relativePath" :path="page.relativePath" />
      <ImageViewer />
      <ReadingToolbar />
    </template>
  </Layout>
</template>
