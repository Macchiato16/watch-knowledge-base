<script setup>
import { withBase } from 'vitepress'
import Material from '../../.vitepress/theme/components/course/Material.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import MetalPair from '../../.vitepress/theme/components/animations/patek/MetalPair.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { marks } from '../../.vitepress/theme/components/animations/patek/plates'
import DiamondGuide from '../../.vitepress/theme/components/animations/patek/DiamondGuide.vue'
</script>

# 百达翡丽品牌材质

精钢、白金和铂金在照片里都可能呈银白色。拿到正面照，最值得补看的是完整型号和壳背印记。

## 一、表壳材质与型号字母 {#pp-metal}

<figure class="metal-key">
  <table aria-label="百达翡丽表壳材质字母对照表">
    <thead><tr><th scope="col">字母</th><th scope="col">表壳材质</th><th scope="col">代表型号</th></tr></thead>
    <tbody>
      <tr><th scope="row">A</th><td><a :href="withBase('/general/materials/steel')">精钢</a></td><td>5711/1A、5212A</td></tr>
      <tr><th scope="row">J</th><td><a :href="withBase('/general/materials/yellow-gold')">18K 黄金</a></td><td>5711J、5227J</td></tr>
      <tr><th scope="row">R</th><td><a :href="withBase('/general/materials/rose-gold')">18K 玫瑰金</a></td><td>5711/1R</td></tr>
      <tr><th scope="row">G</th><td><a :href="withBase('/general/materials/white-gold')">18K 白金</a></td><td>5811/1G</td></tr>
      <tr><th scope="row">P</th><td><a :href="withBase('/general/materials/platinum')">950 铂金</a></td><td>5711/1P、5822P</td></tr>
      <tr><th scope="row">AR</th><td>精钢与玫瑰金间金</td><td>5980/1AR、5821/1AR</td></tr>
      <tr><th scope="row">T</th><td>钛金属</td><td>5524T</td></tr>
    </tbody>
  </table>
</figure>

### 成色印记刻在哪里？ {#pp-marks}

**Au750** 表示含金量为 75%，也写作 `18K`。**Pt950** 表示含铂量为 95%。印记对应它所在的部件，表扣和表壳要分开看。

在 `5740/1G` 壳背左上方找 `Au750`。切到 `5822P`，看看右下方倒过来的 `Pt950`。

<span id="lab"></span>

<PlateGuide :plates="marks" title="贵金属印记微距" />

## 二、从表圈看到链带

<span id="pp-gold"></span>

### 黄金、玫瑰金和白金

三种 18K 金的含金量相同，其他金属的配比会影响颜色。看这三只 5711 的表圈，`J` 偏暖黄，`R` 带红调，`G` 呈银白色。

<div class="gold-grid gold-trio">
<figure class="yellow-gold">
  <div>
  <img :src="withBase('/images/brands/patek-philippe/nautilus-core/patek-5711j-001-strap.jpg')" alt="5711J-001 黄金表壳，银白盘配棕色皮带" loading="lazy" />
  </div>
  <figcaption>黄金<span>5711J-001</span></figcaption>
</figure>
<figure>
  <img :src="withBase('/images/brands/patek-philippe/nautilus-core/patek-5711r-001-strap.jpg')" alt="5711R-001 玫瑰金表壳，棕色表盘与皮带" loading="lazy" />
  <figcaption>玫瑰金<span>5711R-001</span></figcaption>
</figure>
<figure>
  <img :src="withBase('/images/brands/patek-philippe/nautilus-core/patek-5711g-001-strap.jpg')" alt="5711G-001 白金表壳，炭灰盘配黑色皮带" loading="lazy" />
  <figcaption>白金<span>5711G-001</span></figcaption>
</figure>
</div>

<span id="pp-two-tone"></span>

### 间金款的玫瑰金用在哪里？

下面两款的表圈和中间一排链节是玫瑰金，壳身和外侧链节是精钢。

