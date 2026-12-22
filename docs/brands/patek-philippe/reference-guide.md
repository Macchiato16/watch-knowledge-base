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

上一课，我们学会了从外形辨认鹦鹉螺、手雷和 Cubitus。同样是鹦鹉螺，怎样分清具体款式？即使款式相同，表壳材质、表带或盘色也可能不同。这些差别，都可以从完整型号查起。

## 一、百达翡丽型号的基本读法 {#pp-code}

目录里的 `Ref.` 是 Reference（型号）的缩写。读完整型号时，先找出斜杠 `/` 和短横线 `-`，再从左往右逐段看。

<ReferenceDiagram />

### 结构码怎么看表带和镶嵌？ {#pp-construction}

从斜杠 `/` 到第一个字母之前的这段编号，叫作**结构码**。如果没有斜杠，基础型号后面就直接接材质字母。

图里的 `/1` 对应金属链带。在一些镶嵌款上，这一段还能看出表圈镶了哪种形状的宝石。下面两组常见写法，横着看表带类型，竖着看宝石形状。

<table class="setting-codes" aria-label="常见镶嵌款的结构码对照">
  <thead><tr><th scope="col">表圈</th><th scope="col">皮带或胶带</th><th scope="col">金属链带</th></tr></thead>
  <tbody>
    <tr><th scope="row">圆钻</th><td>/200</td><td>/<b>1</b>200</td></tr>
    <tr><th scope="row">长方形宝石</th><td>/300</td><td>/<b>1</b>300</td></tr>
  </tbody>
</table>

第一行都是圆钻圈。配皮带或胶带的常见写法是 `/200`，配金属链带的则是 `/1200`。两边都有 `200`，右边多出的 `1` 对应金属链带。

第二行换成长方形切割的宝石。对照 `/300` 和 `/1300`，右边多出的 `1` 仍然对应金属链带。

这里的 `200` 和 `300` 用来区分镶嵌配置。要知道镶了多少颗宝石、分别镶在哪里，还得按完整型号查原厂的镶嵌明细。

<details>
<summary>材质字母速查 · 法文原名与代表款</summary>

遇到两个材质字母时，要放在一起读。例如 `AR` 表示精钢与玫瑰金间金。

| 字母 | 法文 | 拿哪一款记 |
| --- | --- | --- |
| `A` | Acier | 5711/1A 精钢 |
| `J` | Or jaune | 5227J 黄金 |
| `R` | Or rose | 5711/1R 玫瑰金 |
| `G` | Or gris | 5811/1G 白金 |
| `P` | Platine | 5822P 铂金 |
| `T` | Titane | 5524T 钛金属 |
| `AR` | Acier + or rose | 5821/1AR 精钢与玫瑰金间金 |

</details>

