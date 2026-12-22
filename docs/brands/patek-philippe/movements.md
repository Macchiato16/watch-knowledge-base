<script setup>
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import MovementGuide from '../../.vitepress/theme/components/animations/patek/MovementGuide.vue'
import StopSeconds from '../../.vitepress/theme/components/animations/patek/StopSeconds.vue'
import CourseQuiz from '../../.vitepress/theme/components/animations/patek/CourseQuiz.vue'
</script>

# 百达翡丽品牌机芯与演变

`5811/1G-001` 是腕表型号，`26-330 S C` 是它搭载的机芯型号。要核对具体哪一枚机芯，查出生纸上的[机芯号](./warranty-evolution#pp-fields)。

## 一、从五枚代表机芯认结构 {#pp-calibers}

看自动上链机芯，找摆陀的转轴。`5811` 和 `5990` 的大自动陀绕机芯中心旋转，`5712` 的小摆陀嵌在一侧，叫**珍珠陀**。

图中另外两枚都没有自动陀。手动上链的 [6119G](https://www.patek.com/en/collection/calatrava/6119g-001) 用 `30-255 PS`，右下方能看到摆轮。石英款 [7010/1R](https://www.patek.com/en/collection/nautilus/7010-1r-013) 用 `E 23-250 S C`，找圆形的纽扣电池。

<MovementGuide />

## 二、机芯型号里的数字和字母怎样读？ {#pp-family}

以 `5712` 的 `240 PS IRM C LU` 为例，`240` 是机芯家族，后面的字母对应盘面上的显示。

- 右下的走时小秒盘对应 `PS`。
- 左上的动力储存扇区对应 `IRM`。
- 左下的日期指针和月相分别对应 `C` 和 `LU`。

![百达翡丽 5712/1R-001 的不对称盘面](/images/brands/patek-philippe/study/5712_5.png)

同是珍珠陀，[5740](./nautilus/5740) 的机芯写作 `240 Q`，`Q` 表示万年历。

### 两地时机芯里的 FUS

`5811` 用 `26-330 S C`，中央秒针配日历。[5164G](https://www.patek.com/en/collection/aquanaut/5164g-001) 多一根时针显示另一地时间，机芯型号也多了 `FUS`。

换到 [5990](https://www.patek.com/en/collection/nautilus/5990-1a-011) 的 `CH 28-520 C FUS`，`CH` 提示计时功能，`FUS` 仍表示两地时。

## 三、同一款 5711，为什么会用不同机芯？ {#pp-5711}

`5711` 生产期间换过两次机芯。第一处变化是振频从 3 Hz 提高到 4 Hz，第二处是增加了**停秒**，拉冠到调时档时秒针会停下，方便对时。

| 时期 | 搭载机芯 | 振频 | 拉冠调时 |
| --- | --- | --- | --- |
| 2006 年首发至 2007 年前后 | `315 S C` | 3 Hz | 秒针继续走 |
| 2007 年前后至 2019 年 | `324 S C` | 4 Hz | 秒针继续走 |
| 2019 年前后起陆续换装 | `26-330 S C` | 4 Hz | 停秒 |

### 同时拉冠，比较两只表的秒针 {#lab}

点击「同时启动」，等两根秒针走过几格，再点「拉冠调时」。哪一只搭载了 `26-330 S C`？

<StopSeconds />

## 四、看机芯认表款 {#pp-lesson-quiz}

<span id="drill"></span>

<TryIt question="再来一只 5711，拉到调时档秒针还在走。能据此写成 324 S C 吗？" :choices="['能，和演示中的甲表一样', '还要查夹板上的机芯刻字']" :correct="1" why="315 和 324 拉冠时秒针都继续走。看清机芯型号，再对照振频。" hint="回看 5711 的三代机芯，看看哪几枚拉出表冠后秒针继续走。" />

<CourseQuiz mode="movements" />

<details>
<summary>原厂机芯图鉴与换代资料</summary>

原厂机芯图鉴　[26-330](https://www.patek.com/en/collection/movements/26-330) · [240](https://www.patek.com/en/collection/movements/240) · [CH 28-520](https://www.patek.com/en/collection/movements/28-520) · [30-255](https://www.patek.com/en/collection/movements/30-255) · [E 23-250](https://www.patek.com/en/collection/movements/e23-250)

换代资料　[Hodinkee · Nautilus 5711 三代机芯](https://www.hodinkee.com/articles/a-collectors-guide-to-the-patek-philippe-nautilus-5711)

</details>

[下一篇 · 品牌特色功能](./functions)
