---
lessonGoals: 拆读三段完整编码 · 识记十一种材质后缀 · 判断三明治混搭顺序
---

<script setup>
import Photo from '../../.vitepress/theme/components/animations/patek/Photo.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
import RmMaterialSuffixGuide from '../../.vitepress/theme/components/animations/richard-mille/RmMaterialSuffixGuide.vue'
import RichardMilleReferenceExplorer from '../../.vitepress/theme/components/animations/RichardMilleReferenceExplorer.vue'
</script>

# 理查米尔型号与编码解读

官网通常只标基础型号（如 `RM 35-02`），但实表底盖、保修纸与二手报价单上，完整编码统一按 **「前段基础型号 ＋ 后段材质后缀（＋ 尾标编号或版本）」** 三段来读——前段定款型，后段定壳料大类，尾段用于版本识别与表证配对。

<ReferenceKey />

> **先预告一个常见“夹心”**：部分早期与经典款的底盖、保修纸上，前两段之间会多出两位原厂内部归档字母（如 `RM035 AL ALMG` 里的 `AL`），它不是材质缩写，下文会专门拆解。

---

## 一、前段基础型号：两种写法绝不改混

<div class="rm-gen-grid">
  <article>
    <div class="rm-gen-code">RM <b>0</b>35 · RM <b>0</b>11 · RM <b>0</b>55</div>
    <strong>一代 · 三位数连写（保留前导零）</strong>
    <p>早中期经典款。底盖刻字常省去空格作 <code>RM035</code>，抄单必须留住前导零。</p>
    <p class="rm-warn"><b>防错：</b><code>RM 011</code> ≠ <code>RM 11-01</code>（后者是曼奇尼足球款）；<code>RM 055</code> 也绝不能改写为 <code>55-01</code>。</p>
  </article>
  <article>
    <div class="rm-gen-code">RM <b>07</b>-04 · RM <b>35</b>-03 · RM <b>72</b>-01</div>
    <strong>二代 · 短横线分段（个位留 0）</strong>
    <p>前段看家族、后段合读：既体现<b>代际升级</b>（<code>035 → 35-01 → 35-02 → 35-03</code>），也区分<b>功能分支</b>（<code>07-01/04</code> · <code>11-03/05</code> · <code>67-01/02</code>）。</p>
    <p class="rm-warn"><b>防错：</b>未见官方市售 <code>RM 61-02</code>，看到先核对是否把 <code>RM 67-02</code> 写错。</p>
  </article>
</div>

---

## 二、后段材质后缀：为何写法不同、怎样拆解？

新人常觉得理查米尔后缀“乱”，其实只要抓住**「四场景差异 → 11 个单码 → 混搭不固定顺序 → 尾标切分」**四步，95% 以上的实表底盖与报价单都能一眼读清。

### 1. 先分清四个场景为何写法不一
- **品牌官网**：常只标基础型号（如 `RM 35-02`），壳料用完整文字写在详情页，不一定印缩写码。
- **表背底盖与原厂保修纸**：使用**官方工程代码**（如 `RM35-02 FQ/002`、`RM61-01 CA-TZP`、`RM11-05 CA CE-G Ti 009/140`），是表证核对的最高基准。
- **二手同行报价单**：常混用行业习惯称呼——例如把 `CA` 写 `NTPT`，把 `FQ` 写 `QTPT`，把 `RG` 写 `5N`；像 `RM 055` 虽然底盖常刻 `TI`（五级钛底盖框架），报价单却习惯直接写 `RM 055 ATZ`（突出白陶瓷前圈）。
- **认出“夹心内部码”**：如 `RM011 AH TI`、`RM035 AL ALMG`、`RM055 AN TI`、`RM11-03 AO CA` 中的 **`AH / AL / AN / AO`**，属原厂内部架构／归档标识，**不是材质后缀**，核对表证时整段照抄即可。

### 2. 第一步认单码：三大来源带图速记 11 个常见后缀

理查米尔的后缀之所以跨语种，是因为**金属用英文、TPT® 纤维用法文、陶瓷与蓝宝石用工程代号**。点击下方图鉴逐个对照实物建立代码直觉（各材质的微观工艺与物理鉴别详见[下一篇 · 品牌材质](./materials)）：

<RmMaterialSuffixGuide view="codes" />

### 3. 第二步看混搭：单料、双料、三料怎样落到三明治表壳上？

前篇提过，理查米尔采用**前表圈 ＋ 中壳 ＋ 底盖**三片式“三明治”表壳。遇到多个代码连写（中间的 `-`、`/` 或空格只起分隔作用），死守三条语法铁律：

1. **一段代码**（如 `35-02 FQ`）：通常指通体同一大类材质（特例：报价单写 `055 ATZ` 仅突出白陶前圈）。
2. **两段或三段代码**（如 `11-03 RG-TI`、`61-01 CA-TZP`、`11-05 CA CE-G Ti`）：代表三片壳体使用了两种或三种不同材质。
3. **最高频踩坑铁律——多段代码的先后顺序并不固定！** 绝不能死背“第一个代码一定是前圈”，后缀只锁定“整表用了哪几种料”，必须结合**正面、表冠侧接缝、背面**三张实拍把代码落到对应层级。

切换下方 4 个真实案例，直观对比 `RG-TI` 与 `CA-TZP` 顺序相反的落位方式：

<RmMaterialSuffixGuide view="layers" />

### 4. 第三步切尾标 ＋ 牢记后缀的能力边界

