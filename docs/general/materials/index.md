<script setup>
import MaterialComparisonChart from '../../.vitepress/theme/components/animations/MaterialComparisonChart.vue'
import Photo from '../../.vitepress/theme/components/animations/patek/Photo.vue'
import { marks } from '../../.vitepress/theme/components/animations/patek/plates'
</script>

# 材质总览与横向对比

一只表可以同时用几种材料。以劳力士潜航者 `126610LN`（黑水鬼）为例，黑色字圈用陶瓷，中壳和链带用精钢。辨认材质时，先看清是哪个部件。

## 一、六种常见材质

**[精钢](./steel)与[陶瓷](./ceramic)**　`316L` 和 `904L` 是常见的不锈钢牌号。精钢表面容易留下细纹，磕碰时可能凹陷。陶瓷硬度高、耐刮，边角受撞击却可能崩裂。

**[黄金](./yellow-gold)、[玫瑰金](./rose-gold)和[白金](./white-gold)**　这三种 18K 金都含金 75%。其余金属的配比影响颜色，例如玫瑰金通常含铜较多，色调偏红。

**[铂金](./platinum)**　外观与白金相近，成分却不同。白金是金合金，`Pt950` 铂金含铂 95%。部分白金表壳镀了铑，镀层磨薄后可能露出偏暖的底色。

## 二、实物对比与练习

同体积的样块，从轻到重通常是陶瓷、精钢、18K 金、铂金。整表的重量还受尺寸、机芯和表带影响。

选白金和铂金对照实拍，再到「实验」称重量。换成精钢和陶瓷，点「看损伤」比较撞击后的变化。

<ClientOnly>
  <MaterialComparisonChart />
</ClientOnly>

## 三、银白色表壳怎么核对？ {#hallmarks}

精钢、白金和铂金在照片里都可能呈银白色。看这只百达翡丽 `5740/1G`，壳背左上方的 `Au750` 表示 18K 金，型号里的 `G` 则指明是白金。

<div class="hallmark-guide">
  <figure>
    <Photo src="/images/general/materials/patek-nautilus-5740-white-gold.jpg" label="5740/1G 正面的银白色表壳" />
    <figcaption>正面 · 看表圈与表壳</figcaption>
  </figure>
  <figure>
    <Photo :src="marks[0].src" :focus="marks[0].crop" :highlights="[marks[0].spots[0][1]]" label="5740/1G 壳背左上方的 Au750 印记" />
    <figcaption>背面 · 黄圈内是 Au750</figcaption>
  </figure>
</div>

### 放大看两组成色印记

<div class="hallmark-guide">
  <figure>
    <Photo src="/images/general/materials/hallmark-750.jpg" :focus="[50, 39, 1.8]" label="18K 金印记特写，上下两行分别为 18K 和 750" />
    <figcaption>18K 与 750 · 含金 75%</figcaption>
  </figure>
  <figure>
    <Photo src="/images/general/materials/hallmark-pt950.jpg" :focus="[26, 34, 2.1]" label="铂金表背的 Pt950 印记特写" />
    <figcaption>Pt950 · 含铂 95%</figcaption>
  </figure>
</div>

印记要和部件一起看。只拍到表扣上的 `750`，还得补拍壳背或表耳内侧。照片里看不到印记时，先查完整型号和原厂配置。

**各品牌材质专章**　[百达翡丽](/brands/patek-philippe/materials) · [理查米尔](/brands/richard-mille/materials) · [劳力士](/brands/rolex/materials) · [爱彼](/brands/audemars-piguet/materials)

<style scoped>
.hallmark-guide {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(8px, 2vw, 18px);
  max-width: 40em;
  margin: 1.2em auto;
}
.hallmark-guide figure {
  margin: 0;
}
.hallmark-guide .pp-photo {
  background: white;
  border: 1px solid var(--vp-c-divider);
}
.hallmark-guide figcaption {
  margin-top: .45em;
  font-size: max(14px, calc(var(--reading-font-size) - 1px));
  line-height: 1.55;
  text-align: center;
  color: var(--vp-c-text-2);
}
</style>
