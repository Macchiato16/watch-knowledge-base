<script setup>
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
import WorldTime from '../../.vitepress/theme/components/animations/patek/WorldTime.vue'
import ChimeLab from '../../.vitepress/theme/components/animations/patek/ChimeLab.vue'
import PlateGuide from '../../.vitepress/theme/components/animations/patek/PlateGuide.vue'
import { functions } from '../../.vitepress/theme/components/animations/patek/plates'
import PatekCompare from '../../.vitepress/theme/components/animations/patek/PatekCompare.vue'
import PatekSync from '../../.vitepress/theme/components/animations/patek/PatekSync.vue'
</script>

# 百达翡丽品牌特色功能

客户说“蓝盘、带月相的鹦鹉螺”，`5712`、`5726`、`5740` 三款都对得上。接着问一句**“月亮在左下角还是正下方？12 点下面有没有两个并排的小窗口？”**，范围马上就能缩小。

## 一、同样带月相，普通日历、年历和万年历怎么分？ {#pp-calendar}

- **5712 月相动储**　月亮偏左下，外圈是指针日历。左上角的扇形刻度显示剩余动力。碰到小月，月底要手动调日期。
- **5726 年历月相**　12 点下方并排显示星期和月份，6 点位月亮下方另开日期窗。机芯能区分 30 天和 31 天的月份。保持走时的情况下，每年二月底转入三月时调一次。
- **5740 超薄万年历**　左、右、下三盘对称排布。右盘外圈读月份，内圈读四年周期，平年 2 月 28 日的下一天是 3 月 1 日，闰年还会走到 2 月 29 日。

先对照「月相位置」，再放大看三款表的日期分别从哪里读。

<span id="lab"></span>

<PatekCompare topic="moon" hint="点图放大，沿着月相外圈找 1 到 31 的日期刻度。" />

### 月底跳历实操

先选「四月底」，点「推进一天」，看哪一款需要校正。再试平年和闰年的二月底，留意 2 月 28 日的下一天是几号。

<PatekSync topic="moon" mode="calendar" calendar-hint="四月底先看 5712，二月底再看 5726。点「校正」把各款的日期调到同一天。" />

**换个系列再认一次。** [手雷 5261R](/brands/patek-philippe/aquanaut/5261#pp-dial) 把月相移到了 12 点位，9 点读月份，3 点读星期，6 点开日期窗。它和 5726 一样，都是年历。

## 二、旅行时间（Travel Time）与世界时（World Time） {#pp-travel}

### 1. 两地时看两根时针

拿 [5164G](/brands/patek-philippe/aquanaut/5164#pp-operation) 举例。实心时针指当地时间（`LOCAL`），镂空时针指家乡时间（`HOME`）。两地时针重合时，镂空针会藏在实心针下方。分辨上午和下午，再看 LOCAL、HOME 昼夜窗。

再看壳侧和日期。`5164` 左侧有上下两枚快调键，日期在 6 点。`5269` 靠表冠调时，左侧光洁。`5990` 保留左侧快调键，把日期挪到 12 点，给下方的计时盘腾出位置。

对照三款正面，先找时针，再看左侧有没有按键。点「操作演示」，把当地时间调过午夜，观察 5164 和 5990 的日期与昼夜窗。

<PatekCompare topic="travel" hint="换到 5990，留意日期从下方移到了哪里。" />

### 2. 世界时看城市环与 24 小时环

![百达翡丽 Ref. 5131R 世界时掐丝珐琅地图盘](/images/brands/patek-philippe/overview/patek-world-time-5131r.jpg)

*Ref. 5131R 外圈排着代表各时区的城市名，往里一圈是带昼夜之分的 24 小时刻度。*

**读法**　先看 12 点对应的城市，中央时、分针指示当地时间。要查另一座城市几点，沿城市名往里找对应的小时数，分钟仍看中央分针。

### 3. 从伦敦把当地时间调到巴黎 {#pp-world}

以 `5231J` 为例，先看外圈的 `LONDON` 和 `PARIS`，再找 10 点位的快调键。切换到「三问」，比一比 `5178G` 左侧的滑杆和这枚快调键有什么区别。

<PlateGuide :plates="functions" title="世界时与三问的壳侧操作部位" />

按表盘上的时区刻度，从伦敦上午 10 点开始，按一次表盘左上角的「＋」。巴黎到了 12 点位，时针顺时针走一小时，城市环和 24 小时环同时逆时针走一格，分针留在原位。再切到北京，从内圈读出伦敦的时间。

<WorldTime />

[原厂资料 · 世界时双环联动](https://static.patek.com/pdf/pressreleases/en/2008_PatekPhilippe_Ref_5131.pdf)

## 三、飞返计时（Flyback）与两地时飞返计时 {#pp-flyback}

看到鹦鹉螺 6 点位有一块大计时盘，先数盘里有几根针。

| 对比部位 | 5980 飞返计时 | 5990 两地时飞返计时 |
| --- | --- | --- |
| 左侧护耳 | 完整一块 | 上下分开，两枚时区快调键 |
| 日期 | 3 点位视窗 | 12 点位指针日历 |
| 6 点计时盘 | 分钟、小时同轴双针 | 一根累计分针，满圈 60 分钟 |
| 中央时针 | 一根 | 实心与镂空两根 |

**飞返快在哪里？** 计时过程中按一下表冠下方的飞返键，中央计时大秒针回到 12 点，随即重新起跑。连续计两段时间，省去了先停、再归零、再启动的分步操作。

打开 [5990 整表联动](/brands/patek-philippe/nautilus/5990#pp-practice)，先用右上键启动计时，等中央计时秒针走过几格，再按右下键飞返。保持计时运行，试试左侧的时区快调键。

[5980 / 5990 看图对比与同步计时](/brands/patek-philippe/comparisons/nautilus-5980-5990#pp-sync) · [飞返计时原理](/general/functions/complications/flyback-chronograph#animation)

## 四、三问（Minute Repeater）怎么听？ {#pp-chime}

百达翡丽的三问表，表壳侧面常能找到一根长条形的报时滑杆。启动报时后，依次听**时、刻、分**三段。

以 **10 点 37 分** 为例，先听到 10 声低音报时，再听到两组高低双音报两刻（30 分钟），最后 7 声高音报余下的 7 分钟。把三段加起来，就是盘面上的时间。

点 `5178G` 机芯图左侧的「推」，跟着高低音数一遍。再选 `03:15`，听报刻之后还有没有余分。最后切到「听音猜时间」，听完再揭晓。

<ChimeLab />

[听三问报时与读数练习](/general/functions/grand-complications/minute-repeater) · [百达翡丽三问的声学与机芯打磨](/brands/patek-philippe/craftsmanship#pp-repeater)

## 五、看盘读数与听音练习 {#pp-lesson-quiz}

<span id="drill"></span>

<CourseQuiz mode="functions" />
