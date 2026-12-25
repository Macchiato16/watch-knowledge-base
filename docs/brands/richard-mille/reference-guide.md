<script setup>
import Photo from '../../.vitepress/theme/components/animations/patek/Photo.vue'
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
import TryIt from '../../.vitepress/theme/components/animations/patek/TryIt.vue'
import RmMaterialSuffixGuide from '../../.vitepress/theme/components/animations/richard-mille/RmMaterialSuffixGuide.vue'
import RichardMilleReferenceExplorer from '../../.vitepress/theme/components/animations/RichardMilleReferenceExplorer.vue'
</script>

# 理查米尔型号与编码解读

官网常只标基础型号（如 `RM 35-02`），但实表底盖、保修纸和二手报价单上，完整编码统一按 **「前段基础型号 ＋ 后段材质后缀（＋ 尾部特别版或编号）」** 来读——前段定**表壳架构与机芯代际**，后段定**表壳用料**，尾标用于**版本与表证配对**。

<ReferenceKey />

---

## 一、前段基础型号：两种写法别改混

<div class="rm-gen-grid">
  <article>
    <div class="rm-gen-code">RM <b>0</b>35 · RM <b>0</b>11 · RM <b>0</b>55</div>
    <strong>一代 · 三位数连写（保留前导零）</strong>
    <p>早中期经典款。底盖常省去空格作 <code>RM035</code>。</p>
    <p class="rm-warn"><b>防错：</b><code>RM 011</code> ≠ <code>RM 11-01</code>（后者是 2013 年曼奇尼足球款）；<code>RM 055</code> 也不能写作 <code>55-01</code>。</p>
  </article>
  <article>
    <div class="rm-gen-code">RM <b>07</b>-04 · RM <b>35</b>-03 · RM <b>72</b>-01</div>
    <strong>二代 · 短横线分段（个位留 0）</strong>
    <p>前段看家族，后段合读：既看<b>代际演进</b>（<code>035 → 35-01 → 35-02 → 35-03</code>），也看<b>功能分支</b>（<code>07-01/04</code> · <code>11-03/05</code> · <code>67-01/02</code>）。</p>
    <p class="rm-warn"><b>防错：</b>未见官方市售 <code>RM 61-02</code>，遇到先核对是否把 <code>RM 67-02</code> 写错。</p>
  </article>
</div>

---

## 二、后段材质后缀：先认单码，再看三明治顺序与尾标

理查米尔的材质后缀并非同一语种体系，记忆时先按**三大来源**拆分——**金属用英文缩写**（`TI`/`RG`/`WG`/`AL ALMG`）、**纤维用法文简称**（`CA`/`FQ`）、**陶瓷用工程代号**（`ATZ`/`TZP-N`/`CE-G`）。

用下面的交互图鉴按顺序过三步：**先点 9 种单码认实物** → **再切到「三明治混搭与顺序」**看为什么多段代码顺序不固定 → **最后看后方特别版与编号**。

<RmMaterialSuffixGuide />

<VisualCompare :study="{
  title: '实拍对照：RG-TI 金属接缝 vs FQ 红色层纹',
  note: '沿表圈和中壳的交界，比较红金混搭钛壳与红色石英纤维。',
  folder: '',
  fixedPair: true,
  items: [
    ['RG-TI', 'RM 11-03', '/images/brands/richard-mille/11/rm-11-03-rg-ti.jpg', '红金前后圈与钛中壳接缝。', 70, 44, 1.8],
    ['FQ', 'RM 35-02', '/images/brands/richard-mille/35-auto/rm-35-02-fq-red-quartz.jpg', '螺丝孔旁的红色石英层纹。', 42, 27, 1.9],
  ],
}" />

---

## 三、四张真实底盖，从单料练到三料限量

