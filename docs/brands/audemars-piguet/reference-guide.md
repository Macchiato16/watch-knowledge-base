<script setup>
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import ApBasics from '../../.vitepress/theme/components/animations/audemars-piguet/ApBasics.vue'
import AudemarsPiguetReferenceExplorer from '../../.vitepress/theme/components/animations/AudemarsPiguetReferenceExplorer.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
</script>

# 爱彼型号与编码解读

爱彼常见的完整型号用三个圆点分成四段。从左往右读，依次看表头、外观配置、表带和具体版本。

## 一、型号的基本读法

<ReferenceKey />

第一段里，五位数字认表款，后面的字母认表壳材质。第三段里的字母则跟表带有关。图中的 `ST` 出现两次，分别代表精钢表壳和精钢链带。

常见的外观码里，`OO` 在图中对应素圈，`ZZ` 提示看镶钻部位，`GG` 提示看霜金表面。

## 二、表壳和表带分开读

- **15510OR.OO.D315CR.02**　`OR` 表示玫瑰金表壳，第三段 `D315CR` 对应这款的蓝色鳄鱼皮带。
- **15720ST.OO.A052CA.01**　`ST` 是钢壳，`A052CA` 对应绿色橡胶带。带身材料看末尾的 `CA`。

再对照两只 Jumbo。`16202ST` 是精钢款，`16202XT` 把钛金属和块状金属玻璃组合在一起。

<VisualCompare :study="{
  title: '两只 Jumbo 的表头与链带',
  note: '注意第一段和第三段的字母怎样一起变化。',
  folder: '',
  fixedPair: true,
  items: [
    ['精钢', '16202ST.OO.1240ST.02', '/images/brands/audemars-piguet/royal-oak/ap-16202st-oo-1240st-02.jpg', '表头和链带都写 ST。', 50, 78, 1.8],
    ['钛与 BMG', '16202XT.OO.1240XT.01', '/images/brands/audemars-piguet/materials/ap-16202xt-titanium-bmg.jpg', '表头和链带都写 XT。', 50, 78, 1.8],
  ],
}" />

## 三、盲猜禁区

**表头材质推不出表带。** `15510OR` 既有金属链带配置，也有皮带配置。查到第三段再配图。

**尾码没有固定盘色。** `15510ST.OO.1320ST.01` 与 `.07` 都有蓝盘。翻到背面看摆陀，前者带五十周年标志，后者用常规摆陀。

### 查配置与比编号 {#lab}

输入 `15510`，点第三段看表带，再用「比编号」对照版本尾码。

<Decoder />

<details>
<summary>四段编号与专章资料</summary>

<ClientOnly>
  <AudemarsPiguetReferenceExplorer />
</ClientOnly>

</details>

[查看原厂资料](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.01)

## 看图读型号 {#drill}

<Practice />

### 两张图里选一张

<ApBasics chapter="reference-guide" />

[下一篇 · 品牌材质](./materials)
