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

上一课读到 `5164G` 机芯型号末尾的 `FUS`，我们知道它能显示两地时间。翻到正面，就能在表盘中央找到分别指示当地时间和家乡时间的两根时针。

如果手里只有照片，可以倒过来认。先找盘面上的指针和窗口，再看壳侧的按键或滑杆。就从三只都带月相的鹦鹉螺开始，看看它们各用什么方式显示日期。

| 功能 | 拿到实物先找哪里 |
| --- | --- |
| 日历与月相 | 找日期窗或日期指针，再找月份和闰年显示 |
| 两地时与世界时 | 看中央有没有第二根时针，外圈有没有城市名 |
| 飞返计时 | 找中央计时秒针、累计计时盘和表冠两侧的按钮 |
| 三问报时 | 找壳侧滑杆，听整点、刻钟和余分 |

## 一、同样带月相，普通日历、年历和万年历怎么分？ {#pp-calendar}

月相显示的是月亮的盈亏。要认清日历的种类，还得看机芯在月底会怎样换日。假设三只表都已经调准，并且一直在走，我们挑两个月底来试。

**4 月 30 日的下一天**　普通日历走完 30 日还会显示 31 日，需要手动调到 1 日。年历和万年历能识别四月只有 30 天，会自己转到 5 月 1 日。

**二月底进入三月**　年历需要在二月底跨入三月时校正。万年历还会区分平年和闰年，平年 2 月 28 日之后进到 3 月 1 日，闰年则多走一天 2 月 29 日。

### 从三只鹦鹉螺的盘面找线索

- **`5712` 普通日历**　月相偏左下，外圈的小指针指日期。左上角的扇形刻度显示剩余动力。
- **`5726` 年历**　12 点下方两扇窗分别显示星期和月份，日期在 6 点月亮下方的小窗里。
- **`5740` 万年历**　月相在 6 点，日期由月相外圈的指针指示。右侧小盘外圈读月份，内圈读四年周期。

如果照片里的月亮在下方正中，先把范围缩到这组里的 `5726` 和 `5740`。接着看日期，开窗显示的是 `5726`，用指针显示的是 `5740`。再看右侧小盘的内圈，核对四年周期的标记。

<span id="lab"></span>

<PatekCompare topic="moon" hint="点图放大。5712 和 5740 沿月相外圈找日期指针，5726 看月亮下方的日期窗。" />

### 月底跳历实操

试着把刚才的判断放到演示里验证。四月底看哪一只需要校正，二月底再比较另外两只。闰年要从 28 日多走一天，才能看到跨月的变化。

<PatekSync topic="moon" mode="calendar" start-in-april calendar-hint="每到月初，找出日期没跟上的表，点「校正」让它跟上当天的日期。" />

### 换到手雷，月相和月份换了位置

