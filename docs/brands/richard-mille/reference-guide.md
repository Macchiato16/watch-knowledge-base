<script setup>
import { withBase } from 'vitepress'
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import RichardMilleReferenceExplorer from '../../.vitepress/theme/components/animations/RichardMilleReferenceExplorer.vue'
</script>

# 理查米尔型号与编码解读

百达翡丽和爱彼常用一长串结构化编码把表带、表圈和盘色直接写进型号；但理查米尔（Richard Mille）的官方基础型号（如 `RM 07-01`、`RM 35-02`）**本身并不锁定具体颜色、镶嵌或表带**。

在实际收表、查价和填交接单时，要把四处信息合在一起读：**基础型号（两代写法）＋ 壳料／三明治代码 ＋ 盘面铭牌与机芯编号 ＋ 保修纸原文**。本篇逐层拆解能可靠读出的信息，以及绝不能盲猜的边界。

---

## 一、理查米尔的两种主流基础型号写法

<ReferenceKey />

理查米尔常见两种具有年代特征的基础型号写法。抄录报价单、保修纸和系统入库时，**必须原样保留开头的 `0` 和中间的短横线**，绝不能随意增删或互相改写。

### 1. 第一代：单段三位数连写（`RM 0XX`）

多见于品牌早中期推出的经典开山型号，例如 `RM 001`、[RM 011](./11/rm-011)、`RM 027`、[RM 035](./35/rm-035)、[RM 055](./55/rm-055)、`RM 056`。

- **必须保留前导零**：`RM 011` 不能写成 `RM 11-01`，`RM 055` 也不能写成 `RM 55-01`。
- **空格差异属正常现象**：官网和文章常在 `RM` 与数字间加空格（`RM 035`），而实表底盖刻字、盘面铭牌和部分老保修纸常省去空格（`RM035`、`RM055`），两者指同一款表。

### 2. 第二代：两段式短横线编号（`RM XX-XX`）

现代在产与二手流通的主力体系，例如 [RM 07-01](./07/rm-07-01)、[RM 07-04](./07/rm-07-04)、[RM 11-03](./11/rm-11-03)、[RM 11-05](./11/rm-11-05)、[RM 35-01](./35/rm-35-01)／[35-02](./35/rm-35-02)／[35-03](./35/rm-35-03)、[RM 61-01](./61/rm-61-01)、[RM 65-01](./65/rm-65-01)、[RM 67-01](./67/rm-67-01)／[67-02](./67/rm-67-02)、[RM 72-01](./72/rm-72-01)。

- **前段（短横线前）是家族／型号组线索**：个位数组须保留前导零（写作 `RM 07-01`，不要省略为 `RM 7-01`）。同一前段常共享一条产品脉络或合作主题——例如 `35` 对应纳达尔非陀飞轮运动线，`11` 对应大号飞返年历线，`67` 对应超薄酒桶线。
- **后段（短横线后）必须与前段一起读**：它标明该家族内的具体款型，既可能代表**代际机械升级**，也可能代表**定位与功能分支**——
  - `35` 组属于典型代际演进：`RM 035`（初代镁铝密底手动）→ `RM 35-01`（碳纤维密底手动）→ `RM 35-02`（首款透底自动）→ `RM 35-03`（蝶形摆陀自动）；
  - `07`、`11`、`67` 组则包含明显的功能与场景分化：`07-01` 是带中心饰片的日常/高珠女表，而 `07-04` 是 36 克全镂空女性运动表；`11-05` 比 `11-03` 多出 9 点位 GMT 按键与金属陶瓷圈；`67-01` 有 5 点位日期窗，而 `67-02` 去掉了日期窗与金属壳，转向 32 克超轻复合运动线。
