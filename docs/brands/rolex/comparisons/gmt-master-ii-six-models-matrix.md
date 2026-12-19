<script setup>
import { ref } from 'vue'
import RolexCompare from '../../../.vitepress/theme/components/animations/rolex/RolexCompare.vue'
import RolexPractice from '../../../.vitepress/theme/components/animations/rolex/RolexPractice.vue'
import RolexLab from '../../../.vitepress/theme/components/animations/rolex/RolexLab.vue'
const selection = ref()
</script>

# GMT-Master II · 六款圈色、表冠与表链

先看外圈下半部的颜色，再看箭头针、日期和表冠。遇到两款棕黑圈，最后看链带最外侧一排。

## 看图找差异 {#rolex-compare}

手机上先选两款，下方的操作演示会同步切换。用「双色表圈」区分百事、国米与皮蛋，再切「表冠方向」找到雪碧。棕黑圈要切「表链与表耳」继续核对。

<RolexCompare v-model:selection="selection" topic="gmt" />

## 对照速查

| 对比维度 | 126710BLRO | 126710BLNR | 126710GRNR | 126720VTNR | 126711CHNR | 126715CHNR |
| --- | --- | --- | --- | --- | --- | --- |
| 俗称 | 百事 | 国米 | 皮蛋 | 雪碧 | 间金沙士 | 全金沙士 |
| 上半圈 | 蓝 | 黑 | 黑 | 黑 | 黑 | 黑 |
| 下半圈 | 红 | 蓝 | 灰 | 绿 | 棕 | 棕 |
| 箭头针 | 红 | 蓝 | 绿 | 绿 | 玫瑰金色 | 玫瑰金色 |
| 冠与日期 | 右 | 右 | 右 | 左 | 右 | 右 |
| 图中表链 | 钢五珠 | 钢五珠 | 钢五珠 | 钢三排 | 双色三排 | 全金三排 |
| 机芯 | 3285 | 3285 | 3285 | 3285 | 3285 | 3285 |

**表带配置可能随尾码变化。** 前四款均有三排或五珠版本。看到左冠时，先检查文字方向，排除照片左右翻转。表圈颜色和箭头针也不能单独证明零件原装。

劳力士官方资料　[格林尼治型 II 操作手册](https://content.rolex.com/dam/media/user-guides/gmt-master-ii/rolex_gmt-master-ii_en.pdf)

## 动手验证 {#rolex-demo}

选一枚右冠款和 126720VTNR。当地时间从 23:20 加一小时，观察两边日期窗。再给外圈加一小时，注意箭头针本身仍停在原位。

<RolexLab v-model:selection="selection" topic="gmt" />

## 看图练习 {#rolex-quiz}

<RolexPractice topic="gmt" />

## 继续学习

- [126710BLRO 实物图鉴与操作](/brands/rolex/gmt-master-ii/126710blro#rolex-dial)
- [126710BLNR 实物图鉴与操作](/brands/rolex/gmt-master-ii/126710blnr#rolex-dial)
- [126710GRNR 实物图鉴与操作](/brands/rolex/gmt-master-ii/126710grnr#rolex-dial)
- [126720VTNR 实物图鉴与操作](/brands/rolex/gmt-master-ii/126720vtnr#rolex-dial)
- [126711CHNR 实物图鉴与操作](/brands/rolex/gmt-master-ii/126711chnr#rolex-dial)
- [126715CHNR 实物图鉴与操作](/brands/rolex/gmt-master-ii/126715chnr#rolex-dial)
- [旋转外圈 · 潜航者、格林尼治与游艇](/brands/rolex/comparisons/rotating-bezel-submariner-vs-gmt-vs-yacht-master)
- [沙士圈 · 间金与全金](/brands/rolex/comparisons/gmt-126711chnr-126715chnr)
- [返回 24 款定位器](/brands/rolex/comparisons/#rolex-filter) · [全系列练习](/brands/rolex/comparisons/#rolex-quiz)
