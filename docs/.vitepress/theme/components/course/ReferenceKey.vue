<script setup lang="ts">
import { useData } from 'vitepress'
import Photo from '../animations/patek/Photo.vue'
import { find } from './recognition'

type Diagram = { model: string; parts: [string, string, string][] }
const examples: Record<string, Diagram> = {
  'patek-philippe': {
    model: '5711',
    parts: [
      ['5711', '基础型号', '锁定表款系列、尺寸与核心功能'],
      ['/1', '结构与镶嵌码', '/1 为原厂一体金属链带；无斜杠为皮/胶/复合带；/200·/1200·/1300 为原厂镶嵌'],
      ['A', '表壳材质字母', 'A 精钢、J 黄金、R 玫瑰金、G 白金、P 铂金、AR 间金、T 稀有钛'],
      ['-010', '三位配置尾码', '仅区分同型号内具体盘色/版本，严禁跨型号盲猜'],
    ],
  },
  'richard-mille': {
    model: 'RM 35-02',
    parts: [
      ['RM 35-02', '基础型号（前段）', '锁定表款系列与具体代际'],
      [' FQ', '材质后缀（后段）', '锁定表壳大类，FQ 指石英纤维'],
      ['/002', '尾标编号（尾段）', '个体号、限量号或合作缩写，用于表证配对'],
    ],
  },
  rolex: {
    model: '126710BLNR',
    parts: [
      ['126710', '六位表头', '第 5 位定结构，末位 0 为蚝式钢（官网/吊牌前常加 m）'],
      ['BLNR', '外圈后缀', '法语 Bleu / Noir 蓝黑双色“国米圈”'],
      ['-0002', '配置尾码', '此款对应纪念型五珠带；保卡背面不印尾码，须看吊牌与实物'],
    ],
  },
  'audemars-piguet': {
    model: '15510',
    parts: [
      ['15510ST', '表头与材质', '15510 大三针，ST 精钢（OR/BA/BC/PT/TI/XT/SG/CE/CB/CD/FC）'],
      ['.OO', '外观修饰', '.OO 常规素圈，.ZZ 镶钻，.GG 霜金，.YY 彩宝（注意 BC 为白金材质码）'],
      ['.1320ST', '链带与表带', '1320 递减薄钢链（1240 Jumbo / 1220 老 41 / 1225 陶带 / CR 皮带 / CA 胶带）'],
      ['.01', '版本尾码', '50 周年蓝盘（常规蓝盘为 .06、黑盘为 .07）；绿保卡背面不印尾码，不可跨款盲猜'],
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
      :focus="brand === 'rolex' ? [50, 55, 1.32] : brand === 'patek-philippe' ? [50, 48, 1.42] : brand === 'audemars-piguet' ? [50, 46, 1.38] : undefined"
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
  font: 600 clamp(13px, 4.6cqw, 24px)/1.7 var(--vp-font-family-mono);
  white-space: pre-wrap;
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
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
}
dl,
dd {
  margin: 0;
}
dl div {
  display: grid;
  grid-template-columns: 9.5ch 1fr;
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
