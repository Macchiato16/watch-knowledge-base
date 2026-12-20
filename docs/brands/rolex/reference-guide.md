<script setup>
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import RolexBasics from '../../.vitepress/theme/components/animations/rolex/RolexBasics.vue'
import RolexReferenceExplorer from '../../.vitepress/theme/components/animations/RolexReferenceExplorer.vue'
</script>

# 劳力士型号与编码解读

`126710BLRO-0001` 可以先读成三段。`126710` 找表头，`BLRO` 看蓝红圈，`-0001` 再查这组配置的表带。

## 查配置与比编号 {#lab}

试着输入「126710」，再切到「比编号」。点配置尾码，放大两只国米圈的表带连接处。

<Decoder />

<details>
<summary>六位编号与字母后缀速查</summary>

<ClientOnly>
  <RolexReferenceExplorer />
</ClientOnly>

</details>

<!-- study-compare -->

## 一、先把六位数字读完整

| 同组对照 | 相同处 | 哪段变了 |
| --- | --- | --- |
| 116500LN / 126500LN | 黑陶瓷圈钢迪 | 前两位换代，查金属包边、盘面和机芯 |
| 126610LN / 126610LV | 有历钢款潜航者 | LN 黑圈，LV 绿圈 |
| 126710BLNR / 126710BLRO | 钢款格林尼治 II | 蓝黑圈和蓝红圈 |
| 126711CHNR / 126715CHNR | 棕黑圈 | 六位数末位 1 和 5 对应间金与全玫瑰金 |

## 二、数字末位与圈色分开读

本组常见 `0` 钢、`1` 钢与永恒玫瑰金、`4` 白金钢、`5` 永恒玫瑰金、`6` 铂金、`8` 黄金、`9` 白色黄金。先锁定六位表头，再查该款的外圈。以 126334 和 126610 为例，倒数第二位要放回各自的系列里看。

| 后缀 | 外圈 | 上手记忆 |
| --- | --- | --- |
| LN / LV | 黑 / 绿 | 黑水鬼、绿水鬼 |
| BLRO / BLNR | 蓝红 / 蓝黑 | 百事圈、国米圈 |
| GRNR / CHNR | 灰黑 / 棕黑 | 皮蛋圈、沙士圈 |
| VTNR | 绿黑 | 126720 的表冠在左边 |
| RBOW | 彩虹宝石圈 | 沿圈看颜色排列和镶口 |

## 三、同一个表头为什么还要找尾码？

`126710BLNR-0002` 配五珠带，`-0003` 配蚝式带。换到 `126500LN`，`-0001` 和 `-0002` 要对照白盘和黑盘。收到只有表头型号的保卡，再请客户提供白色吊牌、购货资料和实物正面。

<details>
<summary>进阶 · 旧款四、五位数到六位数怎样比？</summary>

老款先抄原样，再查当年目录。以潜航者为例，`16610`、`116610LN` 与 `126610LN` 都有黑色外圈，分别对照字圈材料、表耳轮廓、表带与机芯。不要在老编号前补零。

| 看哪组数字 | 对照样本 | 从实物怎样继续缩小范围 |
| --- | --- | --- |
| 1165 / 1265 | 116500LN 与 126500LN | 外圈金属边、表耳和机芯代际 |
| 128 / 228 | 128238 与 228238 | 36 mm 与 40 mm |
| 12633 | 126334 | 41 mm 日志型，继续查盘色与蚝式或纪念型带 |
| 12671 / 12672 | 126710BLRO 与 126720VTNR | 表冠左右和日期窗位置 |
| 12665 | 126655 | 浮雕陶瓷圈、永恒玫瑰金与 Oysterflex |

`116518LN` 与 `116508` 同是黄金迪通拿。先对照胶带端件、陶瓷圈与全金链带的差别。再看同为胶带款的 `126518LN`，区分绿松石蓝漆面、金色和黑盘配置。

</details>

[查看原厂资料](https://www.rolex.com/watches/gmt-master-ii/m126710blnr-0003)

<details>
<summary>展开实物图册 · 7 张</summary>

![劳力士新款熊猫迪 126500LN 金属包边陶瓷圈实拍](/images/general/materials/ceramic/rolex-daytona-126500ln-ceramic.jpg)

![劳力士 18K 黄金星期日历型 40 228238-0004 官图](/images/brands/rolex/day-date/rolex-day-date-228238-0004.jpg)

![劳力士日志型 41 126334-0028 白色黄金钢三角坑纹圈官图](/images/brands/rolex/dj-sub-ym/m126334-0028.jpg)

![劳力士 41mm 潜航者型黑水鬼 126610LN 实拍](/images/general/materials/steel/rolex-submariner-126610ln-steel.jpg)

![劳力士格林尼治型 II 百事圈 BLRO 实拍](/images/general/functions/dual-time/rolex-gmt-master-ii-blro.jpg)

![劳力士黄金绿盘迪通拿 116508-0013 实拍](/images/general/materials/yellow-gold/rolex-daytona-116508-green-gold.jpg)

![劳力士白金胶带陨石盘迪通拿 126519LN 与永恒玫瑰金 126515LN 实拍](/images/general/materials/white-gold/rolex-daytona-126519ln-meteorite.jpg)

</details>

## 本章练习 {#drill}

<Practice />

### 两张图里选一张 {#rolex-basics}

<RolexBasics chapter="reference-guide" />

[下一篇 · 品牌材质](./materials)
