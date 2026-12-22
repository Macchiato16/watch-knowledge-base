<template>
  <svg
    class="reference-diagram"
    role="img"
    aria-label="5711/1A-010 从左到右分四段。5711 是基础型号，通常为四位数字，表示具体款式。/1 是结构码，表示金属链带。A 是材质字母，表示精钢表壳。-010 是配置尾码，用于区分同款的不同配置。"
    viewBox="0 0 336 278"
    text-anchor="middle"
    fill="currentColor"
  >
    <g class="base">
      <text x="84" y="25" class="label">基础型号</text>
      <text x="84" y="50">通常为四位数字</text>
      <text x="84" y="72">区分款式和盘面布局</text>
      <path d="M84 83v7l-23 13v11" />
      <circle cx="84" cy="83" r="2.5" />
      <rect x="9" y="114" width="104" height="50" rx="7" />
      <text x="61" y="151" class="code">5711</text>
    </g>
    <g class="structure">
      <text x="84" y="218" class="label">结构码</text>
      <text x="84" y="243">斜杠和后面的数字</text>
      <text x="84" y="265">表带或镶嵌方式</text>
      <path d="M84 195v-6l64-14v-11" />
      <circle cx="84" cy="195" r="2.5" />
      <rect x="117" y="114" width="62" height="50" rx="7" />
      <text x="148" y="151" class="code">/1</text>
    </g>
    <g class="metal">
      <text x="252" y="25" class="label">材质字母</text>
      <text x="252" y="50">短横线前的字母</text>
      <text x="252" y="72">表示表壳材质</text>
      <path d="M252 83v7l-51 13v11" />
      <circle cx="252" cy="83" r="2.5" />
      <rect x="183" y="114" width="36" height="50" rx="7" />
      <text x="201" y="151" class="code">A</text>
    </g>
    <g class="suffix">
      <text x="252" y="218" class="label">配置尾码</text>
      <text x="252" y="243">短横线后三位数字</text>
      <text x="252" y="265">区分同款的不同配置</text>
      <path d="M252 195v-6l23-14v-11" />
      <circle cx="252" cy="195" r="2.5" />
      <rect x="223" y="114" width="104" height="50" rx="7" />
      <text x="275" y="151" class="code">-010</text>
    </g>
  </svg>
</template>

<style scoped>
.reference-diagram {
  display: block;
  width: 100%;
  max-width: calc(var(--reading-font-size) * 26);
  height: auto;
  margin: 1.4em auto;
  font-size: 16px;
}
.base { color: var(--vp-c-brand-1); }
.structure { color: #856020; }
.metal { color: #20675b; }
.suffix { color: #73527c; }
.dark .structure { color: #e1b676; }
.dark .metal { color: #87cabc; }
.dark .suffix { color: #cfaadc; }
text:not(.label, .code) {
  fill: var(--vp-c-text-1);
}
.label {
  font-size: 19px;
  font-weight: 600;
}
.code {
  font: 600 34px var(--vp-font-family-mono);
}
rect {
  fill-opacity: .1;
}
path {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linejoin: round;
}
</style>
