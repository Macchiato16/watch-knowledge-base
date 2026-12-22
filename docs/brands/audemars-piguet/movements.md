<script setup>
import Mechanisms from '../../.vitepress/theme/components/course/Mechanisms.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import LessonPhotos from '../../.vitepress/theme/components/course/LessonPhotos.vue'
</script>

# 爱彼机芯与演变

看中央指针能认出双针或大三针，翻到机芯一面才容易分清同一款式的两代机芯。以 Jumbo 为例，`15202` 和 `16202` 都只有时、分两针，机芯却从 2121 换成了 7121。

## 一、从双针到双摆轮

| 型号 | 机芯 | 辨认要点 |
| --- | --- | --- |
| 15202 / 16202 | 2121 / 7121 | 同是薄型自动双针日历，查摆陀与夹板结构 |
| 15500 / 15510 | 4302 | 中央大秒针，机芯相同仍要核对盘面与链带 |
| 15550 / 15551 | 5900 | 37 mm，另看钻圈配置 |
| 77350 / 77451 | 5800 | 34 mm，翻到背透看自动陀 |
| 67650 | 2713 | 33 mm 石英双针 |
| 15407 / 15416 | 3132 | 两只摆轮安装在同一轴线上 |

在 `16202` 上，新机芯增加了日期快调。双针说的是显示，双摆轮说的是调速结构。看 `15407`，两只摆轮位于盘面左下方。

## 二、计时款的机芯怎样换代？

`26331` 用 2385，计时结束后要先停止再归零。`26239` 和 `26240` 用 4401，增加了飞返计时。换到离岸型 `26238`，它用 4404，读数时要重新找常走秒和累计盘。

## 三、同一枚机芯，摆陀也有区别

`15500` 与 `15510` 都用 4302。2022 年的部分五十周年款在摆陀上做出镂空的数字 50，辨认这一版时要看背面。

<LessonPhotos :items="[
    ['/images/brands/audemars-piguet/craftsmanship/ap-50th-anniversary-rotor-caseback.jpg', '15550ST · 五十周年纪念摆陀'],
]" />

### 对照实表与机芯 {#lab}

选择 15202 和 16202，比较两代摆陀和夹板。换到 26240，找背透里的计时机构。

<Mechanisms />

[查看原厂资料](https://www.audemarspiguet.com/us/en/watch/royal-oak-jumbo)

## 看机芯认表款 {#drill}

<Practice />

[下一篇 · 特色功能](./functions)
