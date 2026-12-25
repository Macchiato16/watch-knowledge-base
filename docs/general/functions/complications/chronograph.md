<script setup>
import FunctionPractice from '../../../.vitepress/theme/components/animations/functions/FunctionPractice.vue'
import Photo from '../../../.vitepress/theme/components/animations/patek/Photo.vue'
import TryIt from '../../../.vitepress/theme/components/animations/patek/TryIt.vue'
import { chronographs, watches } from '../../../.vitepress/theme/components/animations/functions/chronographs'
</script>

# 计时（Chronograph）

**计时**（英文 **Chronograph**，俗称“**码表**”或“**三眼表**”）是腕表最常见也最受市场欢迎的基础复杂功能之一。与一般只管“现在几点”的腕表不同，计时功能相当于在腕表内部集成了一套**可独立启动、暂停、累计并归零的机械秒表**，用来测量某一段具体流逝的时间（例如运动圈速、烹饪或会议时长）。

---

## 一、盘面与表壳如何一眼识别

日常接触腕表时，只要抓住以下四个视觉特征，就能迅速辨认一只计时腕表：

1. **表冠上下两侧的计时按钮**：
   绝大多数计时表在表壳右侧 3 点钟表冠的上下两侧，各设有一枚按钮：
   - **2 点钟方向按钮**：负责 **启动（Start）** 与 **暂停（Stop）**；
   - **4 点钟方向按钮**：负责 **归零（Reset）**。
   > **提示**：部分强调高防水性能的运动计时表（如劳力士迪通拿）会将两枚计时按钮做成**旋入式锁紧按钮**，使用前需先逆时针旋松，操作完毕后再顺时针拧紧。
2. **中央计时大秒针 vs 常走小秒盘（新人最易混淆！）**：
   - 普通大三针腕表的中央大秒针始终在走动；
   - 而**绝大多数计时腕表的中央细长秒针是「计时秒针」**——在未按下计时按钮时，它会**静止停在 12 点钟位置不动**！
   - 新人验表时千万不要把静止的中央计时秒针误认为“手表坏了不走”。真正持续走动的秒针（**常走小秒针**）通常被安置在某个小副盘内（常见于 6 点位或 9 点位）。
3. **累计计时副盘**：
   表盘上通常会配 1~2 个专门累计分钟与小时的副盘，最常见的是 **30 分钟累计盘** 与 **12 小时累计盘**。部分表款（如百达翡丽 Nautilus 5980）会把 60 分钟与 12 小时累计整合进同一个同轴大副盘中，盘面更显简洁。
4. **外圈或盘缘测速刻度（Tachymeter）**：
   许多计时表会在表圈或表盘最外圈印上 `TACHYMETER`、`UNITS PER HOUR` 或 `BASE` 字样与密集数字（如 400、300、200……60），这是用于配合中央计时秒针测量 1 公里/1 英里平均时速的**测速刻度**，也是运动计时腕表最鲜明的视觉标志之一。

![劳力士宇宙计型迪通拿 Panda 盘面计时布局，清晰可见表冠两侧旋入式计时按钮、陶瓷测速外圈、静止于 12 点的中央计时秒针及三个计时/小秒副盘](/images/general/functions/chronograph/rolex-daytona-panda.jpg)

*图：劳力士宇宙计型迪通拿（熊猫迪），清晰可见表冠两侧旋入式计时按钮、陶瓷测速外圈、静止于 12 点位的中央计时秒针及三个计时/小秒副盘*

---

## 二、常见品牌代表案例

**同样是三个副盘，走时小秒在哪里？** 先看理查米尔。RM 72-01 的小秒盘在左侧，RM 65-01 的在下方。再看迪通拿，找出和它布局相近的那一只。

<VisualCompare :study="chronographs" />

### 五款计时表速查

