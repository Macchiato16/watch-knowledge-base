<script setup>
import { withBase } from 'vitepress'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import Documents from '../../.vitepress/theme/components/course/Documents.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { accessories } from '../../.vitepress/theme/components/animations/patek/plates'
import PaperGuide from '../../.vitepress/theme/components/animations/patek/PaperGuide.vue'
</script>

# 百达翡丽保卡、证书与原厂附件

百达翡丽的“保卡”通常指随新表交付的纸质原产地证书，俗称**出生纸**。拿到一套资料，先按抬头分清文件，再核对表上的编号，最后清点附件。

## 一、三份文件，分别查什么？

- **出生纸**（Certificate of Origin）　核对腕表型号、机芯号和表壳号。要查首次售出日期，看经销商栏下方的 `Date de la vente`。
- **档案摘录**（Extract from the Archives）　查原始配置、生产日期和销售记录。落款日期是表厂签发这份摘录的时间。
- **服务单**　查哪天做过保养、维修或换件。比如表扣换过，就在单据里找换扣记录。

## 二、对着出生纸读编号和日期 {#pp-timeline}

不同[版式](https://www.otakaraya.jp/contents/brand-watch/patek-philippe/patek-philippe-warrantycard/)的使用年代有重叠。按时间轴找样本，按日期栏记售出年份。

<nav class="paper-era" aria-label="出生纸版式时间轴">
  <a href="#pp-early">
    <span>20 世纪中后期至约 2007 年</span>
    <strong>早期折页与旧式证书</strong>
    <small>看抬头、型号和日期章。</small>
  </a>
  <a href="#pp-fold">
    <span>约 2008 至 2016 年</span>
    <strong>无花边三折页</strong>
    <small>中间读编号，下方读日期。</small>
  </a>
  <a href="#pp-fields">
    <span>约 2016 至 2017 年起</span>
    <strong>卡拉卓华十字花边</strong>
    <small>看四角花纹和同行的两组编号。</small>
  </a>
</nav>

### 1. 早期证书，先认抬头 {#pp-early}

[1973 年售出的 3580A](https://collectability.com/product/patek-philippe-steel-ellipse-shaped-self-winding-wristwatch/) 随表资料里，中间偏黄的折页写着 `Certificat d’Origine et de Garantie`，这就是出生纸。左下角的地区保修登记卡要另记。

再看 `5015`，这张无花边的大张证书下方盖着 `25 MAR 1997`，读作 **1997 年 3 月 25 日**。

<!-- study-compare -->

<details>
<summary>查看四张出生纸和档案摘录的完整原图</summary>

![1973 年售出的百达翡丽 3580A 与纸质原产地证书](/images/brands/patek-philippe/warranty/pp-vintage-1970s-parchment-certificate.jpg)

![1997 年 Ref. 5015 原产地证书](/images/brands/patek-philippe/warranty/pp-1990s-handwritten-certificate-5015.jpg)

![2008 年 7 月 26 日售出的 5712G-001 三折原产地证书，左下角印有 PEPN](/images/brands/patek-philippe/warranty/pp-2008-certificate-5712g.jpg)

![2019 年 Ref. 5524R-001 原产地证书与 Tiffany & Co. 经销商栏](/images/brands/patek-philippe/warranty/pp-modern-pp-seal-certificate-5524r.jpg)

![百达翡丽官方档案摘录 Extract from the Archives 实拍](/images/brands/patek-philippe/warranty/pp-extract-from-the-archives-seal.jpg)

</details>

### 2. 5712G，左下角的 PEPN 怎么读？ {#pp-fold}

看三折页的左下角。上面一行是售出日期 `July 26, 2008`，下面还有四个字母 `PEPN`。

<div class="paper-date">
  <img :src="withBase('/images/brands/patek-philippe/warranty/pp-2008-certificate-5712g.jpg')" alt="5712G 出生纸局部，售出日期在上，PEPN 在下" loading="lazy" />
</div>

按 [EVANCE 的实物示例](https://evance.co.jp/company/blog/14108)，部分老证书上的四个字母可用 `PATEKHRONS` 换算。前两位读月份，后两位读年份。

<figure class="paper-code" aria-label="PATEKHRONS 四字母代码对照">
  <div v-for="(letter, digit) in 'PATEKHRONS'" :key="letter">
    <b>{{ letter }}</b><span>{{ digit }}</span>
  </div>
</figure>

`PEPN` 对应 `0308`，提示生产月份可能是 2008 年 3 月。交接单的售出日期填 **2008 年 7 月 26 日**。

### 3. 5524R，分清型号和两组编号 {#pp-fields}

这张出生纸的四角有卡拉卓华十字。先看中间的三行，再把编号和实表逐一核对。

- **Référence**　腕表型号是 `5524R-001`。
- **Mouvement / Boîte**　左边是机芯号，右边是表壳号。两组编号用来核对具体哪一只表。
- **Calibre**　`324 S C FUS` 是机芯型号。登记机芯号时，回到上一行抄 `Mouvement` 后的数字。

点下图的「盘面」和「表带」，对照渐变棕色盘面与小牛皮表带。再点「售出日期」，找到手写的 **2019 年 8 月 11 日**。

<PaperGuide />

**经销商栏写着蒂芙尼，能登记成双签盘吗？** 店名说明销售渠道。要确认双签，还得看盘面上的第二处署名和原购资料。

## 三、交接时怎样记？ {#pp-papers}

### 出生纸遗失，只有档案摘录

[原厂不补发出生纸](https://www.patek.com/en/service/frequently-asked-questions/watch-authenticity)。如果只收到档案摘录，交接单上可以写“档案摘录一份，原始出生纸未见”，另记摘录的签发日期。

<details>
<summary>什么时候能申请档案摘录？</summary>

按[原厂现行规定](https://www.patek.com/zh/service/frequently-asked-questions/extract-from-the-archives)，首次售出超过 10 年的腕表可申请档案摘录，每只表每 12 个月可申请一次，费用为 500 瑞士法郎。

旧资料里的“1989 年及以前”出自 [2021 年 4 月的政策](https://www.hodinkee.com/articles/patek-philippe-is-changing-the-way-it-issues-extracts-from-the-archives)，[后来改为按首次售出时间计算](https://collectability.com/learn/patek-changes-its-policy-on-extract-from-the-archives/)。

</details>

### 保修从哪一天算？ {#pp-guarantee}

**2024 年 5 月 1 日起售出的新表**，全球质保从两年延长至五年，按原购日计算。比如 2024 年 6 月首次售出，2026 年转手，保修仍从 2024 年 6 月算起。[原厂公告第 4 页](https://static.patek.com/pdf/pressreleases/chs/2024_PatekPhilippe_Watches_and_Wonders.pdf#page=4)

<details>
<summary>2023 年 5 月 1 日至 2024 年 4 月 30 日售出的表怎么核保？</summary>

[表主转述的追溯通知](https://www.rolexforums.com/showthread.php?t=943782)与[授权零售商的公开说明](https://www.kamine.co.jp/maintenance/)对这段时间的保修范围说法不同。先记原购日期，再凭出生纸向原售经销商或百达翡丽服务中心确认保修截止日。

保修与档案申请资料核对日期为 2026 年 12 月 22 日。

</details>

### 打开表盒，按款式清点附件 {#pp-accessories}

- **金属链带**　数清随表的备用链节。
- **胶带**　[5968A](./aquanaut/5968) 装着橙色胶带时，还要找黑色那条。翻看两条胶带的扣端，分别记录裁剪情况和余长。
- **调校工具**　拿下图的 `5726A` 练习。取出证书夹和说明书，再找带细尖和尾环的调校笔。

<PlateGuide :plates="accessories" title="随表附件实物图鉴" />

## 四、看图配对与交接练习 {#pp-lesson-quiz}

<span id="drill"></span>

### 先找字段，再核对实表 {#lab}

先选「找字段」，在证书上点出指定栏位。再切到「表证配对」，判断现有资料能确认是同一款表，还是能确认是同一只表。

<Documents />

<TryIt question="5524R 的出生纸上写着 324 S C FUS。登记机芯号时，该抄哪一栏？" :choices="['Calibre', 'Boîte', 'Mouvement']" :correct="2" why="Mouvement 后面是机芯号。Boîte 对应表壳号，Calibre 对应机芯型号。" hint="在 5524R-001 下方找到两组编号，左边那组对应机芯。" />

<CourseQuiz mode="papers" />

[附件与资料核验](/brands/patek-philippe/trade-accessories) · [进入基础知识综合考核](/brands/patek-philippe/exam)

<style scoped>
.paper-era {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13em), 1fr));
  gap: 2px;
  margin: 1.5em 0;
  font-size: var(--reading-font-size);
}
.paper-era a {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: .9em .85em;
  border-top: 2px solid var(--vp-c-brand-1);
  position: relative;
  background: var(--vp-c-bg-soft);
  line-height: 1.55;
  text-decoration: none;
}
.paper-era a::before {
  content: '';
  position: absolute;
  top: -6px;
  left: .85em;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: currentColor;
}
.paper-era a:hover,
.paper-era a:focus-visible {
  background: var(--vp-c-brand-soft);
}
.paper-era span {
  font-size: .92em;
  font-variant-numeric: tabular-nums;
}
.paper-era strong {
  font-size: 1.1em;
  margin: .25em 0;
}
.paper-era small {
  font-size: .94em;
  color: var(--vp-c-text-2);
}
.paper-date {
  max-width: 32em;
  aspect-ratio: 3.3;
  overflow: hidden;
  margin: 1em auto;
  border-radius: 8px;
}
.paper-date img {
  display: block;
  width: 175%;
  max-width: none;
  margin: 0;
  transform: translate(-5%, -78%);
}
.paper-code {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  margin: 1.2em auto;
  max-width: 32em;
  font: 600 var(--reading-font-size)/2 var(--vp-font-family-mono);
  text-align: center;
}
.paper-code b, .paper-code span {
  display: block;
  margin-inline: 1px;
  background: var(--vp-c-bg-soft);
}
.paper-code b {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
@media (max-width: 767px) {
  .paper-era {
    grid-template-columns: 1fr;
  }
  .paper-era a {
    border-top: 0;
    border-left: 2px solid var(--vp-c-brand-1);
    padding: .7em 1em;
  }
  .paper-era a::before {
    left: -6px;
    top: 1.12em;
  }
}
</style>
