<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import MobileReading from './components/MobileReading.vue'
import './general.css'
import DefaultTheme from 'vitepress/theme'
import ImageViewer from './components/ImageViewer.vue'
import ReadingToolbar from './components/ReadingToolbar.vue'

const { page } = useData()
const general = computed(() => page.value.relativePath.startsWith('general/'))
const { Layout } = DefaultTheme
</script>

<template>
  <Layout :class="{ general }">
    <template #layout-bottom>
      <MobileReading v-if="general" :key="page.relativePath" :path="page.relativePath" />
      <ImageViewer />
      <ReadingToolbar />
    </template>
  </Layout>
</template>