- **不能把不同型号互相改写**：`RM 011` 与 `RM 11-01` 是两只不同的表——`RM 11-01` 是 2013 年正式推出的 Roberto Mancini 足球计时款，少一个零、多一条短横线就会指代错表；而 `RM 61-02` 未见官方公开发售记录，遇到此写法应先核对是否为 `RM 67-02` 的笔误。

---

## 二、读懂底盖刻字与报价单上的材质代码

由于基础型号不标明材质，实表底盖、保修纸以及同行报价单都会在型号后追加**材质简写**。理查米尔二级市场的价差与“改壳/改碳”风险，很大一部分就藏在这几个字母里。

### 1. 高频材质代码速查

下表合并列出常见底盖刻字与同行报价简写，两者不一定逐字相同（例如部分配 `ATZ` 白陶瓷前圈的 `RM 055` 底盖仍刻 `TI`）：

| 代码／常见写法 | 对应表壳材质 | 实物抓手与代表表款 |
| --- | --- | --- |
| `TI` / `Ti` | 五级钛金属（`Ti-6Al-4V`） | 灰银色哑光拉丝或微喷砂、上手极轻；如 `RM 11-03 TI`、`RM 65-01 TI`、`RM 67-01 TI`、`RM 72-01 TI` |
| `RG`（常见 18K 5N 红金） | 红金／玫瑰金（`5N` 为色调等级，纯度另核 `Au750`） | 暖红金色泽、上手明显沉重、底盖带 `Au750` 印记；如 `RM 67-01 RG`、`RM 72-01 RG` |
| `WG` | 18K 白金 | 远看与钛接近，**必须靠称重和底盖 `Au750` 印记区分**；如 `RM 67-01 WG`、`RM 07-01 WG` |
| `CA`（早期亦见 `NTPT`） | `Carbon TPT®` 碳纤维 | 黑灰交错的天然波浪层纹；如 `RM 11-03 CA`、`RM 35-02 CA`、`RM 65-01 CA`、`RM 07-04 CA` |
| `FQ`（部分资料亦见 `QTPT`） | `Quartz TPT®` 石英纤维 | 带波浪层纹的彩色复合纤维（白、红、浅蓝、翠绿、暗黄、鲑鱼粉等）；如 `RM 35-02 FQ`、`RM 07-04 FQ`、`RM 65-01 FQ` |
| `ATZ` | 白色氧化铝增韧氧化锆陶瓷 | 纯白均匀质感，螺丝孔边缘**无纤维层纹**；如 `RM 055 ATZ`、`RM 011 FM ATZ`、`RM 07-01 ATZ` |
| `TZP` / `TZP-N` | 氧化锆陶瓷（`N` 指黑色 `Noir`） | 均匀哑光陶瓷，常见黑色及 `07-01` 彩色陶瓷版；如 `RM 61-01 CA-TZP`、`RM 72-01 TZP-N/RG` |
| `CE-G`（Cermet） | 灰色金属陶瓷（金属锆基体＋陶瓷增强相） | 兼具金属质感与高硬度的浅灰陶瓷圈；如 `RM 11-05 CA CE-G Ti` |
| `AL ALMG` | `Alumagnesium` 铝镁铜合金 | 初代微弧氧化深灰黑哑光金属壳（无碳纤云纹）；如初代标准 `RM 035` |

### 2. 怎么读双料／三料组合码？（还原三明治壳体与复合用料）

理查米尔经典酒桶表壳由**前表圈 ＋ 中壳 ＋ 底盖**三层锁合而成。报价单或底盖出现多段材质代码时，通常提示混合用料（既可能是三明治各层材质不同，也可能是如迈凯伦版那样将两种纤维交错复合），收表绝不能只看正面一张图，必须按“正面看前圈 → 侧面看中壳 → 背面看底盖”三步核对：

