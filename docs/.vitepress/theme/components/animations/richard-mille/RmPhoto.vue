<script setup lang="ts">
import { computed } from 'vue'
import FocusPhoto from '../../FocusPhoto.vue'
import { photo, point, type Focus, type Target } from './comparison'
const props = defineProps<{
  model: string
  focus?: Focus
  zoom?: number
  darkCase?: boolean
  limited?: boolean
  marks?: Target[]
  alt?: string
  hideMark?: boolean
}>()
const frame = computed(() => photo(props.model, props.focus, props.darkCase, props.limited))
const target = computed(() => point(props.model, props.focus, props.darkCase))
</script>
<template>
  <FocusPhoto
    class="rm-frame"
    :frame="frame"
    :target="target"
    :zoom="zoom"
    :marks="marks"
    :hide-mark="hideMark"
    :alt="alt ?? 'RM ' + model + (focus === 'back' ? ' 表背' : ' 腕表')"
  >
    <slot />
  </FocusPhoto>
</template>
