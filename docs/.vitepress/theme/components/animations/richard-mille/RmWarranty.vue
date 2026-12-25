<script setup lang="ts">
import './diagram.css'
const fields = [
  ['表壳个体号', '/148', '表壳刻字', '个体号栏'],
  ['限量序号', '009/140', '顺位 / 总量', '限量栏'],
  ['机芯独立号', '按实物抄', '机芯刻号', '机芯号栏'],
]
</script>

<template>
  <section class="rm-visual" aria-label="新表与官方二手保修对照">
    <strong>新表原始保修 · 3 + 2 示意</strong>
    <svg viewBox="0 0 310 124" role="img" aria-label="首次购表起三年，按条款完成官方防水检测及规定服务，满足条件到五年">
      <path d="M24 58H180" stroke="var(--vp-c-brand-1)" stroke-width="7" />
      <path d="M180 58H284" stroke="var(--vp-c-warning-1)" stroke-width="7" stroke-dasharray="8 4" />
      <g v-for="[left,year] in [[24,0],[180,3],[284,5]]" :key="year" :transform="`translate(${left} 58)`">
        <circle r="7" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="3" />
        <text y="-18" font-weight="700">{{ year }} 年</text>
      </g>
      <text x="33" y="91">首次购表</text>
      <text x="180" y="91">官方防水检测</text>
      <text x="180" y="111">按条款保养、登记</text>
      <text x="280" y="91" fill="var(--vp-c-warning-1)">有条件</text>
    </svg>
    <small>虚线不是自动延保。即便写着五年，也要看规定周期和服务记录。普通转手不重算。</small>
    <article>
      <b>官方认证二手 · Pre-Owned</b>
      <div class="months" aria-hidden="true"><i v-for="month in 24" :key="month" /></div>
      <strong class="accent">独立 24 个月国际保修</strong><small>不是新表续期，也不是重启 3 + 2。</small>
    </article>
  </section>
  <section class="rm-visual" aria-label="三套编号分别核对">
    <strong>沿列向下核对，不横向比号码</strong>
    <div class="fields">
      <article v-for="[title, sample, origin, target] in fields" :key="title">
        <b>{{ title }}</b><small>{{ origin }}</small>
        <strong class="accent">{{ sample }}</strong>
        <div aria-hidden="true">↓</div>{{ target }}
      </article>
    </div>
    <small>各列为独立示例，不代表同一枚表。机芯型号不是机芯独立号。</small>
  </section>
</template>

<style scoped>
article { margin-top: 12px; }
.months, .fields { display: grid; gap: 4px; margin-bottom: 8px; }
.months { grid-template-columns: repeat(24, 1fr); margin-top: 10px; }
i { background: var(--vp-c-brand-1); height: 12px; }
i:nth-child(n+13) { opacity: .6; }
.fields { grid-template-columns: repeat(3, minmax(0,1fr)); text-align: center; font-size: .88em; }
.fields article { padding: 12px 3px; }
.fields small { margin: 6px 0; font-size: .95em; }
</style>