- **`RM 11-03 RG-TI`**　前表圈与底盖为 18K 红金，中壳为五级钛金属；转到表冠侧就能看到金、钛分色接缝。
- **`RM 65-01 RG-CA`**　前表圈与底盖为 18K 红金，中壳为 `Carbon TPT®` 碳纤维。
- **`RM 61-01 CA-TZP`**　前表圈与底盖为 `TZP-N` 黑陶瓷，中壳与护肩搭配 `Carbon TPT®` 碳纤维。
- **`RM 11-05 CA CE-G Ti`**　罕见的**三层全标**刻字——`CE-G` 灰色金属陶瓷表圈、`CA` 碳纤维中壳、`Ti` 五级钛底盖。

<VisualCompare :study="{
  title: '红金混搭与石英纤维对照',
  note: '沿表圈和中壳的交界，比较 RG-TI 的金属接缝与 FQ 的红色纤维层纹。',
  folder: '',
  fixedPair: true,
  items: [
    ['RG-TI', 'RM 11-03', '/images/brands/richard-mille/11/rm-11-03-rg-ti.jpg', '红金表圈与钛金属中壳。', 70, 44, 1.8],
    ['FQ', 'RM 35-02', '/images/brands/richard-mille/35-auto/rm-35-02-fq-red-quartz.jpg', '看螺丝周围的红色层纹。', 42, 27, 1.9],
  ],
}" />

### 3. 常见特别版标识、限量号与个体编号

在底盖刻字、盘面铭牌和报价单上，除基础型号与材质码外，还常出现三类附加标记：

- **合作与赛事缩写**：如早期 `RM 011` 常见的 `FM`（Felipe Massa 菲利佩·马萨）、`RM 72-01 LMC`（Le Mans Classic 勒芒经典赛）、`RM 11-03 CA FQ McLaren` 与 `RM 65-01 McLaren W1`（迈凯伦联名）。这类标识属于具体款式的专有后缀，并非跨系列通用编码。
- **限量序号**：限量版底盖常刻如 `009/140`、`XXX/500`，前段是本枚顺位，后段是该版本限量总数，必须与保修纸严格一致。
- **个体编号与试制号**：常规非限量款底盖会在材质代码后接斜杠与独立编号（如 `RM35-02 FQ/002`），用于把保修纸锁定到具体这一只表；部分展品或官方实拍图上可见 `/PR01` 等字样，提示样表／试制编号（Prototype）。

---

## 三、跟着底盖实拍，逐段拆解四只经典理查米尔

看懂规则后，直接拿四张不同年代与壳料结构的实表底盖，从左到右逐段练一遍：

### 例一　`RM035 AL ALMG /148`（一代三位数连写 ＋ 合金密底）

<figure class="rm-example">
  <img :src="withBase('/images/brands/richard-mille/35-manual/rm-035-caseback.jpg')" alt="RM 035 实心镁铝合金密底盖实拍，刻有 RM035 AL ALMG /148" loading="lazy" />
  <figcaption>
    <strong>RM035 AL ALMG /148</strong>
    <dl>
      <div><dt>RM035</dt><dd>一代基础型号<span>保留前导零，底盖省去空格</span></dd></div>
      <div><dt>AL ALMG</dt><dd>镁铝合金代码<span>Alumagnesium 微弧氧化壳，非碳纤维</span></dd></div>
      <div><dt>/148</dt><dd>表壳个体号<span>实心密底 4 颗螺丝，正面核对红框 RM035</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例二　`RM35-02 FQ/002`（二代分段 ＋ 石英纤维 ＋ 个体编号）

<figure class="rm-example">
  <img :src="withBase('/images/brands/richard-mille/35-auto/rm-35-02-rmal1-caseback.jpg')" alt="RM 35-02 FQ 蓝宝石透底实拍，底盖刻有 RM35-02 FQ/002" loading="lazy" />
  <figcaption>
    <strong>RM35-02 FQ/002</strong>
    <dl>
      <div><dt>RM35-02</dt><dd>二代分段型号<span>35 组首款透底自动款，9 点配黄框 RM35-02 RAFA</span></dd></div>
      <div><dt>FQ</dt><dd>石英纤维代码<span>代表 Quartz TPT®，具体颜色看实物与保修纸</span></dd></div>
      <div><dt>/002</dt><dd>个体编号<span>表证配对时与保修纸逐位核对，不能只抄型号</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例三　`RM61-01 CA-TZP`（双料三明治混搭 ＋ 机芯交叉核验）

