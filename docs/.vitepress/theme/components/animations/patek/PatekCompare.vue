<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import VisualCompare from '../../VisualCompare.vue'
import { topics, collection, related, path } from './compareData'
import { views } from './views'
const props = defineProps<{ topic?: string; ids?: string[]; hint?: string }>()
const key = computed(() => props.topic || related(props.ids!)[0]?.[0])
const group = computed(() => topics[key.value])
const set = computed(() => ({
  ...collection(props.ids || group.value.ids, views[key.value], group.value?.title),
  hint: props.hint,
}))
</script>
<template>
  <VisualCompare :collection="set" />
  <a v-if="ids && group" :href="withBase(path(group.slug))">继续学习 {{ group.title }} →</a>
</template>
