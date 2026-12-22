<script setup>
import { withBase } from 'vitepress'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import Material from '../../.vitepress/theme/components/course/Material.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import MetalPair from '../../.vitepress/theme/components/animations/patek/MetalPair.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { marks } from '../../.vitepress/theme/components/animations/patek/plates'
import DiamondGuide from '../../.vitepress/theme/components/animations/patek/DiamondGuide.vue'
</script>

# 百达翡丽品牌材质

上一课读过的 `5711/1A-010` 和鹦鹉螺 40 周年款 `5711/1P-001`，都有蓝色横纹盘和银白色链带。读到 `A` 和 `P`，就知道前者是精钢壳，后者是铂金壳。把表翻过来，实物上还有哪些地方能和这两个字母对上？

## 一、表壳材质与型号字母 {#pp-metal}

百达翡丽的材质字母多取自法文。先记住三种 18K 金，`J`、`R`、`G` 分别取自表示颜色的 `jaune`、`rose`、`gris`。再把白金的 `G` 和铂金的 `P` 放在一起看，两个字母对应的是两种不同的金属。

<figure class="metal-key">
  <table aria-label="百达翡丽表壳材质字母对照表">
    <thead><tr><th scope="col">字母</th><th scope="col">表壳材质</th><th scope="col">代表型号</th></tr></thead>
    <tbody>
      <tr><th scope="row">A</th><td><a :href="withBase('/general/materials/steel')">精钢</a><small>Acier</small></td><td>5711/1A、5212A</td></tr>
      <tr><th scope="row">J</th><td><a :href="withBase('/general/materials/yellow-gold')">18K 黄金</a><small>Or jaune</small></td><td>5711J、5227J</td></tr>
      <tr><th scope="row">R</th><td><a :href="withBase('/general/materials/rose-gold')">18K 玫瑰金</a><small>Or rose</small></td><td>5711/1R</td></tr>
      <tr><th scope="row">G</th><td><a :href="withBase('/general/materials/white-gold')">18K 白金</a><small>Or gris</small></td><td>5811/1G</td></tr>
      <tr><th scope="row">P</th><td><a :href="withBase('/general/materials/platinum')">950 铂金</a><small>Platine</small></td><td>5711/1P、5822P</td></tr>
      <tr><th scope="row">AR</th><td>精钢与玫瑰金间金<small>Acier + or rose</small></td><td>5980/1AR、5821/1AR</td></tr>
      <tr><th scope="row">T</th><td>钛金属<small>Titane</small></td><td>5524T</td></tr>
    </tbody>
  </table>
</figure>

