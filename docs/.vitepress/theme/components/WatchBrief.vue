<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from '../catalog.data'

const { page } = useData()
const watch = computed(() =>
  data.find((item) => item.url === '/' + page.value.relativePath.replace(/\.md$/, ''))!
)
const copyLabel = ref('复制型号')
async function copy() {
  try {
    await navigator.clipboard.writeText(watch.value.ref)
    copyLabel.value = '已复制'
  } catch {
    window.prompt('请复制型号', watch.value.ref)
  }
}
function jump(index: number) {
  const section = document.querySelectorAll<HTMLElement>('.vp-doc h2')[index]
  section?.querySelector<HTMLAnchorElement>('.header-anchor')?.click()
}
</script>

<template>
  <section class="watch-brief" aria-label="表款速查">
    <div class="cover"><slot /></div>
    <div class="specs">
      <div class="copy">
        <strong>{{ watch.ref }}</strong
        ><button @click="copy">{{ copyLabel }}</button>
      </div>
      <dl>
        <dt>系列</dt>
        <dd>{{ watch.series }}</dd>
        <dt>尺寸</dt>
        <dd>{{ watch.size }} mm</dd>
        <dt>机芯系列</dt>
        <dd>{{ watch.calibre }}</dd>
        <dt>动储参考</dt>
        <dd>{{ watch.reserve }}</dd>
        <dt>防水标称</dt>
        <dd>{{ watch.rating }}</dd>
      </dl>
      <div class="footnote">多值对应不同年代或版本，实际防水需检测。</div>
    </div>
    <nav aria-label="专章速查">
      <button @click="jump(0)">识别特征</button>
      <button @click="jump(1)">功能参数</button>
      <button @click="jump(2)">配置图鉴</button>
      <a :href="withBase('/brands/' + watch.brand + '/comparisons/')">同品牌识表</a>
    </nav>
  </section>
</template>

<style scoped>
.watch-brief {
  display: grid;
  grid-template-columns: 41% 1fr;
  gap: 14px 20px;
  font-size: var(--reading-font-size);
  align-items: center;
}
.cover :deep(p) {
  margin: 0 !important;
}
.cover :deep(p img) {
  margin: 0 !important;
  width: 100%;
  height: clamp(190px, 27vw, 300px);
  object-fit: contain;
  object-position: center;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  box-shadow: none;
}
.cover :deep(p img[data-photo-kind='transparent']) {
  background: var(--reading-photo-neutral, var(--vp-c-bg-soft));
}
.watch-brief .cover :deep(p img[src*="/richard-mille/"][src*="-front.png"]) {
  background: #000;
  padding: 0;
}
.copy,
nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.copy {
  flex-wrap: wrap;
}
.copy strong {
  font: 600 1.16em/1.4 var(--vp-font-family-mono);
}
.copy button,
nav button,
nav a {
  font-size: 0.89em;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  min-height: 42px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px 14px;
  margin: 12px 0;
  line-height: 1.5;
}
dt,
.footnote {
  color: var(--vp-c-text-2);
  font-size: 0.9em;
}
dd {
  margin: 0;
  overflow-wrap: anywhere;
}
nav {
  grid-column: 1/-1;
  background: var(--vp-c-bg-soft);
  border-radius: 10px;
  padding: 0 8px;
  flex-wrap: wrap;
}
nav > * {
  flex: 1;
  display: grid;
  place-items: center;
  white-space: nowrap;
}
nav > *:hover,
.copy button:hover {
  text-decoration: underline;
}
@media (max-width: 580px) {
  .watch-brief {
    grid-template-columns: 42% 1fr;
    gap: 10px;
    font-size: min(16px, var(--reading-font-size));
  }
  .copy strong {
    font-size: 1.03em;
  }
  .cover :deep(p img) {
    height: 225px;
  }
  dl {
    gap: 6px;
    font-size: 0.91em;
    margin: 6px 0;
  }
  .footnote {
    font-size: 13px;
    line-height: 1.5;
  }
  nav button,
  nav a {
    font-size: 13px;
    min-height: 44px;
  }
}
@media (max-width: 480px) {
  .watch-brief {
    grid-template-columns: minmax(0, 1fr);
  }
  .cover :deep(p img) {
    height: clamp(215px, 63vw, 280px);
  }
}
</style>
