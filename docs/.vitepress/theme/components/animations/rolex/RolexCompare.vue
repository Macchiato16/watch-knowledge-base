<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import ModelCompare from '../../ModelCompare.vue'
import { path } from './catalog'
import { topics, collection, related } from './topics'
const props = defineProps<{ topic?: string; ids?: string[] }>()
const selection = defineModel<string[]>('selection')
const group = computed(() => (props.topic ? topics[props.topic] : related(props.ids!)[0]))
const data = computed(() => collection(props.ids ?? group.value.ids, group.value?.title ?? '劳力士自选对比'))
</script>
<template>
  <ModelCompare :collection="data" v-model:selection="selection" />
  <a v-if="ids && group" :href="withBase(path(group.slug))">专题 · {{ group.title }} →</a>
</template>