材质后缀前后常紧跟着三类尾标，切开就不会把它们误认成材质码：
- **合作／赛事专有缩写**：如 `FM`（马萨）、`LMC`（勒芒经典赛）、`McLaren`（迈凯伦），只属单款名称；
- **限量序号**：如 `009/140`（斜杠前为顺位、后为总量）；
- **表壳个体号与样表号**：如 `/002`、`/148`（核对保修纸对应栏），展品或官拍样表偶见 `/PR01`（Prototype）。

同时记住后缀的**三大盲区**：编码只锁定**壳料大类**，**读不出具体配色**（例如 `FQ` 涵盖红、白、蓝、粉、绿等多种石英纤维，双色撞色款同样只标 `FQ`）、**读不出是否原厂镶钻**，也**读不出表带类型与颜色**。

---

## 三、四张真实底盖，从单料练到三料限量

把上面的语法放到四张实拍底盖上完整拆一遍：

### 例一　`RM035 AL ALMG /148`（一代连写 ＋ 夹心内部码）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/35-manual/rm-035-caseback.jpg" label="RM 035 实心镁铝合金密底盖实拍，刻有 RM035 AL ALMG /148" />
  <figcaption>
    <dl>
      <div><dt>RM035</dt><dd>一代基础型号<span>保留前导零，底盖省空格</span></dd></div>
      <div><dt>AL ALMG</dt><dd>内部码 ＋ 镁铝合金<span>AL 为原厂内部码，ALMG 为镁铝合金壳料</span></dd></div>
      <div><dt>/148</dt><dd>表壳个体号<span>用于核对保修纸个体编号栏</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例二　`RM35-02 FQ/002`（二代分段 ＋ 单料纤维）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/35-auto/rm-35-02-rmal1-caseback.jpg" label="RM 35-02 FQ 蓝宝石透底实拍，底盖刻有 RM35-02 FQ/002" />
  <figcaption>
    <dl>
      <div><dt>RM35-02</dt><dd>二代基础型号<span>35 组第二代分段编号</span></dd></div>
      <div><dt>FQ</dt><dd>石英纤维后缀<span>仅锁定材质大类，红白配色须看实物</span></dd></div>
      <div><dt>/002</dt><dd>表壳个体号<span>与随表保修纸逐位核对</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例三　`RM61-01 CA-TZP`（双料反序 ＋ 机芯印证）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/61/rm-61-01-caseback.jpg" label="RM 61-01 CA-TZP 背透实拍，可见 RM61-01 CA-TZP 刻字" />
  <figcaption>
    <dl>
      <div><dt>RM61-01</dt><dd>二代基础型号<span>布雷克系列，未见官方市售 61-02</span></dd></div>
      <div><dt>CA-TZP</dt><dd>双料反序混搭<span>CA 碳纤中壳在前 ＋ TZP 黑陶前后圈在后</span></dd></div>
      <div><dt>RMUL2</dt><dd>机芯代号<span>非材质后缀，登记时单独抄入机芯栏</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例四　`RM11-05 CA CE-G Ti 009/140`（三料全标 ＋ 限量序号）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/11/rm-11-05-caseback.jpg" label="RM 11-05 背透实拍，可见 RM11-05 CA CE-G Ti 009/140 限量刻字" />
  <figcaption>
    <dl>
      <div><dt>RM11-05</dt><dd>二代基础型号<span>11 组限量款</span></dd></div>
      <div><dt>CA CE-G Ti</dt><dd>三料全标<span>碳纤中壳 → 灰金属陶瓷前圈 → 五级钛底盖</span></dd></div>
      <div><dt>009/140</dt><dd>限量序号<span>与机芯独立号分栏核对随表文件</span></dd></div>
    </dl>
  </figcaption>
</figure>

---

## 四、读码避坑：分清机芯代号与三条实战盲猜红线

> **跨章防混提示（别把机芯代号当材质码）**：在底盖、机芯桥板或保修纸上看到 **`CRMA`、`CRMC`、`RMUL`、`RMAL`、`RMAC`** 开头的代码，它们是**机芯型号**而非表壳材质后缀，交接时分栏抄录即可，完整机芯谱系将在[第 5 篇 · 机芯与演变](./movements)系统拆解。

<div class="rm-checks">
<section>
<strong><span>01</span> 型号数字不代表年份、表径或公价</strong>

例如 `RM 67-01` 比 `RM 11-03` 薄得多；二手交易常说的“年份”指保修纸签售年份，而非表款发布或生产年份。

</section>
<section>
<strong><span>02</span> 绝不凭表带或配色反推型号与壳料</strong>

全黑 `RM 35-01` 经常选配红色织物带，不能看见红带就按 `RM 35-02 FQ` 报价；白表圈同样须核对是 `ATZ` 陶瓷还是 `FQ` 石英纤维。

</section>
<section>
<strong><span>03</span> 警惕“素壳文件 ＋ 改碳／后镶钻”</strong>

“素壳”指常规无原厂镶钻的表壳。原厂壳料与钻圈必须与保修文件及官方记录一致，素壳变碳壳或满钻即按[改装与后镶](./trade-modifications)停单复核。

</section>
</div>

---

## 五、15 款编码速查与达标测验

### 15 款常用型号与后缀速查 {#lab}

输入基础型号（如 `35`、`11`）或材质后缀（如 `FQ`、`CE-G`、`ALMG`、`ATZ`）实时筛选，对照实表图与报价简写：

<ClientOnly>
  <RichardMilleReferenceExplorer />
</ClientOnly>

## 看图读型号 {#drill}

<Practice />

[查看原厂表款目录](https://www.richardmille.com/collections) · [下一篇 · 品牌材质](./materials)
