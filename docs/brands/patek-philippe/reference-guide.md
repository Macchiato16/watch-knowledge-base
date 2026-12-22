<script setup>
import ReferencePair from '../../.vitepress/theme/components/animations/patek/ReferencePair.vue'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import { withBase } from 'vitepress'
import { dials } from '../../.vitepress/theme/components/animations/patek/dials'
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import PatekReferenceExplorer from '../../.vitepress/theme/components/animations/PatekReferenceExplorer.vue'
</script>

# 百达翡丽型号与编码解读（Reference Guide）

上一课我们认出了鹦鹉螺 `5711`。同样是 `5711`，有精钢款也有玫瑰金款。即使都配精钢链带，盘面还有蓝黑、银白、橄榄绿等不同颜色。要说清手里是哪一版，就要看完整型号。

目录里常见的 `Ref.` 是 Reference（型号）的缩写。拿图中这只表来说，**鹦鹉螺**是系列，`5711` 是基础型号，`5711/1A-010` 是完整型号。

两只配置相同的表可以有相同的完整型号。要核对某张原产地证书（俗称“出生纸”）对应的是哪一只实表，还要对照[表壳号和机芯号](./warranty-evolution#pp-fields)这两组独立编号。

## 一、完整型号怎么分段？ {#pp-code}

读 `5711/1A-010` 时，先找斜杠 `/` 和短横线 `-`。斜杠前面的四位数一起读，斜杠和后面的数字一起读。遇到字母，开始读表壳材质，短横线后面是配置尾码。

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

这就是常见的四段写法。读到没有斜杠的型号，第二段就空着。比如 `5726A-001`，基础型号 `5726` 后面直接接材质字母 `A`，最后是 `-001`。

## 二、逐段拆读，看看实物哪里会变

### 第一段　基础型号要连起来读 {#pp-6119}

同在鹦鹉螺系列里，`5711` 是大三针日历款，`5712` 多了月相和动力储存显示，`5726` 则在 12 点下方并排开了星期窗和月份窗。三只表的外壳轮廓很像，认清基础型号，就知道该找哪一种盘面布局。

如果只听到第一位是 `5`，能猜出系列吗？鹦鹉螺 `5711` 与手雷 `5167` 都以 `5` 开头。看这类四位数型号，要把四位连起来查。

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

### 第二段　斜杠和数字怎样读？ {#pp-structure}

看 `5711/1A-010` 的 6 点下方，表壳接着一节节金属链带。编号里的 `/1` 就对应这条链带。读到数字 `1` 先停一下，后面的 `A` 属于下一段。

拿两只灰盘 `5726` 对照。两行编号都以 `5726` 开头、`A-001` 结尾，中间差了一个 `/1`。

<ReferencePair part="strap" />

左图 [5726A-001](https://www.patek.com/en/collection/nautilus/5726a-001) 原装黑色鳄鱼皮带，边缘有缝线，随表还附一条黑色复合表带。右图 [5726/1A-001](./nautilus/5726) 配精钢链带，沿着表壳下缘能看到金属链节。

没有斜杠，表带用的是什么材料？这就得看具体款式了。同样是 `A-001` 结尾，[手雷 5167A-001](https://www.patek.com/en/collection/aquanaut/5167a-001) 配的是黑色复合胶带。

<TryIt question="两只灰盘 5726，一只配皮带，一只配钢链。只抄 A-001，能分清哪只是钢链款吗？" :choices="['能，A 就是钢链', '还要看 A 前面的 /1']" :correct="1" why="两只表的表壳都是精钢。把 /1 读出来，才分得清这两套配置。" hint="皮带款的编号里也有 A。留意两行编号中间多出来的字符。" />

### 第三段　表壳材质看字母 {#pp-letters}

继续看 `/1` 后面的字母。`5711/1A-001` 与 `5711/1R-001` 都有 `/1`，都配金属链带。字母从 `A` 换成 `R`，前者是精钢壳、精钢链带，后者是玫瑰金壳、玫瑰金链带。

照片里的精钢、白金和铂金都可能呈银白色。读编号时，`A` 是精钢，`G` 是白金，`P` 是铂金。碰到 `5980/1AR-001` 这样的双字母，`AR` 要连起来读，表示精钢与玫瑰金间金。

<details>
<summary>材质字母速查 · 法文原名与代表款</summary>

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

### 第四段　配置尾码要和前面的编号一起读 {#pp-suffix}

前面三段相同，最后三位数字不同，表示这款表有不同的配置。回到开头那只精钢链带的 `5711/1A`，下面三个尾码就能帮我们分清盘色。

| 完整型号 | 盘面 |
| --- | --- |
| `5711/1A-010` | 蓝黑渐变盘 |
| `5711/1A-011` | 银白盘 |
| `5711/1A-014` | 橄榄绿盘 |

<TryIt question="客户只发来尾码 -014，能直接登记为橄榄绿盘吗？" :choices="['先补齐前面的型号', '可以，按刚才的绿盘登记']" :correct="0" why="刚才这张表只列了 5711/1A。换成 5726/1A，再查一遍。" hint="看看这三行编号，除了尾码，前面还有哪几段保持不变？" />

再看钢链年历 `5726/1A`。`-001` 对应灰盘，`-014` 对应蓝黑渐变盘。在下图切到「同尾码换表款」，左边换成 `5711/1A-014`。

<ReferencePair part="dial" />

同一个 `-014`，**`5711/1A-014` 是橄榄绿盘，`5726/1A-014` 是蓝黑渐变盘**。记盘色时，把完整型号和实物放在一起记。

### 换一只 Cubitus，自己拆读一遍

试着读出 `5821/1AR-001` 的四段。哪一段对应金属链带？哪一段说明表壳材质？如果有人说“尾码是 `-001`，所以是灰盘”，你会怎么核对？

<details>
<summary>核对答案 · 看两只 Cubitus 的表圈与链节</summary>

`5821` 是上节课见过的方形大三针日历款。`/1` 对应金属链带，`AR` 是精钢与玫瑰金间金。最后把 `-001` 连着前面的编号一起查。

<ReferencePair part="metal" />

[5821/1A-001](https://www.patek.com/en/collection/cubitus/5821-1a-001) 是橄榄绿盘精钢款，[5821/1AR-001](https://www.patek.com/en/collection/cubitus/5821-1ar-001) 是蓝盘间金款。两只的尾码都是 `-001`，壳料和盘色却不同。右图表圈和链带中节露出的玫瑰金色，正好能和 `AR` 对上。

</details>

## 三、斜杠后面有好几位数字，怎么读？ {#pp-gem}

### 1. 表圈镶嵌与链带的组合

再拿两只绿盘精钢鹦鹉螺练手。`5711/1A-014` 配素圈，`5711/1300A-001` 的表圈镶了 [32 颗长方钻](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_New_Nautilus_Models.pdf#page=3)。读第二只的编号时，从斜杠一直读到字母 `A` 前，整段结构码是 `/1300`。

<ReferencePair part="bezel" />

结构码还可以把表带和镶嵌写在同一段里。下面前两行都是圆钻圈，后两行都是长方钻圈。每组里，一只配非金属表带，另一只配钢链。

| 完整型号 | 斜杠后面 | 表圈和表带 |
| --- | --- | --- |
| `5268/200R-010` | /200 | 圆钻圈，灰褐色复合胶带 |
| `7118/1200A-001` | /1200 | 圆钻圈，精钢链带 |
| `5374/300P-001` | /300 | 长方钻圈，鳄鱼皮带 |
| `5711/1300A-001` | /1300 | 长方钻圈，精钢链带 |

以手雷 `5268/200R` 为例，`/200` 对应圆钻圈，`R` 表示玫瑰金。再查尾码，[`-001` 配白盘白带](./aquanaut/5268)，[`-010` 配灰褐盘和同色带](https://www.patek.com/en/collection/aquanaut/5268-200r-010)。

如果没有 `/200`，还可能有原厂钻圈吗？[5067A-001](./aquanaut/5067) 没有斜杠，[7010/1R-013](https://www.patek.com/en/collection/nautilus/7010-1r-013) 写着 `/1`，这两款出厂时都配圆钻圈。

同样写着 `/1300`，宝石也可能不同。绿盘 `5711` 用长方钻，[7118/1300R-001](https://www.patek.com/en/collection/nautilus/7118-1300r-001) 用的是长方形切割的渐变色锰铝榴石。核对镶嵌时，先找到完整型号对应的配置图，再看出生纸上的宝石记录和实物镶口。

### 2. 随表配两条表带的 5980 {#pp-straps-5980}

[5980/60G-001](https://www.patek.com/en/collection/nautilus/5980-60g-001) 的结构码是 `/60`，材质字母是 `G`。这款白金表随附丹宁纹小牛皮带和织物纹复合带。两条都有白色缝线，清点时摸一摸质地，再看带背。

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

## 四、从实物反查，再核对交接资料

### 1. 拿到实表或照片，按顺序推断编号

先从表壳轮廓和盘面布局找出可能的基础型号。接着看 6 点下方，带头往下接的是皮革、复合胶带，还是一节节金属链带？再沿着表圈看一圈，找出镶嵌的形状。最后核对壳上印记，查相应款式的盘面版本。

下面这两只 `5726` 连表带和盘色都换了。先遮住编号，看看哪只要加 `/1`，哪只的尾码是 `-014`。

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

### 2. 用完整编号查配置 {#lab}

先查 `5711/1A`，找出蓝黑盘、银白盘和橄榄绿盘分别对应的尾码。再切到「比编号」，核对两只灰盘 `5726`，看看差异落在哪一段。

<Decoder />

### 3. 看图选编号与反向拼写 {#pp-decode}

先看照片选完整型号，再用「反向拼写」依次拼出基础型号、结构码、材质字母与配置尾码。尾码拿不准时，可以查提示后再拼一次。

<ClientOnly>
  <PatekReferenceExplorer />
</ClientOnly>

### 4. 交接案例　出生纸写着皮带款，实物却戴着钢链

收到一只灰盘年历鹦鹉螺，实物戴着精钢链带，出生纸却写着 `5726A-001`。这串编号对应灰盘皮带款，和眼前的钢链有出入。交接时该怎么记？

1. **先对表和纸。** 把实物上的表壳号、机芯号与出生纸上的两组编号分别核对。若有档案摘录，一并核对。
2. **再看带头和记录。** 补拍表带与表壳的连接处，询问原配皮带、复合表带和表扣是否还在，有没有换件单据。
3. **分开登记。** 如果暂时只有照片和出生纸，可以写“纸载 `5726A-001`，照片显示钢链，表壳号、机芯号及换带记录待核”。

| 客户怎么说 | 接着看什么 | 拿哪款练习 |
| --- | --- | --- |
| “钢带年历” | 比较带头和 `A` 前面的结构码 | 5726A 与 5726/1A |
| “绿盘钢王，带钻” | 看完整编号、宝石栏和镶口，查换圈记录 | [两款绿盘实物对照](./trade-modifications) |
| “蒂芙尼双签” | 对照盘面署名、原购店章和销售资料 | [5711 的盘面版本](./nautilus/5711) |
| “这只表是哪年出的？” | 档案的生产日期和出生纸上的售出日期分开记 | [证书与档案](./warranty-evolution#pp-papers) |
| “拉冠会不会停秒？” | 找夹板上的机芯型号，再看实际表现 | [5711 的三代机芯](./movements#pp-5711) |

## 五、看配置读型号 {#pp-lesson-quiz}

<span id="drill"></span>

先试两份交接资料。第一只手雷是玫瑰金圆钻圈、白盘白胶带，清单写着 `5268/200R-010`。第二只写的是“精钢链带年历鹦鹉螺，尾码 `-014`，蓝黑渐变盘”。第一份哪里需要核对？第二只的完整型号怎么写？

<details>
<summary>展开看两份资料的核对过程</summary>

第一只的材质和钻圈能对上，盘色与表带颜色有出入。`5268/200R-010` 配灰褐盘和灰褐带，白盘白带对应 `5268/200R-001`。先核对清单上的完整编号，再查实物配置。

第二只是 `5726/1A-014`。年历鹦鹉螺读到 `5726`，钢链和钢壳对应 `/1A`，完整编号查到的蓝黑渐变盘也和清单相符。

</details>

<CourseQuiz mode="references" />

[下一篇 · 品牌材质](./materials)　拿着 `A`、`G`、`P` 三个字母，翻到表背找印记。

<style scoped>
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
