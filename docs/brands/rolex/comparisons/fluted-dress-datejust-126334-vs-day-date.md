<script setup>
import { ref } from 'vue'
import RolexCompare from '../../../.vitepress/theme/components/animations/rolex/RolexCompare.vue'
import RolexPractice from '../../../.vitepress/theme/components/animations/rolex/RolexPractice.vue'
import RolexLab from '../../../.vitepress/theme/components/animations/rolex/RolexLab.vue'
const selection = ref()
</script>

# 三角坑纹圈 · 日志型与星期日历型

同样有三角坑纹和日期放大镜，先暂时忽略金属颜色。在 12 点找一扇能拼出完整星期的弧形窗。

## 看图找差异 {#rolex-compare}

日志型的 12 点是皇冠标志。两枚星期日历型的弧窗横跨上方。再放大表链，数一排有三节还是五节。

<RolexCompare v-model:selection="selection" topic="dress" />

## 对照速查

| 对比维度 | 126334 | 128238 | 228238 |
| --- | --- | --- | --- |
| 表径 | 41 mm | 36 mm | 40 mm |
| 12 点 | 皇冠标志 | 星期窗 | 星期窗 |
| 3 点 | 日期 | 日期 | 日期 |
| 图中表链 | 五珠链 | 元首链 | 元首链 |
| 用料 | 钢壳，白色黄金外圈 | 黄金 | 黄金 |
| 机芯 | 3235 | 3255 | 3255 |

**日志型也有三排蚝式链。** 三排链节并非元首链专属，要看链节弧度和上方星期窗。表扣和表带也可能经过更换。

劳力士官方资料　[星期日历型操作手册](https://content.rolex.com/dam/media/user-guides/day-date/rolex_day-date_in.pdf)

## 动手验证 {#rolex-demo}

将 126334 与任一星期日历型并排。先点「快调星期」，再推进到午夜，观察两枚表各自改变的窗口。

<RolexLab v-model:selection="selection" topic="dress" />

## 看图练习 {#rolex-quiz}

<RolexPractice topic="dress" />

## 继续学习

- [126334 实物图鉴与操作](/brands/rolex/datejust/126334#rolex-dial)
- [128238 实物图鉴与操作](/brands/rolex/day-date/128238#rolex-dial)
- [228238 实物图鉴与操作](/brands/rolex/day-date/228238#rolex-dial)
- [128238 / 228238 · 星期日历型 36 与 40](/brands/rolex/comparisons/day-date-128238-vs-228238)
- [返回 24 款定位器](/brands/rolex/comparisons/#rolex-filter) · [全系列练习](/brands/rolex/comparisons/#rolex-quiz)
