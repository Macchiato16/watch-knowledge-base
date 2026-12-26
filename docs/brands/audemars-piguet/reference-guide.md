---
lessonGoals: 掌握爱彼三点四段式完整型号编码结构，精通 12 类壳料代码、四类外观修饰码、链带/胶皮带密码与二手报价四大防坑特例
---

<script setup>
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
import ApCodeGuide from '../../.vitepress/theme/components/animations/audemars-piguet/ApCodeGuide.vue'
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import LessonPhotos from '../../.vitepress/theme/components/course/LessonPhotos.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
</script>

# 爱彼型号与编码解读

在爱彼的二手收售现场，**漏看第三段表带码、把表圈 `.ZZ` 钻圈码与材质码混记，或者拿末尾两位 `.01/.06/.07` 硬猜盘色**，极易造成数万至数十万元的报价事故。更关键的是——和百达翡丽出生纸会印出完整尾码不同，**爱彼现代深绿电子保卡背面只印 `Royal Oak` 等系列泛称，绝不印出完整四段型号！** 所以收表师必须亲自把实表表头、表圈工艺、链带版本与盘面全部转译成准确的完整编码，再核对官方资料与吊牌/发票。

本篇按「**先立四段式编码总框架 → 逐段精讲材质码 / 外观码 / 表带码 → 避开二手四大高频错价陷阱 → 全目录解码台与看图实测**」推进。

---

## 一、先立全局：三点四段式完整编号结构

爱彼现代腕表的完整参考编号用 **3 个圆点** 切分成 **4 个独立段落**：**`表款＋表壳材质` . `外观/表圈修饰` . `链带/表带配置` . `具体版本流水尾码`**。先看主力钢王 `15510ST.OO.1320ST.01` 的逐段拆解：

<ReferenceKey />

### 拆号前先记住三条底层规律

1. **表壳材质推不出表带配置**：第一段末尾的材质字母只锁死**表壳**；第三段才锁死原厂配的是金属链带、陶瓷链带、鳄鱼皮带还是橡胶带。例如同样是玫瑰金表头 `15510OR`，配 `1320OR`（全金链带）与配 `D315CR`（鳄鱼皮带）的二手价差极大。
2. **第一段与第三段常联动换材**：对比两只 39 mm Jumbo——全精钢 `16202ST.OO.1240ST.02` 表头和链带同写 `ST`；钛＋BMG 复合款 `16202XT.OO.1240XT.01` 则从表头到链带同步写成 `XT`。
3. **第四段两位尾码绝不可盲猜**：最后两位（`.01`、`.02`、`.06`、`.07`）只是同一型号底下的流水配置码，**既不代表年份，也没有跨型号固定的盘色对应**；另须注意少数现代官方型号末尾还可能附带第五段后缀（如 `77350CE.OO.1266CE.01.A`），建档时应完整照抄。

<VisualCompare :study="{
  title: '第一段与第三段联动示例：16202ST（全精钢）vs 16202XT（钛＋BMG）',
  note: '同为 39 mm Jumbo 1240 超薄链带体系，表头材质字母与第三段链带后缀同步由 ST 变为 XT。',
  folder: '',
  fixedPair: true,
  items: [
    ['全精钢', '16202ST.OO.1240ST.02', '/images/brands/audemars-piguet/royal-oak/ap-16202st-oo-1240st-02.jpg', '第一段 ST ＋ 第三段 1240ST，壳圈与链带全为 316L 精钢。', 50, 78, 1.8],
    ['钛＋BMG', '16202XT.OO.1240XT.01', '/images/brands/audemars-piguet/materials/ap-16202xt-titanium-bmg.jpg', '第一段 XT ＋ 第三段 1240XT，中壳/主节五级钛配镜面 BMG 圈口与连接粒。', 50, 78, 1.8],
  ],
}" />

---

## 二、第一段精讲：五位基础号 ＋ 12 大表壳材质字母

前 5 位数字锁定**系列、尺寸与核心功能世代**（例如 `15202 → 16202` 对应 Jumbo 换代，`15500 → 15510` 对应 41 mm 大三针换代，`26331 → 26239 → 26240` 对应 41 mm 计时三代）；紧跟数字的 **2 位大写字母** 直接锁定表壳材质。在下方速查图里点选全部 12 组材质代码，核对成色印记与代表表款：

<ApCodeGuide view="metals" />

---

## 三、第二段精讲：`.OO / .ZZ / .GG / .YY` 外观与表圈修饰码

第二段夹在两个圆点之间，专门标示**表壳/表圈的外部修饰与原厂镶嵌工艺**。点击下方 4 组修饰码，直观区分素圈、原厂钻圈、霜金锤击与彩虹彩宝圈：

