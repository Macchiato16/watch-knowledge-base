<script setup>
import ReferenceDiagram from '../../.vitepress/theme/components/animations/patek/ReferenceDiagram.vue'
import ReferencePair from '../../.vitepress/theme/components/animations/patek/ReferencePair.vue'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import { withBase } from 'vitepress'
import { dials } from '../../.vitepress/theme/components/animations/patek/dials'
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import PatekReferenceExplorer from '../../.vitepress/theme/components/animations/PatekReferenceExplorer.vue'
</script>

# 百达翡丽型号与编码解读（Reference Guide）

同是鹦鹉螺 `5711`，换了表带、表圈或盘色，完整型号也可能随之改变。

## 一、百达翡丽型号的基本读法 {#pp-code}

目录中的 `Ref.` 是 Reference（型号）的缩写。以 `5711/1A-010` 为例，找到斜杠和短横线，就能把型号分成四段。

<ReferenceDiagram />

### 结构码怎么看表带和镶嵌？ {#pp-construction}

斜杠和后面的一串数字合称**结构码**。`/1` 常见于金属链带款。遇到镶嵌款，可以横着看表带，竖着看宝石形状。

<table class="setting-codes" aria-label="常见镶嵌款的结构码对照">
  <thead><tr><th scope="col">表圈</th><th scope="col">皮带或胶带</th><th scope="col">金属链带</th></tr></thead>
  <tbody>
    <tr><th scope="row">圆钻</th><td>/200</td><td>/<b>1</b>200</td></tr>
    <tr><th scope="row">长方形宝石</th><td>/300</td><td>/<b>1</b>300</td></tr>
  </tbody>
</table>

以圆钻圈为例，在斜杠和 `200` 之间加上表示链带的 `1`，就写成 `/1200`。这里的 `200` 表示镶嵌配置，钻石数量要查原厂明细。

