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

“鹦鹉螺”说的是一个系列。“5711”把范围缩小到其中一款大三针日历表。再说“蓝黑盘、精钢壳、钢链”，才把眼前这只表的配置交代清楚。

这些信息在原厂目录里是怎样写的？拿上节课见过的 `5711` 来看，图中这款的完整型号是 `5711/1A-010`。

## 一、把一只熟悉的表读成四段 {#pp-code}

目录里的 `Ref.` 是 Reference（型号）的缩写。读这串编号时，先找到斜杠和短横线。斜杠前是 `5711`，斜杠和数字 `1` 连在一起读，接下来的字母 `A` 自成一段，最后是 `-010`。

<figure class="reference-example">
  <img :src="withBase(dials['5711'].src)" alt="5711/1A-010 正面，蓝黑色横纹盘与精钢链带" />
  <figcaption>
    <strong>5711/1A-010</strong>
    <dl>
      <div><dt>5711</dt><dd>鹦鹉螺大三针</dd></div>
      <div><dt>/1</dt><dd>金属链带</dd></div>
      <div><dt>A</dt><dd>精钢表壳</dd></div>
      <div><dt>-010</dt><dd>这款的蓝黑盘</dd></div>
    </dl>
  </figcaption>
</figure>

把它念成一句话，就是“鹦鹉螺 `5711`，金属链带，精钢壳，蓝黑盘这一版”。前面说的是款式、表带和壳料。最后的盘色，是把完整编号放回这一款的配置表里查出来的。

## 二、换一个数字或字母，实物哪里会变？

### 第一段　基础型号要连起来读 {#pp-6119}

`5711` 的时、分、秒三根针都装在中央，3 点位开日期窗。换成 `5712`，盘面多了月相和动力储存显示。换成 `5726`，12 点下方能看到并排的星期窗和月份窗。这三只表属于同一系列，基础型号各不相同。

能从第一个数字猜系列或功能吗？鹦鹉螺 `5711` 和手雷 `5167` 都以 `5` 开头。再看两个 `6` 开头的型号，`6119` 是手动小三针，`6102` 却是星空表。碰到这类四位数，把四位放在一起查，才容易找到对应款式。

<details>
<summary>再看几组容易混淆的基础型号</summary>

| 拿哪两款比 | 第一眼看什么 |
| --- | --- |
| `5711` 与 `5811` | 轮廓相近，再看日期窗、材质字母和表扣 |
| `5980` 与 `5990` | 看日期在 3 点还是 12 点，再数左侧按键 |
| `7010` 与 `7128` | 先分清圆润八角和圆角方壳，再看尺寸与机芯 |

![百达翡丽 Calatrava Ref. 6119G-001 实拍](/images/brands/patek-philippe/reference-guide/patek-6119g-001-calatrava.jpg)

*6119G-001。6 点位是小秒盘，表圈有两排巴黎钉纹，机芯是手动上链的 30-255 PS。*

</details>

### 第二段　斜杠后的结构码，先学 `/1` {#pp-structure}

从 `5711` 的 6 点位往下看，表壳接着一节节金属链带。完整型号里的 `/1` 就对应这条链带。换到别的型号，斜杠后的数字还可能涉及镶嵌等工艺，后面再用钻圈款来看。

现在拿两只灰盘年历鹦鹉螺来比。两行编号的开头都是 `5726`，结尾都是 `A-001`，中间差了一个 `/1`。

- `5726A-001` 配黑色鳄鱼皮带，带头两边能看到缝线。
- `5726/1A-001` 配精钢链带，表壳下面接着金属头粒。

<ReferencePair part="strap" />

没有斜杠时，配什么表带还要看具体款式。`5726A-001` 配皮带，手雷 `5167A-001` 配的就是复合胶带。

<TryIt question="两只灰盘 5726，一只戴皮带，一只戴钢链。只抄 A-001，能分清哪只是钢链款吗？" :choices="['能，A 就是钢链', '还要看 A 前面的 /1']" :correct="1" why="两只表的表壳都是精钢。把 /1 读出来，才分得清这两套配置。" hint="皮带款的编号里也有 A。回头看两行编号的中间。" />

### 第三段　表壳材质字母 {#pp-letters}

`5711/1A-010` 里，`/1` 读到数字 `1` 就结束了。紧挨着的 **`A` 单独读，代表精钢**。

把 `5711/1A-001` 和 `5711/1R-001` 放在一起看，两只都有 `/1`，都配金属链带。字母从 `A` 换成 `R`，表壳和链带就从精钢换成了玫瑰金。

再记两个容易看混的银白色材质。`5811/1G-001` 的 `G` 是白金，`5822P-001` 的 `P` 是铂金。遇到 `5821/1AR-001` 这样的双字母，`AR` 连起来读，表示精钢与玫瑰金的组合。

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

回到开头的 `5711/1A-010`。前三段合起来是精钢壳、金属链带的 `5711`。原厂还给这款表配过其他颜色的盘面，短横线后的三位数字就能帮我们找到相应的版本。

| 完整型号 | 盘面 |
| --- | --- |
| `5711/1A-010` | 蓝黑渐变盘 |
| `5711/1A-011` | 银白盘 |
| `5711/1A-014` | 橄榄绿盘 |

