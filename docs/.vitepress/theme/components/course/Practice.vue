<script setup lang="ts">
import { useData } from 'vitepress'
import CourseQuiz from '../animations/patek/CourseQuiz.vue'
import { build, mixed } from './bank'
// A practice page can move without changing its question bank or saved progress.
const props = defineProps<{ topic?: string }>()
const { page } = useData()
const [, brand, key] = page.value.relativePath.replace('.md', '').split('/')
const topic = props.topic ?? (key === 'bracelets' ? 'clasps' : key === 'trade-cases' ? 'cases' : key)
const questions = key ? build(brand)[topic] : mixed()
const storage = key ? 'academy-' + brand + '-' + topic : 'academy-all'
</script>
<template><CourseQuiz :questions="questions" :storage-key="storage" /></template>