<figure class="rm-example">
  <img :src="withBase('/images/brands/richard-mille/61/rm-61-01-caseback.jpg')" alt="RM 61-01 CA-TZP 背透实拍，可见 RM61-01 CA-TZP 刻字与 RMUL2 机芯" loading="lazy" />
  <figcaption>
    <strong>RM61-01 CA-TZP</strong>
    <dl>
      <div><dt>RM61-01</dt><dd>非对称手动款<span>布雷克非陀飞轮款，61 组未见官方市售 61-02</span></dd></div>
      <div><dt>CA-TZP</dt><dd>双料混搭<span>Carbon TPT® 中壳搭配 TZP-N 黑陶瓷前后圈</span></dd></div>
      <div><dt>RMUL2</dt><dd>机芯交叉印证<span>手动超轻机芯，底盖同步标 WATER RESISTANT 50M</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例四　`RM11-05 CA CE-G Ti 009/140`（三料全标 ＋ 限量编号）

<figure class="rm-example">
  <img :src="withBase('/images/brands/richard-mille/11/rm-11-05-caseback.jpg')" alt="RM 11-05 背透实拍，可见 RM11-05 CA CE-G Ti 009/140 限量刻字" loading="lazy" />
  <figcaption>
    <strong>RM11-05 CA CE-G Ti 009/140</strong>
    <dl>
      <div><dt>RM11-05</dt><dd>11 组 GMT 款<span>9 点带 GMT 侧键与中央橙色箭头指针</span></dd></div>
      <div><dt>CA CE-G Ti</dt><dd>三层壳料全标<span>碳纤中壳 ＋ 灰金属陶瓷前圈 ＋ 五级钛底盖</span></dd></div>
      <div><dt>009/140</dt><dd>限量编号<span>限量 140 枚中的第 9 枚，须与随表文件对应核对（表壳限量号与机芯号分栏记录）</span></dd></div>
    </dl>
  </figcaption>
</figure>

---

## 四、用盘面铭牌与机芯前缀做交叉核验

理查米尔很多热门款把型号印在**盘面铭牌**上，并在透底桥板镌刻**机芯前缀**。收表时把型号与机芯前缀互相印证，能迅速排查拼装或错报型号：

- **盘面铭牌坐标线索**
  - `11` 组（`RM 011` / `11-03` / `11-05`）：常在 **7–8 点位**桥板印有对应型号铭牌；
  - `35` 组：`RM 035` 在 9 点位配红框 `RM035`，`RM 35-01` 与 `RM 35-02` 在 9 点位配黄框 `RM35-01 RAFA` / `RM35-02 RAFA`（同时注意 `35-01` 为实心碳纤维密底，`35-02` 为蓝宝石透底），而 `RM 35-03` 取消了 9 点大铭牌，仅在桥板微刻 `RMAL2`。
- **现代主流机芯前缀规律**（适用于公司核心学习的 15 款主流表；部分早期及陀飞轮表款直接沿用表款编号命名机芯，如 `Cal. RM001`、`Cal. RM27-05`，不套用此表）：
  - **`CRMA` / `CRMC`（品牌自产主力）**：`CRMA` 为自产自动机芯（`CRMA2`→`07-01`、`CRMA6`→`67-01`、`CRMA7`→`67-02`、`CRMA8`→`07-04`）；`CRMC1` 为 `RM 72-01` 首枚 100% 自产飞返计时机芯；
  - **`RMUL`（手动超轻 Ultra-Light）**：看见 `RMUL1`（`035`）、`RMUL2`（`055` / `61-01`）、`RMUL3`（`35-01`）即可确认属**纯手动无自动陀**架构；
  - **`RMAL`（自动超轻 Automatic Light）**：`RMAL1`（`35-02` 可变几何摆陀）、`RMAL2`（`35-03` 蝶形摆陀）；
  - **`RMAC`（自动计时 Automatic Chronograph）**：`RMAC1`（`011`）、`RMAC3`（`11-03` / `11-05`）、`RMAC4`（`65-01` 5 Hz 双秒追针）。

