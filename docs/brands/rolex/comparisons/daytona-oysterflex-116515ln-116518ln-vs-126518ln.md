<script setup>
import { ref } from 'vue'
import RolexCompare from '../../../.vitepress/theme/components/animations/rolex/RolexCompare.vue'
import RolexPractice from '../../../.vitepress/theme/components/animations/rolex/RolexPractice.vue'
import RolexLab from '../../../.vitepress/theme/components/animations/rolex/RolexLab.vue'
const selection = ref()
</script>

# 胶带迪 · 金色、端件与外圈

三款都可能配黑色 Oysterflex。先看表耳间的金属端件，再找陶瓷外缘。

## 看图找差异 {#rolex-compare}

把两枚黄金款并排，比较黑陶圈外有没有细金边。再换入 116515LN，沿表耳观察暖粉色与黄色金属的差异。

<RolexCompare v-model:selection="selection" topic="flex" />

## 对照速查

| 对比维度 | 116518LN | 126518LN | 116515LN |
| --- | --- | --- | --- |
| 图中表壳 | 黄金 | 黄金 | 永恒玫瑰金 |
| 黑陶圈 | 无细金边 | 有细金边 | 无细金边 |
| 代表盘面 | 香槟盘黑眼 | 金色盘黑眼 | 陨石纹盘 |
| 机芯 | 4130 | 4131 | 4130 |
| 表带 | Oysterflex | Oysterflex | 图中 Oysterflex，早期也有皮带 |

**不能用一条黑色表带断代。** 早期 116515LN 可配鳄鱼皮带。进单表图鉴切到「皮带」，观察纹理和端件。Oysterflex 的外层包覆弹性材料，内有金属片。

劳力士官方资料　[迪通拿操作手册](https://content.rolex.com/dam/media/user-guides/cosmograph-daytona/rolex_cosmograph-daytona_en_us.pdf)

## 动手验证 {#rolex-demo}

先找旋紧式计时按把。启动后快进 75 秒，3 点累计针应前进一格。余下的秒数在中央读。

<RolexLab v-model:selection="selection" topic="flex" />

## 看图练习 {#rolex-quiz}

<RolexPractice topic="flex" />

## 继续学习

- [116518LN 实物图鉴与操作](/brands/rolex/daytona/116518ln#rolex-dial)
- [126518LN 实物图鉴与操作](/brands/rolex/daytona/126518ln#rolex-dial)
- [116515LN 实物图鉴与操作](/brands/rolex/daytona/116515ln#rolex-dial)
- [返回 24 款定位器](/brands/rolex/comparisons/#rolex-filter) · [全系列练习](/brands/rolex/comparisons/#rolex-quiz)