完整型号说明的是一款表的出厂配置。同一型号的两只表，怎样分清手里的原产地证书（俗称“出生纸”）属于哪一只？要把证书上的[表壳号和机芯号](./warranty-evolution#pp-fields)与实表逐一核对。

### 读完型号，还要核对什么？ {#pp-checks}

<div class="reference-checks">
<section>
<strong><span>01</span> 首位能看出复杂程度吗？</strong>

同样以 `5` 开头，`5711` 是大三针日历款，[5303R](https://www.patek.com/en/collection/grand-complications/5303r-001) 却有三问和陀飞轮。以 `6` 开头的 [6119G](https://www.patek.com/en/collection/calatrava/6119g-001) 是手动小三针。判断功能，要查对应表款的技术规格。

</section>
<section>
<strong><span>02</span> 尾码是固定的色号吗？</strong>

以 Cubitus 为例，两款表的尾码都是 `-001`。精钢款 `5821/1A-001` 配橄榄绿盘，间金款 `5821/1AR-001` 配蓝盘。核对盘色时，按完整型号查图册。

</section>
<section>
<strong><span>03</span> 双签有专属尾码吗？</strong>

单看尾码认不出蒂芙尼双签。这只蓝黑盘 [5711/1A-010](https://www.phillips.com/detail/patek-philippe/NY080226/111) 在 6 点位上方就有 `TIFFANY & CO.` 署名。除了看盘面，还要查原始销售票据和换盘记录。

[5711/1A-018](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_TiffanyCo_1851-2021_170years.pdf) 特指两家合作 170 周年推出的蒂芙尼蓝盘纪念款。

</section>
<section>
<strong><span>04</span> 年份和机芯要从哪里查？</strong>

两只表的型号都写着 `5711/1A-010`，一只装的是 [324 S C](https://www.phillips.com/detail/patek-philippe/176415)，另一只装的是 [26-330 S C](https://www.phillips.com/detail/patek-philippe/NY080226/111)。翻到表背，看夹板刻字确认机芯型号。

型号里的字母用来认材质。要查生产年份，看[档案摘录](./warranty-evolution#pp-papers)里的生产日期。出生纸上记的是售出日期。

</section>
</div>

## 二、跟着实物读型号

### 例一　把 5711/1A-010 从头读一遍

斜杠前的四位 `5711` 对应鹦鹉螺大三针日历款。读到 `/1`，往表壳 6 点方向看，那里接着金属链带。`A` 表示精钢表壳。最后一段 `-010` 在这一款里对应蓝黑渐变盘。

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

保留前面的 `5711/1A`，只换最后三位。下面这三只都是精钢壳配精钢链带，差别就在盘面颜色。

| 完整型号 | 盘面 |
| --- | --- |
| `5711/1A-010` | 蓝黑渐变盘 |
| `5711/1A-011` | 银白盘 |
| `5711/1A-014` | 橄榄绿盘 |

### 例二　两只灰盘 5726，差了一个 /1 {#pp-structure}

这两只都是年历鹦鹉螺，12 点下方并排开着星期窗和月份窗。它们的基础型号都是 `5726`，结尾也同为 `A-001`。

<ReferencePair part="strap" />

左边的 [5726A-001](https://www.patek.com/en/collection/nautilus/5726a-001) 没有斜杠，读完 `5726` 就接着读 `A`，表示精钢表壳。这款配渐变灰盘和黑色鳄鱼皮带，带头两侧能看到缝线。

右边的 [5726/1A-001](./nautilus/5726) 在 `5726` 和 `A` 之间多了 `/1`。从 6 点日期窗往下看，接在表壳上的是一节节精钢链带。这两只表的壳料和盘色相同，分辨皮带款和钢链款，就看 `A` 前面有没有 `/1`。

### 例三　Cubitus 的 A 和 AR {#pp-letters}

这两只 Cubitus 方形大三针日历款，基础型号都是 `5821`，`/1` 也都对应金属链带。两行编号只差一个字母，找找它在什么位置。

<ReferencePair part="metal" />

左图是 [5821/1A-001](https://www.patek.com/en/collection/cubitus/5821-1a-001)，`A` 表示精钢，这款配橄榄绿盘。右边的 [5821/1AR-001](https://www.patek.com/en/collection/cubitus/5821-1ar-001) 多了一个 `R`。`AR` 连起来读，表示精钢与玫瑰金间金。沿着右图的蓝色盘面往外看，表圈和链带中节都能看到玫瑰金。

### 例四　从素圈到钻圈，编号哪里变了？ {#pp-gem}

**先看圆钻。** 两只蓝盘 7118 都是精钢壳配精钢链带，尾码也都是 `-001`。对照两行编号，差别只在斜杠和 `A` 之间。

<ReferencePair part="steel" />

左边的 [7118/1A-001](https://www.patek.com/en/collection/nautilus/7118-1a-001) 是素圈，右边的 [7118/1200A-001](https://www.patek.com/en/collection/nautilus/7118-1200a-001) 在表圈上镶了 56 颗圆钻。两只都配链带，所以 `1` 保留了下来。钻圈款在 `1` 后面多了 `200`，整段写作 `/1200`。

手雷 [5268/200R-010](https://www.patek.com/en/collection/aquanaut/5268-200r-010) 同样是圆钻圈，配的却是灰褐色复合胶带。结构码写作 `/200`，后面的 `R` 表示玫瑰金。这款镶了 48 颗圆钻。两只表的结构码都带有 `200`，镶钻数量却不同。换成[白盘白带款](./aquanaut/5268)，结构码相同，尾码变成了 `-001`。

**再看长方钻。** 留意两只绿盘 5711 在 12 点上方的表圈。左边的 `5711/1A-014` 是素圈，右边的 `5711/1300A-001` 则沿表圈镶了 [32 颗长方钻](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_New_Nautilus_Models.pdf#page=3)。两只表都配钢链，结构码从 `/1` 变成了 `/1300`，尾码也跟着换了。

<ReferencePair part="bezel" />

配皮带的 [5374/300P-001](https://www.patek.com/en/collection/grand-complications/5374-300p-001) 则写作 `/300`。这只表除了表圈，表耳、表壳侧面和表扣也镶了长方钻。

**如果表盘和链带也铺满了钻呢？** 下面两只玫瑰金 7118 都有钻圈。先看表盘上的波浪纹，再看 6 点下方的链节，哪一只的钻石一直铺到了链带上？

<ReferencePair part="pave" />

[7118/1200R-010](https://www.patek.com/en/collection/nautilus/7118-1200r-010) 的圆钻沿表圈排成一圈。[7118/1450R-001](https://www.patek.com/en/collection/nautilus/7118-1450r-001) 的表壳、盘面和链带上都镶了钻，连盘面上的波浪纹也是用钻石排出来的。这款的结构码整段记作 `/1450`。

<details>
<summary>几种彩宝镶嵌款，先找宝石镶在哪里</summary>

同样是白金链带的 7118，留意表圈、链带中节和时标。这三处的宝石能帮我们区分 [`/1451` 蓝宝石](https://www.patek.com/en/collection/nautilus/7118-1451g-001)、[`/1452` 红宝石](https://www.patek.com/en/collection/nautilus/7118-1452g-001) 和 [`/1453` 祖母绿](https://www.patek.com/en/collection/nautilus/7118-1453g-001)。

手雷 [5268/461G-001](https://www.patek.com/en/collection/aquanaut/5268-461g-001) 也用到了蓝宝石。表圈上的蓝宝石由浅到深排列，盘面同时镶了蓝宝石和钻石，表壳接的是深蓝色复合胶带。

</details>

### 例五　随表配两条表带的 5980 {#pp-straps-5980}

照着例一的读法，把 [5980/60G-001](https://www.patek.com/en/collection/nautilus/5980-60g-001) 也拆成四段。读到斜杠后，`6` 和 `0` 要连在一起读作 `/60`，后面的 `G` 才是材质字母。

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

随表附有一条丹宁纹小牛皮带和一条织物纹复合带。两条带子都是蓝灰色，也都有白色缝线，清点时要翻到带背看材质。

<details>
<summary>展开速查 · 五个完整型号逐段对齐</summary>

| 完整型号 | 基础型号 | 结构码 | 材质 | 配置尾码 |
| --- | --- | --- | --- | --- |
| `5711/1A-010` | 5711 | /1 金属链带 | A 精钢 | -010 |
| `5711/1300A-001` | 5711 | /1300 金属链带、长方钻圈 | A 精钢 | -001 |
| `5268/200R-010` | 5268 | /200 圆钻圈 | R 玫瑰金 | -010 |
| `5726A-001` | 5726 | 无斜杠 | A 精钢 | -001 |
| `5980/1AR-001` | 5980 | /1 金属链带 | AR 钢与玫瑰金 | -001 |

</details>

## 三、再看四组反例

### 1. 没有斜杠，就配皮带吗？

前面见过的 `5726A-001` 没有斜杠，图中配的是鳄鱼皮带。手雷 [5167A-001](https://www.patek.com/en/collection/aquanaut/5167a-001) 同样没有斜杠，结尾也是 `A-001`，配的却是黑色复合胶带。

<ReferencePair part="bands" />

没有斜杠，读型号时就跳过结构码。至于原配表带的材质和数量，还要查出厂配置。比如左边的 `5726A-001`，除了鳄鱼皮带，还随附了一条黑色复合表带。

### 2. 同样是 -014，盘色也相同吗？ {#pp-suffix}

见过 `5711/1A-014` 的橄榄绿盘，很容易把 `-014` 记成绿色。换成钢链年历 [5726/1A-014](https://www.patek.com/en/collection/nautilus/5726-1a-014)，尾码相同，盘面却是蓝黑渐变色。

<ReferencePair part="dial" />

切到「同款换尾码」，左右两只都是钢链 `5726`。这次看尾码就能分清盘色，`-001` 是灰盘，`-014` 是蓝黑渐变盘。

### 3. 没有 /200，还可能有原厂钻圈吗？

手雷 `5268/200R-010` 用 `/200` 表示圆钻圈。下面两只的写法却不同。[5067A-001](./aquanaut/5067) 连斜杠都没有，[7010/1R-013](https://www.patek.com/en/collection/nautilus/7010-1r-013) 的结构码只写了 `/1`，两款出厂时都配圆钻圈。

<ReferencePair part="round" />

核对钻圈时，要先查完整型号对应的原厂配置。不能单凭编号里少了 `/200`，就判断眼前的钻圈是后镶的。

### 4. 看到 /1300，就能确定镶的是钻石吗？

绿盘 `5711/1300A-001` 的表圈镶的是长方钻。同样写着 `/1300` 的 [7118/1300R-001](https://www.patek.com/en/collection/nautilus/7118-1300r-001)，表圈用的却是长方形切割的渐变色锰铝榴石。

<ReferencePair part="stones" />

两只表上的宝石形状相近，种类却不同。核对时，先找到完整型号对应的配置图，再对照出生纸上的宝石记录和实物镶口。

## 四、练习　从实物找到完整型号 {#pp-lesson-quiz}

### 1. 看表带和表圈，选出对应的编号

<TryIt question="两只灰盘 5726，一只配皮带，一只配钢链。只抄下 A-001，能分清哪只是钢链款吗？" :choices="['能，A 就是钢链', '还要看 A 前面的 /1']" :correct="1" why="两只表的表壳都是精钢，编号里都有 A。钢链款在 A 前面多了 /1。" hint="皮带款的编号里也有 A。留意两行编号中间多出来的字符。" />

<TryIt question="一只蓝盘 7118 配精钢链带，原厂表圈镶了 56 颗圆钻。在 7118 和 A-001 之间该填哪一段？" :choices="['/1', '/200', '/1200', '/1300']" :correct="2" why="完整型号是 7118/1200A-001。这里的 1 对应金属链带，200 对应圆钻圈。" hint="在结构码表里找到圆钻这一行，看看金属链带那一列。" />

<TryIt question="清单上写着 7010/1R-013，照片里的表圈镶了圆钻。需要在 /1 后补上 200 吗？" :choices="['保留原编号', '改成 /1200']" :correct="0" why="这款表出厂时就配圆钻圈，完整型号是 7010/1R-013。" hint="回看前面 7010 和 5067 那一组反例，留意原厂型号里的斜杠写法。" />

### 2. 看图找出编号的差别

先对比两只年历鹦鹉螺。顺着 6 点方向看表带，再看盘色，分辨哪只要加 `/1`、哪只的尾码是 `-014`。之后切到另外两组，找出对应表圈和表壳材质的那一段。

<!-- study-compare -->

<details>
<summary>展开看原图 · 皮带、金属链带和镶钻表圈</summary>

![百达翡丽 Nautilus Ref. 5726A-001 皮带款](/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png)

*5726A-001。黑色鳄鱼皮带配渐变灰盘，沿着带头能找到边缘的缝线。*

![百达翡丽 Nautilus Ref. 5726/1A-014 钢带款](/images/brands/patek-philippe/study/5726_4.png)

*5726/1A-014。从 6 点日期窗往下看，接在表壳上的是精钢头粒。*

![百达翡丽 Ref. 5270/1R-001 全玫瑰金链带款](/images/brands/patek-philippe/reference-guide/patek-5270-1r-001-bracelet.jpg)

*5270/1R-001。`/1` 对应金属链带，`R` 对应玫瑰金。从 6 点的月相盘往下看，找到的是玫瑰金“水滴”链节。*

![百达翡丽 Aquanaut Luce Ref. 5268/200R-001 圆钻款](/images/brands/patek-philippe/reference-guide/patek-5268-200r-001-aquanaut-luce.jpg)

*5268/200R-001。白色表带上方是玫瑰金表圈，圆钻之间露出细小的镶爪。*

![百达翡丽 Nautilus Ref. 5711/1300A-001 方钻款](/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg)

*5711/1300A-001。32 颗长方钻沿表圈排列，转角处的钻石跟着表圈改变方向。*

</details>

### 3. 用完整编号查配置 {#lab}

先查 `5711/1A`，找出蓝黑盘、银白盘和橄榄绿盘各自对应的尾码。再切到「比编号」，对照两只灰盘 `5726`，看看差异落在哪一段。

<Decoder />

### 4. 看图选编号与反向拼写 {#pp-decode}

先看照片选出完整型号，再用「反向拼写」依次拼出基础型号、结构码、材质字母与配置尾码。尾码拿不准时，可以先看提示再拼一次。

<ClientOnly>
  <PatekReferenceExplorer />
</ClientOnly>

### 5. 核对交接资料

客户发来一张灰盘年历鹦鹉螺的照片。表上装着精钢链带，出生纸上写的却是 `5726A-001`。表带和编号哪里对不上？还要补看哪些资料？试着写一条交接记录。

<details>
<summary>展开看核对步骤和交接记录</summary>

`5726A-001` 对应灰盘皮带款，和照片中的钢链对不上。

1. **核对编号。** 逐一核对实表和出生纸上的表壳号、机芯号。如有档案摘录，也一并对照。
2. **核对表带。** 请客户补拍表带与表壳的连接处，询问原配皮带、复合表带和表扣是否还在，有没有换件单据。
3. **分开登记。** 如果暂时只有照片和出生纸，可以写“纸载 `5726A-001`，照片显示钢链，表壳号、机芯号及换带记录待核”。

</details>

<details>
<summary>常见的几种交接说法</summary>

| 客户怎么说 | 接着看什么 | 拿哪款练习 |
| --- | --- | --- |
| “钢带年历” | 比较带头和 `A` 前面的结构码 | 5726A 与 5726/1A |
| “绿盘钢王，带钻” | 看完整编号、宝石栏和镶口，查换圈记录 | [两款绿盘实物对照](./trade-modifications) |
| “蒂芙尼双签” | 对照盘面署名、原购店章和销售资料 | [5711 的盘面版本](./nautilus/5711) |
| “这只表是哪年出的？” | 档案的生产日期和出生纸上的售出日期分开记 | [证书与档案](./warranty-evolution#pp-papers) |
| “拉冠会不会停秒？” | 找夹板上的机芯型号，再看实际表现 | [5711 的三代机芯](./movements#pp-5711) |

</details>

<TryIt question="一只蓝黑盘 5711/1A-010，客户说是蒂芙尼双签。出生纸上的售出年份是 2019 年。要核对双签和生产年份，接着查什么？" :choices="['看盘面署名，把 2019 年记作生产年份', '对照盘面署名和原始销售票据，再查档案中的生产日期']" :correct="1" why="先核对蒂芙尼署名和原购凭证，再从档案摘录中查生产日期。只有售出记录时，生产年份可以先留待核实。" hint="出生纸上的日期记录了哪件事？一只表可能在生产后的第二年才售出。" />

### 6. 独立练习 {#drill}

最后试着独立核对两份清单。第一只手雷配玫瑰金圆钻圈、白盘和白色胶带，清单上写着 `5268/200R-010`。第二份清单写着“精钢链带年历鹦鹉螺，尾码 `-014`，蓝黑渐变盘”。第一份哪里需要核对？第二只的完整型号怎么写？

<details>
<summary>展开看两份资料的核对过程</summary>

第一只的材质和钻圈都能对上，出入在盘色与表带颜色。`5268/200R-010` 对应灰褐盘和灰褐带，白盘白带对应 `5268/200R-001`。要先核对清单上的完整编号，再查实物配置。

第二只是 `5726/1A-014`。年历鹦鹉螺的基础型号是 `5726`，金属链带写作 `/1`，精钢表壳写作 `A`。接上尾码 `-014`，查到的蓝黑渐变盘也和清单相符。

</details>

<CourseQuiz mode="references" />

[下一篇 · 品牌材质](./materials)　翻到表背，看看 `A`、`G`、`P` 对应的材质怎样从印记上辨认。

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