没有斜杠时，基础型号后直接接[材质字母](./materials#pp-metal)。遇到两个字母要合起来读。

### 盲猜禁区 {#pp-checks}

<div class="reference-checks">
<section>
<strong><span>01</span> 首位能看出复杂程度吗？</strong>

同以 `5` 开头，`5711` 是大三针日历款，[5303R](https://www.patek.com/en/collection/grand-complications/5303r-001) 却有三问和陀飞轮。

</section>
<section>
<strong><span>02</span> 尾码是固定的色号吗？</strong>

同为 `-001`，`5821/1A-001` 配橄榄绿盘，`5821/1AR-001` 配蓝盘。查盘色要用完整型号。

</section>
</div>

## 二、跟着实物读型号

### 例一　把 5711/1A-010 从头读一遍

<figure class="reference-example">
  <img :src="withBase(dials['5711'].src)" alt="5711/1A-010 正面，蓝黑色横纹盘与精钢链带" />
  <figcaption>
    <strong>5711/1A-010</strong>
    <dl>
      <div><dt>5711</dt><dd>基础型号<span>鹦鹉螺大三针</span></dd></div>
      <div><dt>/1</dt><dd>结构码<span>金属链带</span></dd></div>
      <div><dt>A</dt><dd>表壳材质<span>精钢</span></dd></div>
      <div><dt>-010</dt><dd>配置尾码<span>蓝黑渐变盘</span></dd></div>
    </dl>
  </figcaption>
</figure>

同是 `5711/1A`，尾码换成 `-011` 对应银白盘，`-014` 对应橄榄绿盘。

### 例二　两只灰盘 5726，差了一个 /1 {#pp-structure}

从 6 点日期窗往下看。[5726A-001](https://www.patek.com/en/collection/nautilus/5726a-001) 接的是黑色鳄鱼皮带，[5726/1A-001](./nautilus/5726) 接的是精钢链节。

<ReferencePair part="strap" />

### 例三　Cubitus 的材质字母 {#pp-letters}

[5821/1A-001](https://www.patek.com/en/collection/cubitus/5821-1a-001) 的 `A` 表示精钢。[5821/1AR-001](https://www.patek.com/en/collection/cubitus/5821-1ar-001) 是精钢与玫瑰金间金，玫瑰金用在表圈和链带中节。

<ReferencePair part="metal" />

再看同系列的 `5822P-001`，单个 `P` 表示铂金。

### 例四　从素圈到钻圈，编号哪里变了？ {#pp-gem}

蓝盘 7118 从[7118/1A-001](https://www.patek.com/en/collection/nautilus/7118-1a-001) 的素圈换成[7118/1200A-001](https://www.patek.com/en/collection/nautilus/7118-1200a-001) 的圆钻圈，`/1` 后多了 `200`。这款镶了 56 颗圆钻，配灰褐盘和同色胶带的玫瑰金手雷 [5268/200R-010](https://www.patek.com/en/collection/aquanaut/5268-200r-010) 则镶了 48 颗。

<ReferencePair part="steel" />

绿盘 5711 换上[32 颗长方钻](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_New_Nautilus_Models.pdf#page=3)，结构码变成 `/1300`，尾码也从 `-014` 变成了 `-001`。

<ReferencePair part="bezel" />

<details>
<summary>满钻款 7118 的 /1450 怎么看？</summary>

[7118/1200R-010](https://www.patek.com/en/collection/nautilus/7118-1200r-010) 的圆钻集中在表圈。[7118/1450R-001](https://www.patek.com/en/collection/nautilus/7118-1450r-001) 的钻石还铺到了表壳、盘面和链带上。

<ReferencePair part="pave" />

</details>

### 例五　5980 随表配两条表带 {#pp-straps-5980}

<figure class="reference-example">
  <img :src="withBase(dials['5980'].src)" alt="5980/60G-001 正面，蓝灰色横纹盘与白色缝线表带" />
  <figcaption>
    <strong>5980/60G-001</strong>
    <dl>
      <div><dt>5980</dt><dd>基础型号<span>鹦鹉螺计时款</span></dd></div>
      <div><dt>/60</dt><dd>结构码<span>随表配两条表带</span></dd></div>
      <div><dt>G</dt><dd>表壳材质<span>白金</span></dd></div>
      <div><dt>-001</dt><dd>配置尾码<span>乳光蓝灰盘</span></dd></div>
    </dl>
  </figcaption>
</figure>

[5980/60G-001](https://www.patek.com/en/collection/nautilus/5980-60g-001) 的两条蓝灰色表带，一条是丹宁纹小牛皮带，一条是织物纹复合带。

## 三、再看四组反例

### 1. 没有斜杠，就配皮带吗？

[5726A-001](https://www.patek.com/en/collection/nautilus/5726a-001) 配鳄鱼皮带，手雷 [5167A-001](https://www.patek.com/en/collection/aquanaut/5167a-001) 配复合胶带，两款都省略了结构码。

<ReferencePair part="bands" />

### 2. 同样是 -014，盘色也相同吗？ {#pp-suffix}

`5711/1A-014` 是橄榄绿盘，[5726/1A-014](https://www.patek.com/en/collection/nautilus/5726-1a-014) 则是蓝黑渐变盘。切到「同款换尾码」，看看灰盘 5726 的尾码。

<ReferencePair part="dial" />

### 3. 没有 /200，还可能有原厂钻圈吗？

[5067A-001](./aquanaut/5067) 没有斜杠，[7010/1R-013](https://www.patek.com/en/collection/nautilus/7010-1r-013) 只写了 `/1`，两款出厂时都配圆钻圈。

<ReferencePair part="round" />

### 4. 看到 /1300，就能确定镶的是钻石吗？

`5711/1300A-001` 镶长方钻，[7118/1300R-001](https://www.patek.com/en/collection/nautilus/7118-1300r-001) 镶渐变色锰铝榴石。宝石切割形状相近，种类不同。

<ReferencePair part="stones" />

## 四、练习　从实物找到完整型号 {#pp-lesson-quiz}

<TryIt question="一只蓝盘 7118 配精钢链带，原厂表圈镶了 56 颗圆钻。在 7118 和 A-001 之间该填哪一段？" :choices="['/1', '/200', '/1200', '/1300']" :correct="2" why="完整型号是 7118/1200A-001。这里的 1 对应金属链带，200 对应圆钻圈。" hint="在结构码表里找到圆钻这一行，看看金属链带那一列。" />

<TryIt question="清单上写着 7010/1R-013，照片里的表圈镶了圆钻。需要在 /1 后补上 200 吗？" :choices="['保留原编号', '改成 /1200']" :correct="0" why="这款表出厂时就配圆钻圈，完整型号是 7010/1R-013。" hint="回看前面 7010 和 5067 那一组反例，留意原厂型号里的斜杠写法。" />

### 看图找出编号的差别

对照两只年历鹦鹉螺，找出表带和盘色分别对应哪段编号。

<!-- study-compare -->

<details>
<summary>展开看原图 · 皮带、金属链带和镶钻表圈</summary>

![百达翡丽 Nautilus Ref. 5726A-001 皮带款](/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png)

![百达翡丽 Nautilus Ref. 5726/1A-014 钢带款](/images/brands/patek-philippe/study/5726_4.png)

![百达翡丽 Ref. 5270/1R-001 全玫瑰金链带款](/images/brands/patek-philippe/reference-guide/patek-5270-1r-001-bracelet.jpg)

![百达翡丽 Aquanaut Luce Ref. 5268/200R-001 圆钻款](/images/brands/patek-philippe/reference-guide/patek-5268-200r-001-aquanaut-luce.jpg)

![百达翡丽 Nautilus Ref. 5711/1300A-001 方钻款](/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg)

</details>

### 按编号查配置 {#lab}

输入 `5711/1A` 查盘色，切到「比编号」对照两只灰盘 `5726`。

<Decoder />

### 看图选编号与反向拼写 {#pp-decode}

<ClientOnly>
  <PatekReferenceExplorer />
</ClientOnly>

### 章节自测 {#drill}

<CourseQuiz mode="references" />

[下一篇 · 品牌材质](./materials)

<style scoped>
.reference-checks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19em), 1fr));
  gap: 1em;
  margin: 1em 0 1.5em;
  font-size: var(--reading-font-size);
}
.reference-checks section {
  min-width: 0;
  padding: 1em 1.1em;
  background: var(--vp-c-bg-elv);
  border-left: 3px solid #97454b;
  border-radius: 0 8px 8px 0;
}
.reference-checks strong {
  display: flex;
  gap: .65em;
  align-items: baseline;
  line-height: 1.5;
  font-size: 1.07em;
}
.reference-checks strong span {
  flex: none;
  font-variant-numeric: tabular-nums;
  font-size: 1.14em;
  color: #946826;
}
.dark .reference-checks strong span {
  color: #deba7e;
}
.reference-checks p {
  margin: .55em 0 0;
  overflow-wrap: anywhere;
}
.reference-checks section p :is(a, code) {
  white-space: nowrap;
}
table.setting-codes {
  display: table;
  table-layout: fixed;
  width: 100%;
  text-align: center;
}
table.setting-codes tr > :is(th, td) {
  min-width: 0;
  white-space: normal;
  text-align: center;
  padding: .5em .35em;
  width: 33.33%;
}
.setting-codes td {
  font: 600 1.12em var(--vp-font-family-mono);
}
.setting-codes b {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border-radius: 3px;
}
.reference-example {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 28px);
  max-width: 31em;
  margin: 1.25em auto;
  font-size: var(--reading-font-size, 16px);
}
.reference-example img {
  width: 38%;
  border-radius: 10px;
  margin: 0;
}
.reference-example figcaption {
  flex: 1;
  min-width: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  margin: 0;
}
.reference-example strong {
  display: block;
  font: 600 1.12em/1.5 var(--vp-font-family-mono);
  white-space: nowrap;
}
.reference-example dl {
  margin: .25em 0 0;
}
.reference-example dl div {
  display: grid;
  grid-template-columns: 5ch 1fr;
  gap: .65em;
  align-items: baseline;
  padding: .27em 0;
}
.reference-example dl div + div {
  border-top: 1px solid var(--vp-c-divider);
}
.reference-example dt {
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.reference-example dd span {
  display: block;
  color: var(--vp-c-text-2);
  font-size: max(14px, .91em);
}
.reference-example dd {
  margin: 0;
  line-height: 1.5;
}
</style>