| 表款与实物 | 副盘怎么读 | 按钮与功能 |
| --- | --- | --- |
| 理查米尔<br>[**RM 72-01**](/brands/richard-mille/72/rm-72-01) <Photo :src="watches.rm72.src" :focus="watches.rm72.crop" label="理查米尔 RM 72-01 正面" /> | 9 点走时小秒。右上 2 点累计 60 分钟，右下 5 点累计 24 小时。 | **飞返计时**。计时中按右下按钮，松开后开始下一段。 |
| 理查米尔<br>[**RM 65-01**](/brands/richard-mille/65/rm-65-01) <Photo :src="watches.rm65.src" :focus="watches.rm65.crop" label="理查米尔 RM 65-01 正面" /> | 6 点走时小秒。3 点累计 30 分钟，9 点累计 12 小时。 | **双秒追针**。左上按钮让追针停下读分段时间，再按一次追上主针。左下按钮用来快速上链。 |
| 劳力士<br>[**迪通拿 126500LN**](/brands/rolex/daytona/126500ln) <Photo :src="watches.daytona.src" :focus="watches.daytona.crop" label="劳力士迪通拿 126500LN 正面" /> | 与 RM 65-01 一样，6 点走时小秒，3 点累计 30 分钟，9 点累计 12 小时。 | **普通计时**。先旋松按钮锁环，右上启停，暂停后按右下归零。 |
| 百达翡丽<br>[**5172G**](https://www.patek.com/en/collection/complications/5172g-001) <Photo :src="watches.pp5172.src" :focus="watches.pp5172.crop" label="百达翡丽 5172G 正面" /> | 9 点走时小秒，3 点累计 30 分钟，没有小时累计盘。 | **手动上链计时**。右侧是圆形泵式按钮，外缘有测速刻度。 |
| 百达翡丽<br>[**鹦鹉螺 5980/60G**](/brands/patek-philippe/nautilus/5980) <Photo :src="watches.pp5980.src" :focus="watches.pp5980.crop" label="百达翡丽鹦鹉螺 5980/60G 正面" /> | 6 点同轴双针累计 60 分钟与 12 小时，3 点开日期窗。 | **飞返计时**。右侧两枚长方形按钮顺着表壳轮廓排列。 |

早期迪通拿也有小秒盘在 9 点的款式。比如 `16520` 搭载的 4030 机芯把 12 小时累计盘放在 6 点，和图中的 `126500LN` 对调了位置。

[对照理查米尔三款计时表，演练飞返与追针](/brands/richard-mille/comparisons/chrono-rm-11-03-vs-72-01-vs-65-01)

::: details 看图练习 · 副盘少，能计的时间就短吗？

<div class="chrono-drill">
  <Photo src="/images/general/functions/chronograph/patek-5172g.jpg" :focus="[30.5, 19.5, 2.65]" label="蓝盘 5172G 双副盘实拍" />
  <Photo src="/images/general/functions/chronograph/patek-5980-nautilus.jpg" :focus="[50, 45, 1.68]" label="玫瑰金 5980R 单副盘实拍" />
</div>

<TryIt question="想记录一场两小时的比赛，哪一只表能直接读出累计小时？" :choices="['左图 · 5172G', '右图 · 5980R']" :correct="1" why="5980R 的单个副盘里有两根针，内圈可以读到 12 小时。" hint="5172G 的左盘是走时小秒，右盘只累计 30 分钟。看看另一只表的 6 点位置。" />

:::

---

## 三、基础操作顺序与重要提醒

使用普通机械计时腕表时，请务必牢记“**先暂停、再归零**”的三步标准顺序：

1. 按下 **2 点位按钮** → 启动计时（中央计时秒针开始走动）；
2. 再次按下 **2 点位按钮** → 暂停计时（读取本次测得的秒、分、小时数据）；
3. **确认已暂停后**，按下 **4 点位按钮** → 所有计时指针瞬跳归零。

<FunctionPractice mode="普通计时" guide="点「启动」，看中央长针走几秒。点「暂停」读出秒数，再点「归零」，观察长针回到哪里。" />

::: warning 切勿在运行中强行归零普通计时表
现代成熟普通计时机芯（如劳力士 Cal. 4130/4131、百达翡丽 Cal. CH 29-535 PS、ETA 7750 等）在走时中普遍设有**防误触锁止杆**（Blocking Lever）物理卡阻归零锤，轻按 4 点位通常按不动；但若在未先按 2 点位暂停的情况下**强行用力死按 4 点位归零按钮**，或面对早期无防误触保护的古董计时机芯，仍极易顶伤锁止/归零杠杆或导致心形凸轮卡死损坏。
:::

- **什么是飞返计时（Flyback）？**
  部分高阶计时表（如上文提到的百达翡丽 5980、理查米尔 RM 72-01）搭载了**飞返功能**：在计时秒针走动过程中，**无需先按 2 点位暂停**，直接按下 4 点位按钮，计时指针就会瞬间归零并紧接着自动开始下一段计时，特别适合连续记录多段紧邻的时间。机械原理与常见表款详见 [**飞返计时（Flyback）**](/general/functions/complications/flyback-chronograph) 专题。
- **延伸阅读**：如果希望进一步了解如何同时测量“两件同时开始、先后结束的事件”（例如两位选手的赛跑成绩），可继续阅读「超级复杂功能」栏目中的 [**双秒追针计时（Rattrapante）**](/general/functions/grand-complications/split-seconds) 专题。

<style scoped>
:deep(.study-table .pp-photo) {
  margin: .45em auto 0;
  max-width: 148px;
  background: white;
}
:deep(.study-table .pp-photo:has(img[src*="/richard-mille/"])),
:deep(.visual .photo:has(img[src*="/richard-mille/"])) {
  background: #000;
}
:deep(.study-table .study-body:not(.cards) :is(th, td):first-child) {
  min-width: 148px;
  width: 18%;
}
:deep(.study-table td:first-child) {
  text-align: center;
}
.chrono-drill {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 1em;
}
</style>
