<script setup lang="ts">
import { useData } from 'vitepress'
import Photo from '../animations/patek/Photo.vue'
import { find } from './recognition'

type Diagram = { model: string; parts: [string, string, string][] }
const examples: Record<string, Diagram> = {
  'richard-mille': {
    model: 'RM 35-02',
    parts: [
      ['RM', '品牌简称', 'Richard Mille'],
      [' 35', '型号组', '纳达尔运动线'],
      ['-02', '具体款型', '35 组首款透底自动款'],
      [' FQ', '材质后缀', 'Fibre de Quartz 石英纤维表壳'],
    ],
  },
  rolex: {
    model: '126710BLNR',
    parts: [
      ['126710', '六位表头', '格林尼治型 II，末位 0 对应钢款'],
      ['BLNR', '外圈', '蓝黑双色'],
      ['-0002', '配置尾码', '这款配纪念型五珠带'],
    ],
  },
  'audemars-piguet': {
    model: '15510',
    parts: [
      ['15510ST', '表头', '15510 大三针，ST 为精钢'],
      ['.OO', '外观', '常规素圈'],
      ['.1320ST', '链带', '1320 系列精钢链带'],
      ['.01', '版本', '蓝盘，五十周年摆陀'],
    ],
  },
}
const brand = useData().page.value.relativePath.split('/')[1]
const { model, parts } = examples[brand]
const code = parts.map(([part]) => part).join('')
</script>

<template>
  <figure class="code-key" aria-label="完整型号分段图">
    <figcaption>
      <span v-for="[part] in parts" :key="part">{{ part }}</span>
    </figcaption>
    <Photo
      :src="find(model).photo"
      :focus="brand === 'rolex' ? [50, 55, 1.32] : undefined"
      :label="code + ' 正面'"
    />
    <dl>
      <div v-for="[part, name, detail] in parts" :key="part">
        <dt>{{ part.trim() }}</dt>
        <dd>
          <b>{{ name }}</b
          ><br />{{ detail }}
        </dd>
      </div>
    </dl>
  </figure>
</template>

<style scoped>
.code-key {
  display: grid;
  grid-template-columns: 34% minmax(0, 1fr);
  gap: 0.75em;
  align-items: center;
  margin: 1.1em auto;
  max-width: 36em;
  font-size: var(--reading-font-size);
  container-type: inline-size;
}
.code-key figcaption {
  grid-column: 1 / -1;
  text-align: center;
  font: 600 clamp(15px, 5.7cqw, 25px)/1.7 var(--vp-font-family-mono);
  white-space: pre;
  margin: 0;
}
.code-key span {
  display: inline-block;
  border-radius: 5px;
  padding: 0 0.18em;
  margin: 0 0.05em;
  background: color-mix(in srgb, currentColor 9%, transparent);
}
.code-key span,
.code-key dt {
  color: var(--vp-c-brand-1);
}
.code-key span:nth-child(2),
dl div:nth-child(2) dt {
  color: #856020;
}
.code-key span:nth-child(3),
dl div:nth-child(3) dt {
  color: #20675b;
}
.code-key span:nth-child(4),
dl div:nth-child(4) dt {
  color: #73527c;
}
.dark .code-key span:nth-child(2),
.dark dl div:nth-child(2) dt {
  color: #e1b676;
}
.dark .code-key span:nth-child(3),
.dark dl div:nth-child(3) dt {
  color: #80c9b7;
}
.dark .code-key span:nth-child(4),
.dark dl div:nth-child(4) dt {
  color: #d5abdf;
}
.code-key .pp-photo {
  aspect-ratio: 3 / 4;
  background: white;
}
dl,
dd {
  margin: 0;
}
dl div {
  display: grid;
  grid-template-columns: 8ch 1fr;
  align-items: baseline;
  font-size: max(14px, 0.92em);
  line-height: 1.5;
  padding: 0.35em 0;
}
dl div + div {
  border-top: 1px solid var(--vp-c-divider);
}
dt {
  font: 600 1em var(--vp-font-family-mono);
}
@media (max-width: 420px) {
  dl div {
    display: block;
  }
  dt {
    display: inline;
    margin-right: 0.5em;
  }
  dd {
    display: inline;
  }
}
</style>