### 例一　`RM035 AL ALMG /148`（一代连写 ＋ 合金密底）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/35-manual/rm-035-caseback.jpg" label="RM 035 实心镁铝合金密底盖实拍，刻有 RM035 AL ALMG /148" />
  <figcaption>
    <dl>
      <div><dt>RM035</dt><dd>一代基础号<span>保留前导零，底盖省空格</span></dd></div>
      <div><dt>AL ALMG</dt><dd>镁铝合金<span>微弧氧化壳，非碳纤维</span></dd></div>
      <div><dt>/148</dt><dd>表壳个体号<span>密底 4 颗螺丝，正面见红框 RM035</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例二　`RM35-02 FQ/002`（二代分段 ＋ 单料纤维）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/35-auto/rm-35-02-rmal1-caseback.jpg" label="RM 35-02 FQ 蓝宝石透底实拍，底盖刻有 RM35-02 FQ/002" />
  <figcaption>
    <dl>
      <div><dt>RM35-02</dt><dd>二代自动款<span>35 组首款透底，9 点黄框 RM35-02 RAFA</span></dd></div>
      <div><dt>FQ</dt><dd>石英纤维<span>仅锁定 Quartz TPT®，颜色看实物</span></dd></div>
      <div><dt>/002</dt><dd>表壳个体号<span>与保修纸对应字段逐位核对</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例三　`RM61-01 CA-TZP`（双料反序 ＋ 机芯印证）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/61/rm-61-01-caseback.jpg" label="RM 61-01 CA-TZP 背透实拍，可见 RM61-01 CA-TZP 刻字与 RMUL2 机芯" />
  <figcaption>
    <dl>
      <div><dt>RM61-01</dt><dd>布雷克手动款<span>非陀飞轮版，未见官方市售 61-02</span></dd></div>
      <div><dt>CA-TZP</dt><dd>双料混搭<span>CA 碳纤中壳在前 ＋ TZP 黑陶前后圈</span></dd></div>
      <div><dt>RMUL2</dt><dd>机芯印证<span>手动超轻机芯，底盖标 50M 防水</span></dd></div>
    </dl>
  </figcaption>
</figure>

### 例四　`RM11-05 CA CE-G Ti 009/140`（三料全标 ＋ 限量号）

<figure class="rm-example">
  <Photo src="/images/brands/richard-mille/11/rm-11-05-caseback.jpg" label="RM 11-05 背透实拍，可见 RM11-05 CA CE-G Ti 009/140 限量刻字" />
  <figcaption>
    <dl>
      <div><dt>RM11-05</dt><dd>11 组 GMT 款<span>9 点带 GMT 侧键与橙色箭头指针</span></dd></div>
      <div><dt>CA CE-G Ti</dt><dd>三料全标<span>碳中壳 ＋ 灰金属陶瓷前圈 ＋ 钛底盖</span></dd></div>
      <div><dt>009/140</dt><dd>限量序号<span>与机芯独立号分栏核对随表文件</span></dd></div>
    </dl>
  </figcaption>
</figure>

---

## 四、机芯前缀与盘面铭牌速记

收表把型号和机芯前缀交叉印证（适用于主流 15 款；早期及陀飞轮款如 `RM001`、`RM27-05` 直接沿用表款编号）：

<div class="rm-cal-grid">
  <article>
    <span class="cal-tag">CRMA / CRMC</span>
    <strong>品牌自产主力</strong>
    <p><code>CRMA2</code>(07-01) · <code>CRMA6</code>(67-01)<br /><code>CRMA7</code>(67-02) · <code>CRMA8</code>(07-04)<br /><code>CRMC1</code>(72-01 自产飞返)</p>
  </article>
  <article>
    <span class="cal-tag">RMUL</span>
    <strong>手动超轻（无摆陀）</strong>
    <p><code>RMUL1</code>(035 密底)<br /><code>RMUL2</code>(055 / 61-01 透底)<br /><code>RMUL3</code>(35-01 实心碳密底)</p>
  </article>
  <article>
    <span class="cal-tag">RMAL</span>
    <strong>自动超轻（35 自动线）</strong>
    <p><code>RMAL1</code>(35-02 可变几何陀)<br /><code>RMAL2</code>(35-03 蝶形摆陀)</p>
  </article>
  <article>
    <span class="cal-tag">RMAC</span>
    <strong>自动计时与追针</strong>
    <p><code>RMAC1</code>(011) · <code>RMAC3</code>(11-03/05)<br /><code>RMAC4</code>(65-01 5Hz 追针)</p>
  </article>
</div>

<div class="rm-plate-strip">
  <span><b>盘面铭牌坐标：</b></span>
  <span><b>11 组</b> 7–8 点桥板</span>
  <span><b>035</b> 9 点红框</span>
  <span><b>35-01 / 02</b> 9 点黄框 RAFA</span>
  <span><b>35-03</b> 无大铭牌</span>
</div>

---

## 五、五大“盲猜禁区”

<div class="rm-checks">
<section>
<strong><span>01</span> 别删前导零，别把连写改分段</strong>

`RM 011` ≠ `RM 11-01`，`RM 035` ≠ `RM 35-03`，`RM 07-01` 也不能省去 `0`。

