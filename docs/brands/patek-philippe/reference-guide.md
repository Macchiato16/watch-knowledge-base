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

上一课我们学会了从外形辨认鹦鹉螺、手雷和 Cubitus。同一系列里有不同的款式，同一款又可能有几种材质、表带和盘色。要把这些差别说清楚，就要会读完整型号。

## 一、百达翡丽型号的基本读法 {#pp-code}

目录里的 `Ref.` 是 Reference（型号）的缩写。读完整型号时，先找到斜杠 `/` 和短横线 `-`，再从左往右看。

<ReferenceDiagram />

### 结构码怎么看表带和镶嵌？ {#pp-construction}

从斜杠 `/` 开始，到第一个字母前为止，这一整段叫结构码。没有斜杠时，基础型号后面直接接材质字母。

先看表带。图里的 `/1` 对应金属链带。再看表圈，如果表圈还镶了宝石，**链带和镶嵌可以写在同一段里**。下面两组常见的写法，横着看表带，竖着看宝石的形状。

<table class="setting-codes" aria-label="常见镶嵌款的结构码对照">
  <thead><tr><th scope="col">表圈</th><th scope="col">皮带或胶带</th><th scope="col">金属链带</th></tr></thead>
  <tbody>
    <tr><th scope="row">圆钻</th><td>/200</td><td>/<b>1</b>200</td></tr>
    <tr><th scope="row">长方形宝石</th><td>/300</td><td>/<b>1</b>300</td></tr>
  </tbody>
</table>

拿第一行来说，`/200` 提示看圆钻圈。右边多了一个 `1`，读作 `/1200`，金属链带和圆钻圈就都交代了。第二行也可以这样记，`/1300` 里的 `1` 对应链带，`300` 提示看长方形切割的宝石。

数字说的是配置。想知道镶了多少颗、镶在哪些部位，还要查完整型号的镶嵌明细。

<details>
<summary>材质字母速查 · 法文原名与代表款</summary>

结构码后面的材质字母有时会成对出现，例如 `AR` 要连起来读，表示精钢与玫瑰金间金。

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