[手雷 5261R](/brands/patek-philippe/aquanaut/5261#pp-dial) 把月相移到了 12 点位，9 点读月份，3 点读星期，6 点开日期窗。这款表和 `5726` 都能分清 30 天和 31 天的月份，二月底仍需校正。盘面的布局变了，年历的工作方式相同。 [原厂图解](https://www.patek.com/en/collection/aquanaut/5261r-001)

## 二、旅行时间（Travel Time）与世界时（World Time） {#pp-travel}

旅行时想知道家里几点，用两根时针就能把两地时间放在同一个盘面上。要同时查几座城市的时间，世界时表把城市名和 24 小时刻度排成两圈，顺着城市名就能往里读。

### 1. 两地时看两根时针

拿 [5164G](/brands/patek-philippe/aquanaut/5164#pp-operation) 举例。实心时针指当地时间（`LOCAL`），镂空时针指家乡时间（`HOME`）。两地时针重合时，镂空针会藏在实心针下方。分辨上午和下午，再看 LOCAL、HOME 昼夜窗。

再看壳侧和日期。`5164` 左侧有上下两枚快调键，日期在 6 点。`5269` 靠表冠调时，左侧光洁。`5990` 保留左侧快调键，把日期挪到 12 点，给下方的计时盘腾出位置。

把当地时间从晚上 11 点调到次日零点时，家乡时间可以留在原处。用「操作演示」试一次，`5164` 下方和 `5990` 上方的日期都会跟着当地时间跨日。

<PatekCompare topic="travel" hint="换到 5990，留意日期从下方移到了哪里。" />

### 2. 世界时看城市环与 24 小时环

![百达翡丽 Ref. 5131R 世界时掐丝珐琅地图盘](/images/brands/patek-philippe/overview/patek-world-time-5131r.jpg)

*Ref. 5131R 外圈排着代表各时区的城市名，往里一圈是带昼夜之分的 24 小时刻度。*

**读法**　先看 12 点对应的城市，中央时、分针指示当地时间。要查另一座城市几点，沿城市名往里找对应的小时数，分钟仍看中央分针。

### 3. 从伦敦把当地时间调到巴黎 {#pp-world}

在 `5231J` 上找伦敦（`LONDON`）和巴黎（`PARIS`）。两座城市在环上相邻，按表盘标示相差一小时。10 点位的按钮能同时调节时针、城市环和 24 小时环。

<PlateGuide :plates="functions.slice(0, 1)" title="世界时快调键" />

假设伦敦在 12 点位，中央指针显示上午 10 点。按一次快调键，巴黎转到上方，时针前进到 11 点，分针留在原处。城市环和 24 小时环一起逆时针走一格。这时顺着伦敦往里读，仍然是上午 10 点。

<WorldTime />

[原厂资料 · 世界时双环联动](https://static.patek.com/pdf/pressreleases/en/2008_PatekPhilippe_Ref_5131.pdf)

## 三、飞返计时（Flyback）与两地时飞返计时 {#pp-flyback}

**飞返快在哪里？** 计时过程中按一下表冠下方的飞返键，中央计时大秒针回到 12 点，随即重新起跑。连续计两段时间，省去了先停、再归零、再启动的分步操作。

拿 `5980` 和 `5990` 比，两只都能飞返计时，也都在 6 点放了一块大计时盘。`5990` 又加了两地时，留给日期和计时的地方就有了变化。

| 对比部位 | 5980 飞返计时 | 5990 两地时飞返计时 |
| --- | --- | --- |
| 左侧护耳 | 完整一块 | 上下分开，两枚时区快调键 |
| 日期 | 3 点位视窗 | 12 点位指针日历 |
| 6 点计时盘 | 分钟、小时同轴双针 | 一根累计分针，满圈 60 分钟 |
| 中央时针 | 一根 | 实心与镂空两根 |

在 [5990 整表联动](/brands/patek-philippe/nautilus/5990#pp-practice)里，用右上键启动计时，等中央计时秒针走过几格，再按右下键飞返。保持计时运行，试试左侧的时区快调键。

[5980 / 5990 看图对比与同步计时](/brands/patek-philippe/comparisons/nautilus-5980-5990#pp-sync) · [飞返计时原理](/general/functions/complications/flyback-chronograph#animation)

## 四、三问（Minute Repeater）怎么听？ {#pp-chime}

三问按时、刻、分报时，一刻是 15 分钟。低音报整点，每组高低双音报一刻，最后用单独的高音报剩下的分钟数。如果恰好是 15 分、30 分或 45 分，报完刻就没有余分了。

以 **10 点 37 分** 为例，先听到 10 声低音报时，再听到两组高低双音报两刻（30 分钟），最后 7 声高音报余下的 7 分钟。把三段加起来，就是盘面上的时间。

换到 3 点 15 分，3 声低音加 1 组双音，刚好报完。把这两个时间放在一起听，留意第二段和第三段之间的停顿。

在 `5178G` 的左侧有一根长滑杆，用来启动报时。和前面世界时的短按键比一比，两者的位置接近，形状和用途却不同。

<PlateGuide :plates="functions.slice(1)" title="三问报时滑杆" />

推一下图中的滑杆，跟着机芯图数一遍。熟悉后再试「听音猜时间」。

<ChimeLab />

<details>
<summary>从报时声还原时间，怎样把刻数换成分钟？</summary>

假设听到 5 声低音、两组高低双音，最后是 4 声高音。低音报 5 点，两组双音报两刻，也就是 30 分钟。加上最后的 4 分钟，合起来就是 5 点 34 分。

</details>

[听三问报时与读数练习](/general/functions/grand-complications/minute-repeater) · [百达翡丽三问的声学与机芯打磨](/brands/patek-philippe/craftsmanship#pp-repeater)

## 五、看盘读数与听音练习 {#pp-lesson-quiz}

<span id="drill"></span>

<TryIt question="5712、5726 和 5740 都在正常走时。6 月 30 日过后，哪一只需要手动校正日期？" :choices="['只有 5712', '5712 和 5726', '三只都要']" :correct="0" why="六月和四月一样有 30 天。年历和万年历都能认出小月。" hint="想一想四月底，年历能分出 30 天和 31 天，二月底才需要帮它一把。" />

<CourseQuiz mode="functions" />