碰到 `AR`，要把两个字母连起来读。至于不常见的 `T`，可以拿飞行员两地时腕表来记。百达翡丽为 2018 年 Children Action 慈善活动制作的 [5524T-010](https://static.patek.com/pdf/pressreleases/en/2018_PatekPhilippe_Ref_5524T_Children_Action.pdf) 用了钛金属表壳，同系列的 [5524R](./warranty-evolution#pp-fields) 则是玫瑰金。

### 翻到表背，成色印记怎么读？ {#pp-marks}

型号里的字母告诉我们原厂用了什么材质。实物上的**成色印记**，说的是这个部件里含有多少贵金属。

- **Au750**　`Au` 是金，`750` 表示金占千分之七百五十，也就是 75%。按 24 份来算，其中 18 份是金，所以也叫 18K 金。
- **Pt950**　`Pt` 是铂，`950` 表示含铂量为 95%。先认清 `Pt`，再读后面的数字。

读印记时，先看它刻在哪里。刻在表扣上的 `Au750` 记在表扣一栏。要核对表壳，就沿着底盖边缘和表耳背面找壳上的印记。

## 二、对着实物认材质

### 1. 银白色的表壳，怎样分精钢、白金和铂金？

把三只蓝盘鹦鹉螺放在一起。`5711/1A` 是精钢，`5811/1G` 是白金，`5711/1P` 是铂金。三只都有拉丝面和抛光亮边，光线一变，照片里的明暗也会跟着变。

![百达翡丽 Nautilus 5811/1G 18K 白金腕表](/images/general/materials/white-gold/patek-nautilus-5811-1g.jpg)

*白金 5811/1G。表圈正面的直纹和外沿的亮边来自不同的打磨方式。*

换到表背，看两组有明确位置的刻字。下面第一只白金万年历 `5740/1G` 的 `Au750` 在左上方。切到铂金方壳 `5822P`，沿下方表带往右看，能找到倒过来的 `Pt950`。

<span id="lab"></span>

<PlateGuide :plates="marks" title="贵金属印记微距" />

再切到「18K 金印记」，图中上下两行分别刻着 `18K` 和 `750`。两行说的是同一种成色，旁边的犬头图案要另看。

### 2. 同样是 18K 金，黄金、玫瑰金和白金怎么分？

18K 金中，金占 75%，其余金属的种类和配比会影响颜色。因此，看到 `Au750` 就知道了成色，要分清是哪种颜色的金，还要看型号里的字母。

<div class="gold-pair">
<figure class="yellow-gold">
  <div>
  <img :src="withBase('/images/brands/patek-philippe/nautilus-core/patek-5711j-001-strap.jpg')" alt="5711J-001 黄金表壳，银白盘配棕色皮带" loading="lazy" />
  </div>
  <figcaption>5711J-001 · 黄金</figcaption>
</figure>
<figure>
  <img :src="withBase('/images/brands/patek-philippe/nautilus-core/patek-5711r-001-strap.jpg')" alt="5711R-001 玫瑰金表壳，棕色表盘与皮带" loading="lazy" />
  <figcaption>5711R-001 · 玫瑰金</figcaption>
</figure>
</div>

先看两只皮带款的表圈和表耳。`5711J` 的黄金偏暖黄，`5711R` 的玫瑰金带一点红。回头看前面的 `5811/1G`，白金呈银白色。拿到实表，可以在同一光线下比较三只表的表圈，盘色和表带颜色分开记。

### 3. 玫瑰金用在了哪些部位？

先看 `5711/1R`。从表圈、两侧护耳到链带，顺着同一处暖色往下找。

![百达翡丽 Nautilus 5711/1R 18K 玫瑰金腕表](/images/general/materials/rose-gold/patek-nautilus-5711-1r-rose-gold.jpg)

*5711/1R。表壳和链带都是玫瑰金，棕色的是表盘。*

换到 `5980/1AR` 和 [5821/1AR](https://www.patek.com/en/collection/cubitus/5821-1ar-001)，先看表圈，再沿着第一节链带往下看。中间一排链节与表圈同为玫瑰金，外侧两排链节和壳身是精钢。

<div class="gold-pair">
<figure>
  <img :src="withBase('/images/brands/patek-philippe/materials/patek-nautilus-5980-1ar-two-tone.jpg')" alt="5980/1AR-001 精钢与玫瑰金间金计时款" loading="lazy" />
  <figcaption>5980/1AR · 鹦鹉螺</figcaption>
</figure>
<figure>
  <img :src="withBase('/images/brands/patek-philippe/materials/patek-cubitus-5821-1ar-two-tone.jpg')" alt="5821/1AR-001 精钢与玫瑰金间金方壳款" loading="lazy" />
  <figcaption>5821/1AR · Cubitus</figcaption>
</figure>
</div>

### 4. 同一个 5711，五种材质怎么认？ {#pp-pair}

先把精钢和铂金放在一起，看两只蓝盘表的时标。再把左右两边换成黄金和玫瑰金，点「表圈」看色调，点「表带」看金属与带头在哪里相接。

<MetalPair />

## 三、铂金表壳上的暗钻 {#pp-diamond}

[百达翡丽的铂金表壳](https://www.patek.com/en/manufacture/quality-and-fine-workmanship/cases)常在 6 点方向藏着一颗小钻石。拿 `5711/1P` 的 40 周年款来说，正面一眼就能看到的是盘面上的长方钻时标。要找表壳上的暗钻，把 6 点方向朝向自己，略微倾斜表身，看表壳和第一节链带之间的缝隙。

![百达翡丽 5711/1P 铂金腕表 6 点位真钻暗记微距特写](/images/brands/patek-philippe/materials/patek-platinum-6-oclock-diamond.jpg)

*5711/1P 的表壳下缘。沿着中间那一节链带往上看，金属边缘上的小圆钻就是暗钻。*

### 暗钻的形状和位置也会变

- **同在 6 点，形状不同。** `5711/1P` 用的是圆钻，[Cubitus 5822P](https://www.patek.com/en/collection/cubitus/5822p-001) 则用长方钻。
- **同是铂金，位置不同。** [大自鸣腕表 6301P](https://www.patek.com/en/collection/grand-complications/6301p-001) 的暗钻在 12 点方向，两只表耳之间。

切换下方三款表。第一张是暗钻微距，后两张正面图用黄圈标出观察位置。拿到实表，再从对应方向看壳缘。

<DiamondGuide />

表圈已经镶钻的铂金款也可能另有暗钻。例如 [5271P-010](https://www.patek.com/en/collection/grand-complications/5271p-010) 的表圈和表耳镶着长方钻，6 点方向还嵌了一颗小圆钻。遇到早期表款，先对照当时的型号资料，确认该找哪一种标记。

## 四、看照片容易误判的三种情况

### 1. 圆壳配皮带，也有精钢款

![百达翡丽 Calatrava 5212A-001 精钢周历腕表](/images/brands/patek-philippe/materials/patek-5212a-weekly-calendar-steel.jpg)

*5212A-001 周历腕表。盘面最外圈排列着周数和月份，表壳下方接着浅棕色小牛皮带。*

这只 [5212A-001](https://www.patek.com/en/collection/complications/5212a-001) 和钢链鹦鹉螺 `5711/1A` 的外形相差很大，型号里却都有 `A`。两只表的表带不同，表壳用的都是精钢。

<details>
<summary>为什么有些百达翡丽钢款反而少见？</summary>

要看同一个型号有多少种壳料，各自留下多少实物。以万年历计时腕表 `1518` 为例，[富艺斯的拍卖资料](https://www.phillips.com/article/162825724/patek-philippe-steel-1518-phillips-2025-price-record-2016)记载，当时已知的精钢款只有四只。对收藏者来说，这种配置本身就很少见。

回到熟悉的 `5711/1A`，蓝黑盘 `-010` 和橄榄绿盘 `-014` 虽然都是精钢，查成交记录时仍要分开找，再比较品相和附件。

</details>

### 2. 背透里有金色摆陀，表壳用的是什么金属？

刚才看过的 [5740/1G](https://www.patek.com/en/collection/nautilus/5740-1g-001)，壳上刻着 `Au750`，型号里的 `G` 表示 18K 白金。隔着底盖，还能看到一枚 22K 金偏心珍珠陀。同一张表背照里，表壳和摆陀要分两项记录。

在下图切到「摆陀」，左边 [5712/1R](https://www.patek.com/en/collection/nautilus/5712-1r-001) 用 22K 金偏心珍珠陀，右边 [5811/1G](https://www.patek.com/en/collection/nautilus/5811-1g-001) 用 21K 金中央自动陀。摆陀的规格要跟着[机芯型号](./movements#pp-calibers)查。

<!-- study-compare -->

### 3. 划痕变浅，表圈看起来更亮了

同一只玫瑰金鹦鹉螺，修整前后的反光也会有变化。看「实物磨损」里的两张照片，从 10 点到 2 点沿着表圈上沿看一遍，比较划痕、拉丝和倒角亮边。再点「壳侧与微距」，看看表面处理怎样影响明暗。

<Material start-with-wear />

## 五、交接时，怎样记录材质？ {#pp-lesson-quiz}

<span id="drill"></span>

收到一张银白色腕表正面照和一张表扣特写。表扣内侧刻着 `Au750`。先写下照片里能确认的内容，再想想还缺哪几张照片。

<TryIt question="只收到一张表扣特写，能读出 Au750。现在可以记下什么？" :choices="['白金表壳', '铂金表扣', '表扣有 18K 金印记']" :correct="2" why="先把字样和所在部件记在一起。要认表壳，再要完整型号和壳上的印记。" hint="Au 是金，750 读含金量。再看照片里拍到的是哪个部件。" />

<details>
<summary>展开看补图顺序和交接记录</summary>

1. **完整型号。** 补拍出生纸上的型号，读清材质字母，核对原厂配置。
2. **表壳印记。** 补拍壳背近照，保留表耳和底盖边缘，方便确认刻字所在的部件。
3. **铂金暗钻。** 如果型号指向铂金，再按这款表的暗钻位置补拍壳缘。拍 `5822P` 看 6 点下缘，拍 `6301P` 则看 12 点。

补图前可以这样记：“表壳呈银白色，表扣内侧见 `Au750`。完整型号、壳料及表扣是否原配待核。”

</details>

<TryIt question="一只 6301P 的 6 点方向没有拍到暗钻，下一张近照应该拍哪里？" :choices="['12 点方向的两只表耳之间', '6 点位的小秒盘', '表扣内侧']" :correct="0" why="这款的铂金暗钻设在 12 点方向的表耳之间。拍完再对照表壳上的成色印记。" hint="回到三款铂金表的对照图，切换到 6301P，找黄圈的位置。" />

### 看图认材质与印记

<CourseQuiz mode="materials" />

[贵金属印记与表扣原装性核验](/brands/patek-philippe/trade-originality#pp-hallmarks) · [下一篇 · 品牌工艺与设计特征](./craftsmanship)

<style scoped>
.gold-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 1.3em auto;
  max-width: 34em;
}
.gold-pair figure {
  margin: 0;
}
.gold-pair img {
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
.gold-pair figcaption {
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
.metal-key small {
  display: block;
  font-size: .9em;
  color: var(--vp-c-text-2);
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