</section>
<section>
<strong><span>02</span> 编码读不出具体配色与原厂钻圈</strong>

`RM 07-01` 横跨全钛到满钻；`FQ` 只锁定石英纤维，读不出白、红、绿还是暗黄。

</section>
<section>
<strong><span>03</span> 型号不包含表带颜色与类型</strong>

全黑 `RM 35-01` 常配红色织物带，不能只看红带就按 `RM 35-02 FQ` 报价。

</section>
<section>
<strong><span>04</span> 数字不代表年份、表径或公价</strong>

`RM 67-01` 比 `RM 11-03` 薄得多；二手常说的“年份”指保修纸签售年份，非生产年份。

</section>
<section>
<strong><span>05</span> 警惕“素壳文件 ＋ 改碳／后镶钻”</strong>

原厂壳料与镶钻须核对保修文件与品牌记录，素壳变碳壳或满钻即按[改装与后镶](./trade-modifications)复核。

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
  hint="回看第二节「三明治混搭与顺序」图鉴与例四底盖。"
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
  hint="回看第四节四宫格中 RMUL 与 RMAL 的区别。"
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
.rm-gen-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 1em 0 1.4em;
  font-size: var(--reading-font-size, 16px);
}
.rm-gen-grid article {
  padding: 14px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.rm-gen-code {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  font-size: 0.96em;
  margin-bottom: 6px;
}
.rm-gen-code b {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 0 4px;
  border-radius: 4px;
}
.rm-gen-grid strong {
  display: block;
  margin-bottom: 6px;
  font-size: 1.02em;
}
.rm-gen-grid p {
  margin: 4px 0;
  font-size: 0.92em;
  line-height: 1.55;
}
.rm-warn {
  color: var(--vp-c-text-2);
}
.rm-cal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 1em 0;
  font-size: var(--reading-font-size, 16px);
}
.rm-cal-grid article {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.cal-tag {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  font-size: 0.92em;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}
.rm-cal-grid strong {
  display: block;
  margin-bottom: 4px;
  font-size: 0.98em;
}
.rm-cal-grid p {
  margin: 0;
  font-size: 0.89em;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.rm-plate-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  font-size: 0.9em;
  margin-bottom: 1.2em;
}
.rm-example {
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 24px);
  max-width: 36em;
  margin: 1.15em auto;
  font-size: var(--reading-font-size, 16px);
}
.rm-example .pp-photo {
  width: 36%;
  aspect-ratio: 1;
  min-height: 44px;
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
.rm-example dl {
  margin: 0.3em 0 0;
}
.rm-example dl div {
  display: grid;
  grid-template-columns: min(38%, 8.5em) minmax(0, 1fr);
  gap: 0.65em;
  align-items: baseline;
  padding: 0.28em 0;
}
.rm-example dl div + div {
  border-top: 1px solid var(--vp-c-divider);
}
.rm-example dl div:nth-child(2) dt { color: var(--vp-c-warning-1); }
.rm-example dl div:nth-child(3) dt { color: var(--vp-c-purple-1); }
.rm-example dt {
  width: fit-content;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 2px 7px;
  border-radius: 12px;
  background: color-mix(in srgb, currentColor 11%, transparent);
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
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17em), 1fr));
  gap: 0.85em;
  margin: 1em 0 1.4em;
  font-size: var(--reading-font-size, 16px);
}
.rm-checks section {
  min-width: 0;
  padding: 0.9em 1em;
  background: var(--vp-c-bg-elv);
  border-left: 3px solid #97454b;
  border-radius: 0 8px 8px 0;
}
.rm-checks strong {
  display: flex;
  gap: 0.55em;
  align-items: baseline;
  line-height: 1.45;
  font-size: 1.01em;
}
.rm-checks strong span {
  flex: none;
  font-variant-numeric: tabular-nums;
  font-size: 1.1em;
  color: #946826;
}
.dark .rm-checks strong span {
  color: #deba7e;
}
.rm-checks p {
  margin: 0.4em 0 0;
  font-size: 0.92em;
  overflow-wrap: anywhere;
}
@media (max-width: 600px) {
  .rm-gen-grid,
  .rm-cal-grid {
    grid-template-columns: 1fr;
  }
  .rm-example {
    flex-direction: column;
    align-items: stretch;
  }
  .rm-example .pp-photo {
    width: min(100%, 240px);
    margin: 0 auto;
  }
}
</style>