<ApCodeGuide view="finishes" />

::: warning 切忌把白金材质码 `BC` 误当作第二段外观码，也别把 `.OO` 固定理解成拉丝
很多新手看到 `15407BC.GG.1224BC.01` 时容易记混：`BC` 是**第一段与第三段的 18K 白金材质码**；第二段真正管外观工艺的是 `.OO`（常规素圈，无镶钻/霜金——注意 `16202XT` 的 `.OO` 为镜面 BMG 表圈而非拉丝）、`.ZZ`（原厂钻圈）、`.GG`（霜金）与 `.YY`（原厂彩宝/彩虹圈）。另外务必牢记：**深绿保卡背面不印 `.ZZ/.GG` 修饰码**，收镶钻款时绝不能凭卡背放行，必须核查官方账户、原始吊牌/发票及 10 倍镜原厂镶口工艺！
:::

---

## 四、第三段精讲：链带代际码与皮/胶带后缀

第三段由**链带/表带型号数字 ＋ 材质字母**组成。这一段不仅决定“链带还是皮胶带”，更直接暴露**链带年代与配节边界**（例如 2022 年换代后的 `1320` 递减收薄链带，与旧代 `1220` 余节**不得默认通用**，配节须按原厂件号、宽度与连接结构逐项核配）。切换下方金属/陶瓷链带与皮/胶带两组密码对照：

<ApCodeGuide view="straps" />

---

## 五、第四段与二手读码四大高频防坑特例

切记：**永远不要跨型号背诵尾码盘色！** 下方汇总了二手爱彼报盘中最常踩雷的 4 组读码特例，对照实拍图一次刻进脑子里：

<ApCodeGuide view="traps" />

<LessonPhotos :items="[
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15510st-oo-1320st-01.jpg',
    alt: '15510ST.OO.1320ST.01 五十周年蓝盘',
    caption: '15510ST...01 · 2022 五十周年蓝盘（翻面核对 50 YEARS 摆陀）',
  },
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15510st-oo-1320st-07.jpg',
    alt: '15510ST.OO.1320ST.07 常规黑盘',
    caption: '15510ST...07 · 常规黑盘（常规蓝盘是 .06，尾码绝不能盲猜）',
  },
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15510or-oo-1320or-03.jpg',
    alt: '15510OR.OO.1320OR.03 全玫瑰金链带',
    caption: '15510OR...1320OR · 同表头配全玫瑰金链带',
  },
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15510or-oo-d315cr-02.jpg',
    alt: '15510OR.OO.D315CR.02 玫瑰金鳄鱼皮带',
    caption: '15510OR...D315CR · 同表头配蓝鳄鱼皮带（与全金链价差悬殊）',
  },
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15551or-zz-1356or-04.jpg',
    alt: '15551OR.ZZ.1356OR.04 原厂钻圈',
    caption: '.ZZ. 原厂钻圈 · 37 mm 皇橡每边 5 颗共 40 颗明亮切割圆钻',
  },
  {
    src: '/images/brands/audemars-piguet/royal-oak/ap-15550ba-gg-1356ba-01.jpg',
    alt: '15550BA.GG.1356BA.01 黄金霜金',
    caption: '.GG. 霜金工艺 · BA 锁 18K 黄金底材，GG 锁佛罗伦萨锤击表面',
  },
  {
    src: '/images/brands/audemars-piguet/study/67650-front.jpg',
    alt: '67650ST 33mm 石英双针',
    caption: '防错价 · 67650（33 mm 石英密底，12 点位 AP 标）',
  },
  {
    src: '/images/brands/audemars-piguet/study/15202-front.jpg',
    alt: '15202ST 39mm 机械双针 Jumbo',
    caption: '防错价 · 2012+ 15202 / 16202（39 mm 机械背透，6 点位 AP 标；早期 15202 曾为 12 点 AP 标配 0944 链带）',
  },
]" />

---

## 六、全目录实战解码台：查配置、比编号与可推导段训练 {#lab}

在下方解码台里可以直接检索 `15510`、`16202`、`XT`、`ZZ`、`D315CR`、`ROYAL OAK`、`OFFSHORE`、`DIVER` 等中英文关键词，用「比编号」逐段对照相似款差异，并在「补全编号」中专项演练**可推导段**（系统已自动跳过不可盲猜的末尾流水码）：

<Decoder />

[参考官方目录：Royal Oak 15510ST](https://www.audemarspiguet.com/us/en/watch-collection/royal-oak/15510ST.OO.1320ST.01)

---

## 七、本篇看图读号实战自测 {#drill}

<Practice />

[下一篇 · 品牌材质](./materials)