<TryIt question="客户只发来尾码 -014，能直接登记为橄榄绿盘吗？" :choices="['先补齐前面的型号', '可以，按刚才的绿盘登记']" :correct="0" why="刚才这张表只列了 5711/1A。换成 5726/1A，再查一遍。" hint="看看这三行编号，除了尾码，前面还有哪几段保持不变？" />

换到刚才的钢链年历 `5726/1A`，把 `-001` 换成 `-014`，灰盘就变成了蓝黑渐变盘。

<ReferencePair part="dial" />

把两款放在一起读，**`5711/1A-014` 是橄榄绿盘，`5726/1A-014` 是蓝黑渐变盘**。同样的尾码，放在不同款式后面，对应的颜色可以不同。

### 读完四段，怎样向客户复述？

假设客户发来 `5726/1A-001`。你会怎样介绍这只表？

> 这款是鹦鹉螺年历，`/1` 对应金属链带，`A` 是精钢。按这个完整型号查到的是灰盘钢链款。

如果客户追问“哪年生产的，表带换过吗”，就要翻到这只表自己的档案和售后单据了。

| 想弄清什么 | 从哪里找 |
| --- | --- |
| 哪一款、什么壳料 | 基础型号和材质字母 |
| 原配表带、盘色和镶嵌 | 完整型号对应的配置图、出生纸上的描述 |
| 实物有没有换过部件 | 目前装配的部件、维修和换件记录 |
| 生产、售出各在哪一年 | 档案摘录的生产日期、出生纸的售出日期 |

## 三、斜杠后面有好几位数字，怎么读？ {#pp-gem}

### 1. 表圈镶嵌与链带的组合

把 `5711/1A-014` 和 `5711/1300A-001` 并排看。两只都是绿盘精钢鹦鹉螺，前者是素圈，后者的表圈镶了 32 颗长方钻。读后一只的编号时，从斜杠读到字母 `A` 前，整段是 `/1300`。

把下面四行按两组来读。前两行看圆钻，后两行看长方钻。每组再比较表带，就能看出这几款怎样把镶嵌和链带写进同一段结构码。

| 完整型号 | 斜杠后面 | 表圈和表带 |
| --- | --- | --- |
| `5268/200R-010` | /200 | 圆钻圈，灰褐色复合胶带 |
| `7118/1200A-001` | /1200 | 圆钻圈，精钢链带 |
| `5374/300P-001` | /300 | 长方钻圈，鳄鱼皮带 |
| `5711/1300A-001` | /1300 | 长方钻圈，精钢链带 |

读到 `5268/200R` 时，先认出圆钻圈和玫瑰金壳，再查尾码。`-001` 配白盘白带，`-010` 配灰褐盘和同色带。

如果某只表的编号里没有 `/200`，还能配原厂圆钻圈吗？看 [5067A-001](./aquanaut/5067) 和 [7010/1R-013](./nautilus/7010)。前者没有斜杠，后者写着 `/1`，这两个具体版本出厂时都配圆钻圈。遇到镶钻实表，把完整型号、原厂配置图和出生纸上的宝石记录放在一起看。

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

## 四、从实物反查，再核对客户发来的资料

### 1. 看表带和盘面，试着还原编号

刚才比灰盘年历时，我们只换了表带。下面两只 `5726` 连表带和盘色都换了。图里的皮带款和钢链款，哪一只要加 `/1`？哪一只的尾码是 `-014`？说出理由，再放大带头和盘面核对。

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

输入 `5711/1A`，找出三种盘色各自的尾码。再用「比编号」核对刚才两只 `5726` 的答案。

<Decoder />

### 3. 看图选编号与反向拼写 {#pp-decode}

这次只看照片。先认基础型号，再找表带与镶嵌，接着核对壳料，最后查尾码。熟悉后可以用「反向拼写」把四段连起来。

<ClientOnly>
  <PatekReferenceExplorer />
</ClientOnly>

### 4. 出生纸写着皮带款，实物却戴着钢链

客户说“钢带年历鹦鹉螺”，照片里确实是钢链，出生纸却写着 `5726A-001`。哪里需要再问一句？

这串编号对应的是灰盘皮带款。可以请客户补一张带头近照，再问“原来的皮带还在吗？换链时有没有留下单据？”核对机芯号和表壳号，确认出生纸对应的是手里这只表，再把纸上配置、实装表带和换带记录分别写进交接单。

| 客户怎么说 | 接着看什么 | 拿哪款练习 |
| --- | --- | --- |
| “钢带年历” | 比较带头和 `A` 前面的结构码 | 5726A 与 5726/1A |
| “绿盘钢王，带钻” | 看完整编号、宝石栏和镶口，查换圈记录 | [两款绿盘实物对照](./trade-modifications) |
| “蒂芙尼双签” | 对照盘面署名、原购店章和销售资料 | [5711 的盘面版本](./nautilus/5711) |
| “这只表是哪年出的？” | 档案的生产日期和出生纸上的售出日期分开记 | [证书与档案](./warranty-evolution#pp-papers) |
| “拉冠会不会停秒？” | 找夹板上的机芯型号，再看实际表现 | [5711 的三代机芯](./movements#pp-5711) |

## 五、看配置读型号 {#pp-lesson-quiz}

<span id="drill"></span>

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
.reference-example dd {
  margin: 0;
  line-height: 1.5;
}
</style>