---

## 五、编码边界与五大“盲猜禁区”

按公司知识库“只列编码确实支持的结论，绝不把查资料项当成编码规则”的原则，遇到以下五类情况必须核实实物与保修文件，严禁凭编号硬猜：

<div class="rm-checks">
<section>
<strong><span>01</span> 不能擅自把连写改成分段，或删掉前导零</strong>

`RM 035`（镁铝密底手动）与 `RM 35-03`（蝶形摆陀自动）是完全不同的两只表；`RM 011` 不能写成 `11-01`，`RM 055` 不能写成 `55-01`，`RM 07-01` 也不能省去 `0`。

</section>
<section>
<strong><span>02</span> 仅凭基础编号读不出壳料、颜色与原厂镶钻</strong>

同写 `RM 07-01`，横跨五级钛、ATZ 白陶瓷、Carbon TPT® 嵌爪钻到 18K 白金雪花满钻；同写 `RM 07-04 FQ` 或 `RM 65-01 FQ`，`FQ` 只代表石英纤维，读不出白、绿、蓝还是暗黄。

</section>
<section>
<strong><span>03</span> 型号与简写均不包含原厂表带颜色与类型</strong>

橡胶带、魔术贴织物带与互扣链带均可更换。客户发来“红带 35”时，红带装在全黑 `RM 35-01` 上很常见，不能直接按 `RM 35-02 FQ` 红魔报价。

</section>
<section>
<strong><span>04</span> 编号大小不代表发布顺序、表径或公价高低</strong>

`RM 67-01` 是 7.75 mm 超薄款，比 `RM 11-03` 纤薄得多；也不能单凭型号推算生产年份，二手报价常说的“年份”通常指原始保修纸的签售年份。

</section>
<section>
<strong><span>05</span> 警惕“素壳保修纸 ＋ 后期改碳／后镶钻”</strong>

原厂壳料与镶钻配置应通过保修文件、原始销售资料或品牌记录交叉核实。凡原购文件登记为 `TI` 或 `RG` 素壳、实物却出现碳纤维壳或满钻表圈的，必须立刻按改装表核查（详见[改装与后镶](./trade-modifications)）。

</section>
</div>

---

## 六、随堂判断与交互练习

<TryIt
  question="一只理查米尔底盖刻着 RM11-05 CA CE-G Ti 009/140，其中 CE-G 与 CA 分别对应哪两部分材质？"
  :choices="[
    'CE-G 指灰色金属陶瓷表圈，CA 指 Carbon TPT® 碳纤维中壳',
    'CE-G 指陶瓷表扣，CA 指加拿大限定版',
    '两者只是同一种碳纤维的新旧英文缩写'
  ]"
  :correct="0"
  why="RM 11-05 采用三料三明治表壳：CE-G 为灰色 Cermet 金属陶瓷表圈，CA 为碳纤维中壳，Ti 为五级钛底盖，009/140 为限量编号。"
  hint="回看第二节双料／三料组合码与例四的底盖拆解。"
/>

