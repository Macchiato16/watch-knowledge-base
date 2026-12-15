<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ImageViewer from './components/ImageViewer.vue'
import ReadingToolbar from './components/ReadingToolbar.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <ImageViewer />
      <ReadingToolbar />
    </template>
  </Layout>
</template>
