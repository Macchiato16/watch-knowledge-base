<script setup>
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import Craft from '../../.vitepress/theme/components/course/Craft.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import SurfaceLight from '../../.vitepress/theme/components/animations/patek/SurfaceLight.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { crafts } from '../../.vitepress/theme/components/animations/patek/plates'
</script>

# 百达翡丽品牌工艺与设计特征

转动鹦鹉螺，表圈正面泛着柔光，外沿却闪出一道亮线。为什么同一块金属会有两种反光？

## 一、表圈上的纹路 {#pp-finish}

### 鹦鹉螺的拉丝与倒角

`5811/1G` 表圈正面细密的平行直纹叫**拉丝**。沿外缘把棱角磨成斜面叫**倒角**，斜面经过镜面抛光，迎光时就会出现亮线。

![百达翡丽 Nautilus 5811/1G 表圈垂直拉丝与镜面倒角](/images/brands/patek-philippe/craftsmanship/patek-nautilus-5811-bezel-bevel-macro.jpg)

### 亮边断了，怎样看清转角？ {#pp-light}

让光扫过八个转角，观察暗下去的地方能否重新亮起。对照左右两侧的倒角宽度，留意拉丝有没有越过交界线。

<SurfaceLight />

### 卡拉卓华的巴黎钉纹 {#pp-6119}

[百达翡丽 6119G](https://www.patek.com/en/collection/calatrava/6119g-001) 的表圈上，交叉切槽之间留下两排凸起的小金字塔，这就是巴黎钉纹（Clous de Paris）。

![百达翡丽 6119G 巴黎钉纹表圈微距](/images/brands/patek-philippe/study/6119_1.jpg)

## 二、珐琅盘上的颜色与线条 {#pp-enamel}

`5370P-011` 的蓝色来自高温烧制的釉层。沿着 6 点刻度往外找，小字 `EMAIL` 来自法文 `émail`，意思是珐琅。

![百达翡丽 5370P-011 铂金大明火珐琅盘与 EMAIL 印记](/images/brands/patek-philippe/materials/patek-5370p-grand-feu-enamel-email.jpg)

`5231J` 用掐丝珐琅绘制地图。看海洋和陆地交界处，沿海岸线有一圈细细的金边。

![百达翡丽世界时 Ref. 5231J 手工掐丝珐琅地图盘微距特写](/images/brands/patek-philippe/craftsmanship/patek-5231j-cloisonne-enamel-dial.jpg)

<details>
<summary>5231J 地图盘上的海岸线是怎样做出来的？</summary>

工匠用细金线弯出海岸轮廓，再向分隔好的区域填入不同颜色的釉料，分次烧制。

</details>

## 三、背透里的打磨与报时机构 {#pp-repeater}

看 `CHR 29-535 PS` 的夹板。斜向排列的宽条纹叫**日内瓦波纹**，底板上一圈压着一圈的小圆纹叫**圆形粒纹**。沿夹板边缘找抛光倒角，再看红宝石周围的环形沉孔。

![百达翡丽 CHR 29-535 PS 手动双秒追针机芯背透微距实拍](/images/brands/patek-philippe/craftsmanship/patek-chr-29-535-ps-movement-macro.jpg)

切到「机芯修饰」，对照夹板上的宽条纹和底板上的小圆纹。两种盾牌图案见[品牌印记](./#pp-seal)。

<!-- study-compare -->

三问表还要听声音。[5178G-012](https://www.patek.com/en/collection/grand-complications/5178g-012) 用两根大教堂音簧，音锤敲击音簧发出高低两种声音。[听一段三问报时](./functions#pp-chime)

## 四、放大看镶口

[百达翡丽印记](https://www.patek.com/en/manufacture/a-story-of-independence/the-patek-philippe-seal)要求用金属固定宝石。看[5268/200R-010](https://www.patek.com/en/collection/aquanaut/5268-200r-010) 的圆钻圈，找两颗钻石之间的小镶爪。换成[5711/1300A-001](https://static.patek.com/pdf/pressreleases/en/2021_PatekPhilippe_New_Nautilus_Models.pdf#page=3) 的长方钻圈，看相邻钻石怎样在转角处衔接。[对照镶嵌结构码](./reference-guide#pp-gem)

## 五、工艺演示与实物对照 {#lab}

分步看巴黎钉纹、手工倒角和掐丝珐琅怎样形成，再到微距图里找加工留下的痕迹。

<Craft />

### 工艺微距图鉴 {#pp-macro}

<PlateGuide :plates="crafts" title="工艺微距图鉴" />

[壳链打磨与品相评估](/brands/patek-philippe/trade-condition) · [原厂钻圈与后镶核验](/brands/patek-philippe/trade-modifications)

## 六、看局部认工艺 {#pp-lesson-quiz}

<span id="drill"></span>

<TryIt question="客户发来一张 5811 正面照，右上角的亮边突然消失。先请他怎么拍？" :choices="['缓慢倾斜表壳，拍一段视频', '保持同一角度，放大盘面']" :correct="0" why="跟着反光看倒角的宽窄，再看它和拉丝面的交界。" hint="亮边会随入射光改变，试着让光从转角扫过去。" />

<CourseQuiz mode="craftsmanship" />

[下一篇 · 品牌机芯与演变](./movements)
