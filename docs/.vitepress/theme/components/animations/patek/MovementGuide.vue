<script setup lang="ts">
import { withBase } from 'vitepress'
import PlateGuide from './PlateGuide.vue'
import { calibers } from './calibers'
</script>

<template>
  <PlateGuide title="机芯实物图鉴" :plates="calibers">
    <template #more="{ plate: movement }">
      <details v-if="movement.branches" :key="movement.name">
        <summary>{{ movement.family }} 家族搭载型号</summary>
        <div class="family">
          <strong>{{ movement.family }}</strong>
          <div>
            <a
              v-for="[suffix, model, link] in movement.branches"
              :key="link"
              :href="withBase('/brands/patek-philippe/' + link)"
            >
              <span>{{ suffix }}</span>{{ model }} →
            </a>
          </div>
        </div>
      </details>
    </template>
  </PlateGuide>
</template>
<style scoped>
.family {
  display: grid;
  grid-template-columns: max-content 1fr;
  align-items: center;
  font-size: 0.91em;
}
.family strong {
  padding-right: 0.7em;
}
.family a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  position: relative;
  padding-left: 1.2em;
  min-height: 44px;
}
.family a:before,
.family a:after {
  content: '';
  position: absolute;
  left: 0;
  border-left: 1px solid var(--vp-c-divider);
  width: 0.85em;
  height: 50%;
}
.family a:before {
  top: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.family a:after {
  bottom: 0;
}
.family a:first-child:before {
  border-left: 0;
}
.family a:last-child:after {
  display: none;
}
.family span {
  color: var(--vp-c-text-1);
}
</style>
