<script setup>
import { ref } from 'vue'
import RolexCompare from '../../../.vitepress/theme/components/animations/rolex/RolexCompare.vue'
import RolexPractice from '../../../.vitepress/theme/components/animations/rolex/RolexPractice.vue'
import RolexLab from '../../../.vitepress/theme/components/animations/rolex/RolexLab.vue'
const selection = ref()
</script>

# 旋转外圈 · 潜航者、格林尼治与游艇

先读外圈的数字。连续的 2、4、6 是 24 小时圈。若看到 10、20、30，继续找夜光珠和浮雕。

## 看图找差异 {#rolex-compare}

先把黑水鬼与百事圈放在一起看指针，再把右侧换成游艇名仕，看外圈表面。最后换入绿圈潜航者，排除颜色干扰。

<RolexCompare v-model:selection="selection" topic="rotating" />

## 对照速查

| 对比维度 | 126610LN | 126710BLRO | 126655 | 126610LV |
| --- | --- | --- | --- | --- |
| 用途 | 分钟计时 | 时区读数 | 分钟计时 | 分钟计时 |
| 圈面 | 黑色凹刻 | 红蓝双色 | 哑光浮雕 | 绿色凹刻 |
| 方向 | 单向 | 双向 | 双向 | 单向 |
| 中央指针 | 三针 | 另有箭头针 | 三针 | 三针 |
| 机芯 | 3235 | 3285 | 3235 | 3235 |

**三角形都是起点，配合的指针不同。** 分钟圈对分针，24 小时圈对箭头针。GMT 的外圈回正后才按基准时区读数。

劳力士官方资料　[潜航者日历型](https://www.rolex.com/watches/submariner/m126610ln-0001) · [格林尼治型 II 操作手册](https://content.rolex.com/dam/media/user-guides/gmt-master-ii/rolex_gmt-master-ii_en.pdf) · [游艇名仕型 40](https://www.rolex.com/en-us/watches/yacht-master/m126655-0002)

## 动手验证 {#rolex-demo}

先对齐潜航者的零位，推进 5 分钟。再给 GMT 外圈加一小时，比较哪枚表的读数发生了变化。把 GMT 换成游艇名仕，试试顺时针转动。

<RolexLab v-model:selection="selection" topic="rotating" />

## 看图练习 {#rolex-quiz}

<RolexPractice topic="rotating" />

## 继续学习

- [126610LN 实物图鉴与操作](/brands/rolex/submariner/126610ln#rolex-dial)
- [126710BLRO 实物图鉴与操作](/brands/rolex/gmt-master-ii/126710blro#rolex-dial)
- [126655 实物图鉴与操作](/brands/rolex/yacht-master/126655#rolex-dial)
- [126610LV 实物图鉴与操作](/brands/rolex/submariner/126610lv#rolex-dial)
- [126610LN / 126610LV · 黑圈与绿圈](/brands/rolex/comparisons/submariner-126610ln-126610lv)
- [黑色分钟圈 · 潜航者与游艇名仕](/brands/rolex/comparisons/submariner-126610ln-yacht-master-126655)
- [GMT-Master II · 六款圈色、表冠与表链](/brands/rolex/comparisons/gmt-master-ii-six-models-matrix)
- [返回 24 款定位器](/brands/rolex/comparisons/#rolex-filter) · [全系列练习](/brands/rolex/comparisons/#rolex-quiz)