<TryIt
  question="同行报价单写着「RM 07-04 FQ」，在不看照片和保修纸的情况下，你能可靠判断哪一项？"
  :choices="[
    '这只表一定是奶油白色表壳配白色魔术贴表带',
    '这只表采用 Quartz TPT® 石英纤维表壳，但具体配色必须看实拍与随表资料',
    '这只表搭载的是带中心黑玛瑙饰片的 CRMA2 机芯'
  ]"
  :correct="1"
  why="FQ 可靠对应 Quartz TPT® 石英纤维壳体，但 07-04 FQ 有奶油白、淡紫红、鲑鱼粉、翠绿、深海蓝五种配色，单凭编码无法锁定颜色。"
  hint="FQ 锁定的是材质类别，而不是具体色号。"
/>

<TryIt
  question="在下列三枚理查米尔 35 系列机芯代号中，哪一枚对应带自动上链摆陀的版本？"
  :choices="[
    'RMUL1',
    'RMUL3',
    'RMAL1'
  ]"
  :correct="2"
  why="RMUL 前缀对应手动超轻机芯（RMUL1 为 RM 035，RMUL3 为 RM 35-01），RMAL 前缀对应自动超轻机芯（RMAL1 为 RM 35-02）。"
  hint="对比第四节中 RMUL 与 RMAL 两个前缀的含义。"
/>

### 查配置与比编号 {#lab}

输入 `35` 或 `CA` / `FQ` / `TI` 检索配置，切到「比编号」对照 `RM 35-02` 和 `RM 35-03`，再切到「反向找表」从表壳材质反查型号。

<Decoder />

### 15 款常用型号与报价单简写速查 {#rm-explorer}

<ClientOnly>
  <RichardMilleReferenceExplorer />
</ClientOnly>

[查看原厂资料](https://www.richardmille.com/collections/rm-35-03-automatic-rafael-nadal)

## 看图读型号 {#drill}

<Practice />

[下一篇 · 品牌材质](./materials)

<style scoped>
.rm-example {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 24px);
  max-width: 36em;
  margin: 1.15em auto;
  font-size: var(--reading-font-size, 16px);
}
.rm-example img {
  width: 36%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  margin: 0;
}
.rm-example figcaption {
  flex: 1;
  min-width: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  margin: 0;
}
.rm-example strong {
  display: block;
  font: 600 1.06em/1.45 var(--vp-font-family-mono);
  overflow-wrap: anywhere;
}
.rm-example dl {
  margin: 0.3em 0 0;
}
.rm-example dl div {
  display: grid;
  grid-template-columns: 7.2ch minmax(0, 1fr);
  gap: 0.65em;
  align-items: baseline;
  padding: 0.28em 0;
}
.rm-example dl div + div {
  border-top: 1px solid var(--vp-c-divider);
}
.rm-example dt {
  font-family: var(--vp-font-family-mono);
  font-size: 0.92em;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
.rm-example dd {
  margin: 0;
  line-height: 1.5;
}
.rm-example dd span {
  display: block;
  color: var(--vp-c-text-2);
  font-size: max(14px, 0.9em);
}
.rm-checks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19em), 1fr));
  gap: 0.9em;
  margin: 1em 0 1.5em;
  font-size: var(--reading-font-size, 16px);
}
.rm-checks section {
  min-width: 0;
  padding: 0.95em 1.05em;
  background: var(--vp-c-bg-elv);
  border-left: 3px solid #97454b;
  border-radius: 0 8px 8px 0;
}
.rm-checks strong {
  display: flex;
  gap: 0.6em;
  align-items: baseline;
  line-height: 1.45;
  font-size: 1.03em;
}
.rm-checks strong span {
  flex: none;
  font-variant-numeric: tabular-nums;
  font-size: 1.12em;
  color: #946826;
}
.dark .rm-checks strong span {
  color: #deba7e;
}
.rm-checks p {
  margin: 0.5em 0 0;
  overflow-wrap: anywhere;
}
@media (max-width: 560px) {
  .rm-example {
    flex-direction: column;
    align-items: stretch;
  }
  .rm-example img {
    width: min(100%, 240px);
    margin: 0 auto;
  }
}
</style>
