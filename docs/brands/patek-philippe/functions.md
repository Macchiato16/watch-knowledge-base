<script setup>
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import WorldTime from '../../.vitepress/theme/components/animations/patek/WorldTime.vue'
import ChimeLab from '../../.vitepress/theme/components/animations/patek/ChimeLab.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { functions } from '../../.vitepress/theme/components/animations/patek/plates'
import PatekCompare from '../../.vitepress/theme/components/animations/patek/PatekCompare.vue'
import PatekSync from '../../.vitepress/theme/components/animations/patek/PatekSync.vue'
</script>

# 百达翡丽品牌特色功能

从盘面上的日期窗和时针，到壳侧的按钮和滑杆，这一课看四类功能，分别是日历、旅行时间、飞返计时和三问报时。

## 一、同样带月相，日历怎么分？ {#pp-calendar}

月相显示月亮的盈亏。分辨这三款鹦鹉螺，要看日期显示在哪里，月底又怎样换日。

- **5712 普通日历**　左下方的月相外圈有日期指针。4 月 30 日过后会走到 31 日，要手动调到 1 日。
- **5726 年历**　12 点下方并排显示星期和月份，6 点月相下方开日期窗。能分清大小月，4 月底会跳到 5 月 1 日，二月底需要校正。
- **5740 万年历**　6 点月相外圈用指针指日期。右侧小盘外圈读月份，内圈读四年周期，机芯能区分平年和闰年的二月。

<span id="lab"></span>

<PatekCompare topic="moon" hint="点图放大，找出哪一只用窗口显示日期。" />

### 月底跳历实操

比较四月底和二月底，看看哪只表需要手动校正。

<PatekSync topic="moon" mode="calendar" start-in-april calendar-hint="日期没跟上时，点「校正」。" />

## 二、两地时与世界时 {#pp-travel}

### 两地时看两根时针

[5164G](/brands/patek-philippe/aquanaut/5164#pp-operation) 的实心时针指当地时间，镂空时针指家乡时间。两针重合时，镂空针会藏在下面。`LOCAL` 和 `HOME` 两扇小窗分别显示两地的昼夜。

`5164` 和 `5990` 都能用左侧按键快调当地时间。跨过午夜，日期跟着当地时间变，家乡时间保持不变。`5269` 则用表冠调时。

<PatekCompare topic="travel" hint="换到 5990，留意日期从下方移到了哪里。" />

### 世界时看城市环与 24 小时环 {#pp-world}

中央指针显示 12 点位置那座城市的时间。想知道另一座城市几点，沿城市名向内读 24 小时环。

![百达翡丽 Ref. 5131R 世界时掐丝珐琅地图盘](/images/brands/patek-philippe/overview/patek-world-time-5131r.jpg)

在 `5231J` 上找到快调键。假设伦敦是上午 10 点，按一次把巴黎转到上方，时针前进到 11 点，分针不动。沿伦敦往里看，仍是 10 点。

<PlateGuide :plates="functions.slice(0, 1)" title="世界时快调键" />

<WorldTime />

[原厂资料 · 世界时双环联动](https://static.patek.com/pdf/pressreleases/en/2008_PatekPhilippe_Ref_5131.pdf)

## 三、飞返计时 {#pp-flyback}

计时过程中按下飞返键，计时秒针归零，随即开始下一段计时。`5980` 和 `5990` 都能飞返，`5990` 还多了两地时，日期移到 12 点的指针盘。

打开[5990 整表联动](/brands/patek-philippe/nautilus/5990#pp-practice)，按右上键启动，等中央计时秒针走过几格，再按右下键飞返。

[5980 / 5990 看图对比与同步计时](/brands/patek-philippe/comparisons/nautilus-5980-5990#pp-sync) · [飞返计时原理](/general/functions/complications/flyback-chronograph#animation)

## 四、三问报时怎么听？ {#pp-chime}

低音报整点，一组高低双音报一刻（15 分钟），最后的单独高音报余下的分钟。刚好整刻时，报完刻就结束。

<details>
<summary>从报时声还原时间，怎样把刻数换成分钟？</summary>

听到 5 声低音、2 组双音和 4 声高音。两刻是 30 分钟，加上 4 分钟，就是 **5 点 34 分**。

</details>

看 `5178G` 左侧的长滑杆。在演示里推动滑杆，跟着机芯图数一遍，再试「听音猜时间」。

<PlateGuide :plates="functions.slice(1)" title="三问报时滑杆" />

<ChimeLab />

## 五、看盘读数与听音练习 {#pp-lesson-quiz}

<span id="drill"></span>

<TryIt question="5712、5726 和 5740 都在正常走时。6 月 30 日过后，哪一只需要手动校正日期？" :choices="['只有 5712', '5712 和 5726', '三只都要']" :correct="0" why="六月和四月一样有 30 天。年历和万年历都能认出小月。" hint="想一想四月底，年历能分出 30 天和 31 天，二月底才需要帮它一把。" />

<CourseQuiz mode="functions" />

[下一篇 · 表带与表扣](./clasps)
