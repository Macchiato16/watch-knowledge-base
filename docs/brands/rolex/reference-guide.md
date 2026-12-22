<script setup>
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import RolexBasics from '../../.vitepress/theme/components/animations/rolex/RolexBasics.vue'
import RolexReferenceExplorer from '../../.vitepress/theme/components/animations/RolexReferenceExplorer.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
</script>

# 劳力士型号与编码解读

同是蓝黑圈的格林尼治型 II，配五珠带的和配蚝式带的，前面都写 `126710BLNR`。要把这两种配置分开，还要读到短横线后面。

## 一、从表头读到配置尾码

<ReferenceKey />

六位数字连起来读，找到系列和代际。以本课表款为例，末位数字常用来区分壳料。

| 材质 | 六位数的末位 |
| --- | --- |
| 蚝式钢 | `0` |
| 金钢 | `1` 永恒玫瑰金钢、`3` 黄金钢、`4` 白金钢 |
| 18K 金 | `5` 永恒玫瑰金、`8` 黄金、`9` 白色黄金 |
| 铂金 | `6` |

数字后面有字母时，常能从中读出外圈配色。

| 后缀 | 外圈 | 上手记忆 |
| --- | --- | --- |
| LN / LV | 黑 / 绿 | 黑水鬼、绿水鬼 |
| BLRO / BLNR | 蓝红 / 蓝黑 | 百事圈、国米圈 |
| GRNR / CHNR | 灰黑 / 棕黑 | 皮蛋圈、沙士圈 |
| VTNR | 绿黑 | 126720 的表冠在左边 |
| RBOW | 彩虹宝石圈 | 沿圈看颜色排列和镶口 |

## 二、同一处变化，编号怎样改？

- **换外圈**　同是有历潜航者，黑圈写作 `126610LN`，绿圈写作 `126610LV`。
- **换金属**　棕黑圈的 `126711CHNR` 是间金，`126715CHNR` 是全永恒玫瑰金。变化在六位数字的末位。
- **换表带**　蓝黑圈 `126710BLNR-0002` 配五珠带，`-0003` 配蚝式带。

<VisualCompare :study="{
  title: '两只蓝黑圈，尾码差在哪？',
  note: '从 6 点往下，数一排链节横向分成了几段。',
  folder: '',
  fixedPair: true,
  items: [
    ['纪念型', '126710BLNR-0002', '/images/brands/rolex/gmt-master-ii/126710blnr-0002.jpg', '中间三排细链节。', 50, 76, 2.35],
    ['蚝式', '126710BLNR-0003', '/images/brands/rolex/training/126710blnr-0003.jpg', '中间一排宽链节。', 50, 76, 2.35],
  ],
}" />

## 三、盲猜禁区

**尾码没有统一的颜色含义。** 在钢迪 `126500LN` 上，`-0001` 和 `-0002` 区分白盘和黑盘。在前面的蓝黑圈例子里，变的却是表带。

**旧款不能靠补零换成新编号。** 黑圈潜航者 `16610`、`116610LN` 和 `126610LN` 分属不同代际，表耳轮廓、圈面材料和机芯都值得对照。

### 查配置与比编号 {#lab}

输入 `126710`，切到「比编号」对照两只蓝黑圈，点尾码看表带。换到「补全编号」试一次。

<Decoder />

<details>
<summary>六位编号与字母后缀速查</summary>

<ClientOnly>
  <RolexReferenceExplorer />
</ClientOnly>

</details>

[查看原厂资料](https://www.rolex.com/watches/gmt-master-ii/m126710blnr-0003)

## 看图读型号 {#drill}

<Practice />

### 两张图里选一张 {#rolex-basics}

<RolexBasics chapter="reference-guide" />

[下一篇 · 品牌材质](./materials)