<div class="gold-grid">
<figure>
  <img :src="withBase('/images/brands/patek-philippe/materials/patek-nautilus-5980-1ar-two-tone.jpg')" alt="5980/1AR-001 精钢与玫瑰金间金计时款" loading="lazy" />
  <figcaption>5980/1AR · 鹦鹉螺</figcaption>
</figure>
<figure>
  <img :src="withBase('/images/brands/patek-philippe/materials/patek-cubitus-5821-1ar-two-tone.jpg')" alt="5821/1AR-001 精钢与玫瑰金间金方壳款" loading="lazy" />
  <figcaption>5821/1AR · Cubitus</figcaption>
</figure>
</div>

### 5711 的五种材质 {#pp-pair}

选精钢和铂金，对照蓝盘上的时标。换成黄金和玫瑰金，比较表圈的色调。

<MetalPair />

## 三、铂金表壳上的暗钻 {#pp-diamond}

[百达翡丽的铂金表壳](https://www.patek.com/en/manufacture/quality-and-fine-workmanship/cases)常在 6 点方向镶一颗小钻。把 `5711/1P` 略微倾斜，沿着第一节链带往上看，圆钻就藏在表壳下缘。

<details>
<summary>放大看 5711/1P 的暗钻原图</summary>

![百达翡丽 5711/1P 铂金腕表 6 点位真钻暗记微距特写](/images/brands/patek-philippe/materials/patek-platinum-6-oclock-diamond.jpg)

</details>

[Cubitus 5822P](https://www.patek.com/en/collection/cubitus/5822p-001) 在同一位置用长方钻。换成[大自鸣腕表 6301P](https://www.patek.com/en/collection/grand-complications/6301p-001)，要到 12 点方向的两只表耳之间找。

<DiamondGuide />

## 四、看图练习 {#pp-lesson-quiz}

<span id="drill"></span>

点图可以放大。选出答案后，对照黄圈看一看判断依据。

<CourseQuiz mode="materials" />

### 银白色表壳怎么核对？ {#pp-silver}

在[周历款的原厂资料](https://www.patek.com/en/collection/complications/5212a-001)里找到表壳材质，再看下方「银白色外观」一组，比较三只鹦鹉螺的表圈。切到「摆陀」，看看壳色和摆陀颜色是否一致。

<!-- study-compare -->

### 磨损会怎样影响反光？ {#pp-wear}

对照同一只玫瑰金鹦鹉螺修整前后的表圈，看看划痕和亮边有哪些变化。

<Material start-with-wear />

[贵金属印记与表扣原装性核验](/brands/patek-philippe/trade-originality#pp-hallmarks) · [下一篇 · 品牌工艺与设计特征](./craftsmanship)

<style scoped>
.gold-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 1.3em auto;
  max-width: 34em;
}
.gold-trio {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(6px, 2vw, 12px);
  max-width: 48em;
}
.gold-trio figcaption span {
  display: block;
  font-variant-numeric: tabular-nums;
}
.gold-grid figure {
  margin: 0;
}
.gold-grid img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: contain;
  margin: 0;
  border-radius: 10px;
}
.yellow-gold div {
  overflow: hidden;
  border-radius: 10px;
}
.yellow-gold img {
  transform: translateY(15%) scale(1.72);
}
.gold-grid figcaption {
  margin-top: .45em;
  text-align: center;
  color: var(--vp-c-text-2);
  font-size: max(14px, var(--reading-font-size) - 1px);
}

.metal-key {
  margin: 1.2em 0;
}
.metal-key table {
  display: table;
  table-layout: fixed;
  width: 100%;
  font-size: var(--reading-font-size);
}
.metal-key table tr > :is(th, td) {
  min-width: 0;
  padding: .48em .6em;
  white-space: normal;
  vertical-align: middle;
  line-height: 1.5;
}
.metal-key table tr > th:first-child {
  width: 3.5em;
  text-align: center;
}
.metal-key tbody th {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
}
@media (max-width: 480px) {
  .metal-key table tr > :is(th, td) {
    padding: .42em .3em;
  }
  .metal-key table tr > th:first-child {
    width: 2.8em;
  }
}
</style>