两只配置相同的表可以有相同的完整型号。核对原产地证书（俗称“出生纸”）对应的是哪一只实表，还要对照[表壳号和机芯号](./warranty-evolution#pp-fields)。

## 二、跟着实物读型号

### 例一　把 5711/1A-010 从头读一遍

斜杠前的四位连起来读，`5711` 对应鹦鹉螺大三针日历款。接着读 `/1`，读到数字 `1` 先停一下，看看表壳 6 点下方接出来的金属链带。再往后读，`A` 表示精钢表壳。最后查这一款的 `-010`，对应蓝黑渐变盘。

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

保留前面的 `5711/1A`，只换最后三位。下面三只都是精钢壳、精钢链带，差别在盘色。

| 完整型号 | 盘面 |
| --- | --- |
| `5711/1A-010` | 蓝黑渐变盘 |
| `5711/1A-011` | 银白盘 |
| `5711/1A-014` | 橄榄绿盘 |

### 例二　两只灰盘 5726，差了一个 /1 {#pp-structure}

换成年历鹦鹉螺。看 12 点下方，并排开着星期窗和月份窗。这两只的基础型号都是 `5726`，结尾也都是 `A-001`。

<ReferencePair part="strap" />

左边的 [5726A-001](https://www.patek.com/en/collection/nautilus/5726a-001) 没有斜杠，读完 `5726` 就接着读 `A`，表壳是精钢。查到这款的 `-001`，是渐变灰盘配黑色鳄鱼皮带，沿着带头能看到两侧的缝线。

右边的 [5726/1A-001](./nautilus/5726) 在 `5726` 和 `A` 之间多了 `/1`。从 6 点日期窗往下看，接在表壳上的是一节节精钢链带。两只表的壳料相同，分清表带就看中间这一段。

### 例三　Cubitus 的 A 和 AR {#pp-letters}

再看两只方形大三针日历款。两只的基础型号都是 `5821`，`/1` 都对应金属链带，接下来把短横线前的字母放在一起读。

<ReferencePair part="metal" />

[5821/1A-001](https://www.patek.com/en/collection/cubitus/5821-1a-001) 的 `A` 表示精钢，查到的是橄榄绿盘。[5821/1AR-001](https://www.patek.com/en/collection/cubitus/5821-1ar-001) 的 `AR` 表示精钢与玫瑰金间金，右图的表圈和链带中节都能看到玫瑰金。这款配的是蓝盘。

### 例四　从素圈到钻圈，编号哪里变了？ {#pp-gem}

**先看圆钻。** 两只蓝盘 7118 都是精钢壳、精钢链带，连尾码 `-001` 都一样。把两行编号对齐，差别就在斜杠和 `A` 之间。

<ReferencePair part="steel" />

左边的 [7118/1A-001](https://www.patek.com/en/collection/nautilus/7118-1a-001) 是素圈。右边的 [7118/1200A-001](https://www.patek.com/en/collection/nautilus/7118-1200a-001) 沿表圈镶了一圈圆钻。原来的 `1` 还在，后面多了 `200`。数目要另查，原厂列的是 **56 颗**。

换成手雷 [5268/200R-010](https://www.patek.com/en/collection/aquanaut/5268-200r-010)，同样是圆钻圈，这次配的是灰褐色复合胶带。读到 `/200` 就停，后面的 `R` 是玫瑰金。这款镶了 48 颗圆钻。[白盘白带款](./aquanaut/5268) 的结构码相同，尾码换成 `-001`。

**再看长方钻。** 把目光移到下面两只绿盘 5711 的 12 点上方。左边的 `5711/1A-014` 是素圈，右边的 `5711/1300A-001` 沿表圈镶了 [32 颗长方钻](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_New_Nautilus_Models.pdf#page=3)。两只都是钢链，结构码从 `/1` 变成了 `/1300`，尾码也跟着换了。

<ReferencePair part="bezel" />

配皮带的 [5374/300P-001](https://www.patek.com/en/collection/grand-complications/5374-300p-001) 则写作 `/300`。这只表除了表圈，表耳、表壳侧面和表扣也镶了长方钻。

**如果表盘和链带也铺满了钻呢？** 下面两只玫瑰金 7118 都有钻圈。顺着表圈往里看盘面，再往下看链节，就能看出镶嵌范围的差别。

<ReferencePair part="pave" />

[7118/1200R-010](https://www.patek.com/en/collection/nautilus/7118-1200r-010) 的圆钻围着表圈排成一圈。[7118/1450R-001](https://www.patek.com/en/collection/nautilus/7118-1450r-001) 的钻石铺到了表壳、盘面和链带，盘面上的钻石还排出了波浪纹。这款的结构码要整段记作 `/1450`。

<details>
<summary>再看几种彩宝镶嵌，先找宝石镶在哪里</summary>

同是白金链带的 7118，先看表圈，再看链带中节和时标。这三处的彩色宝石能帮我们区分 [`/1451` 蓝宝石](https://www.patek.com/en/collection/nautilus/7118-1451g-001)、[`/1452` 红宝石](https://www.patek.com/en/collection/nautilus/7118-1452g-001) 和 [`/1453` 祖母绿](https://www.patek.com/en/collection/nautilus/7118-1453g-001)。

手雷 [5268/461G-001](https://www.patek.com/en/collection/aquanaut/5268-461g-001) 也用到了蓝宝石。它的表圈是一圈渐变蓝宝石，盘面同时镶了蓝宝石和钻石，表壳接的是深蓝色复合胶带。

</details>

### 例五　随表配两条表带的 5980 {#pp-straps-5980}

再按第一只鹦鹉螺的读法，把 [5980/60G-001](https://www.patek.com/en/collection/nautilus/5980-60g-001) 拆成四段。读到斜杠时，`6` 和 `0` 要放在一起，后面的 `G` 才是材质字母。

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

这款表配一条丹宁纹小牛皮带和一条织物纹复合带。两条都是蓝灰色，也都有白色缝线，清点时要翻到带背看材质。

<span id="pp-6119"></span>

<details>
<summary>再看几组容易混淆的基础型号</summary>

| 拿哪两款比 | 第一眼看什么 |
| --- | --- |
| `5711` 与 `5811` | 轮廓相近，再看日期窗、材质字母和表扣 |
| `5980` 与 `5990` | 看日期在 3 点还是 12 点，再数左侧按键 |
| `6119` 与 `6102` | 同以 6 开头，前者是手动小三针，后者是星空表 |
| `7010` 与 `7128` | 先分清圆润八角和圆角方壳，再看尺寸与机芯 |

![百达翡丽 Calatrava Ref. 6119G-001 实拍](/images/brands/patek-philippe/reference-guide/patek-6119g-001-calatrava.jpg)

*6119G-001。6 点位是小秒盘，表圈有两排巴黎钉纹，机芯是手动上链的 30-255 PS。*

</details>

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

刚才的 `5726A-001` 没有斜杠，图中配的是鳄鱼皮带。手雷 [5167A-001](https://www.patek.com/en/collection/aquanaut/5167a-001) 同样没有斜杠，也以 `A-001` 结尾，配的却是黑色复合胶带。

<ReferencePair part="bands" />

没有斜杠，读型号时跳过结构码就好。具体配什么表带，还要查这款的出厂配置。比如左边的 `5726A-001` 除了鳄鱼皮带，还随附一条黑色复合表带。

### 2. 同样是 -014，盘色也相同吗？ {#pp-suffix}

见过 `5711/1A-014` 的橄榄绿盘，很容易把 `-014` 记成绿色。换成钢链年历 [5726/1A-014](https://www.patek.com/en/collection/nautilus/5726-1a-014)，盘面却是蓝黑渐变色。

<ReferencePair part="dial" />

切到「同款换尾码」，两只都是钢链 `5726`，这时 `-001` 和 `-014` 才能用来区分灰盘和蓝黑渐变盘。记盘色时，把尾码和前面的型号一起记。

### 3. 没有 /200，还可能有原厂钻圈吗？

手雷 `5268/200R-010` 用 `/200` 表示圆钻圈。再看下面两只，[5067A-001](./aquanaut/5067) 没有斜杠，[7010/1R-013](https://www.patek.com/en/collection/nautilus/7010-1r-013) 的结构码只写了 `/1`，两款出厂时都配圆钻圈。

<ReferencePair part="round" />

核对钻圈时，先查完整型号对应的原厂配置。只凭编号里少了 `/200`，还不能判断眼前的钻圈是后镶的。

### 4. 看到 /1300，就能确定镶的是钻石吗？

绿盘 `5711/1300A-001` 镶的是长方钻。同样写着 `/1300` 的 [7118/1300R-001](https://www.patek.com/en/collection/nautilus/7118-1300r-001)，表圈用的是长方形切割的渐变色锰铝榴石。

<ReferencePair part="stones" />

两只表上的宝石形状相近，种类却不同。核对时，先找到完整型号对应的配置图，再看出生纸上的宝石记录和实物镶口。

## 四、练习　从实物找到完整型号 {#pp-lesson-quiz}

### 1. 看表带和表圈，选出对应的编号

<TryIt question="两只灰盘 5726，一只配皮带，一只配钢链。只抄 A-001，能分清哪只是钢链款吗？" :choices="['能，A 就是钢链', '还要看 A 前面的 /1']" :correct="1" why="两只表的表壳都是精钢。把 /1 读出来，才分得清这两套配置。" hint="皮带款的编号里也有 A。留意两行编号中间多出来的字符。" />

<TryIt question="蓝盘 7118，精钢链带，原厂表圈镶了 56 颗圆钻。7118 和 A-001 中间填哪一段？" :choices="['/1', '/200', '/1200', '/1300']" :correct="2" why="金属链带和圆钻圈合在一起，完整型号是 7118/1200A-001。" hint="先找金属链带对应的 1，再看圆钻圈对应的 200。" />

<TryIt question="清单上写着 7010/1R-013，照片里的表圈镶了圆钻。需要在 /1 后补上 200 吗？" :choices="['保留原编号', '改成 /1200']" :correct="0" why="这款的原厂配置就有圆钻圈，完整型号写作 7010/1R-013。" hint="回看 7010 和 5067 的表圈，找一找原厂型号里的斜杠。" />

### 2. 看图找出编号的差别

先看两只年历鹦鹉螺。沿着 6 点方向找到表带，再看盘色。哪只要加 `/1`？哪只的尾码是 `-014`？再换到另外两组，找出对应表圈和表壳材质的那一段。

<!-- study-compare -->

<details>
<summary>展开看原图 · 皮带、金属链带和镶钻表圈</summary>

![百达翡丽 Nautilus Ref. 5726A-001 皮带款](/images/brands/patek-philippe/reference-guide/patek-5726a-001-leather.png)

*5726A-001。黑色鳄鱼皮带配渐变灰盘，沿着带头能找到边缘的缝线。*

![百达翡丽 Nautilus Ref. 5726/1A-014 钢带款](/images/brands/patek-philippe/study/5726_4.png)

*5726/1A-014。把视线从 6 点日期窗往下移，看到的是精钢头粒。*

![百达翡丽 Ref. 5270/1R-001 全玫瑰金链带款](/images/brands/patek-philippe/reference-guide/patek-5270-1r-001-bracelet.jpg)

*5270/1R-001。`/1` 是金属链带，`R` 是玫瑰金。从 6 点的月相盘往下看，找到玫瑰金“水滴”链节。*

![百达翡丽 Aquanaut Luce Ref. 5268/200R-001 圆钻款](/images/brands/patek-philippe/reference-guide/patek-5268-200r-001-aquanaut-luce.jpg)

*5268/200R-001。看白色表带上面的玫瑰金表圈，圆钻之间露出细小的镶爪。*

![百达翡丽 Nautilus Ref. 5711/1300A-001 方钻款](/images/brands/patek-philippe/reference-guide/patek-5711-1300a-001-baguette.jpg)

*5711/1300A-001。32 颗长方钻沿表圈排列，转角处的钻石跟着表圈改变方向。*

</details>

### 3. 用完整编号查配置 {#lab}

先查 `5711/1A`，找出蓝黑盘、银白盘和橄榄绿盘分别对应的尾码。再切到「比编号」，核对两只灰盘 `5726`，看看差异落在哪一段。

<Decoder />

### 4. 看图选编号与反向拼写 {#pp-decode}

先看照片选完整型号，再用「反向拼写」依次拼出基础型号、结构码、材质字母与配置尾码。尾码拿不准时，可以查提示后再拼一次。

<ClientOnly>
  <PatekReferenceExplorer />
</ClientOnly>

### 5. 核对交接资料

收到一只灰盘年历鹦鹉螺，照片里戴着精钢链带，出生纸却写着 `5726A-001`。表带和编号哪里对不上？还要补看哪些资料？试着写一条交接记录。

<details>
<summary>展开看核对步骤和交接记录</summary>

`5726A-001` 对应灰盘皮带款，和照片中的钢链有出入。

1. **先对表和纸。** 把实物上的表壳号、机芯号与出生纸上的两组编号分别核对。若有档案摘录，一并核对。
2. **再看带头和记录。** 补拍表带与表壳的连接处，询问原配皮带、复合表带和表扣是否还在，有没有换件单据。
3. **分开登记。** 如果暂时只有照片和出生纸，可以写“纸载 `5726A-001`，照片显示钢链，表壳号、机芯号及换带记录待核”。

</details>

<details>
<summary>再看几种常见的交接说法</summary>

| 客户怎么说 | 接着看什么 | 拿哪款练习 |
| --- | --- | --- |
| “钢带年历” | 比较带头和 `A` 前面的结构码 | 5726A 与 5726/1A |
| “绿盘钢王，带钻” | 看完整编号、宝石栏和镶口，查换圈记录 | [两款绿盘实物对照](./trade-modifications) |
| “蒂芙尼双签” | 对照盘面署名、原购店章和销售资料 | [5711 的盘面版本](./nautilus/5711) |
| “这只表是哪年出的？” | 档案的生产日期和出生纸上的售出日期分开记 | [证书与档案](./warranty-evolution#pp-papers) |
| “拉冠会不会停秒？” | 找夹板上的机芯型号，再看实际表现 | [5711 的三代机芯](./movements#pp-5711) |

</details>

### 6. 独立练习 {#drill}

再看两份清单。第一只手雷是玫瑰金圆钻圈、白盘白胶带，清单写着 `5268/200R-010`。第二只写的是“精钢链带年历鹦鹉螺，尾码 `-014`，蓝黑渐变盘”。第一份哪里需要核对？第二只的完整型号怎么写？

<details>
<summary>展开看两份资料的核对过程</summary>

第一只的材质和钻圈能对上，盘色与表带颜色有出入。`5268/200R-010` 配灰褐盘和灰褐带，白盘白带对应 `5268/200R-001`。先核对清单上的完整编号，再查实物配置。

第二只是 `5726/1A-014`。年历鹦鹉螺读到 `5726`，钢链和钢壳对应 `/1A`，完整编号查到的蓝黑渐变盘也和清单相符。

</details>

<CourseQuiz mode="references" />

[下一篇 · 品牌材质](./materials)　拿着 `A`、`G`、`P` 三个字母，翻到表背找印记。

<style scoped>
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
