<script setup>
import Decoder from '../../.vitepress/theme/components/course/Decoder.vue'
import Practice from '../../.vitepress/theme/components/course/Practice.vue'
import RichardMilleReferenceExplorer from '../../.vitepress/theme/components/animations/RichardMilleReferenceExplorer.vue'
import ReferenceKey from '../../.vitepress/theme/components/course/ReferenceKey.vue'
</script>

# 理查米尔型号与编码解读

理查米尔的型号有两种常见写法。`RM 035` 的三位数字连写，`RM 35-03` 用短横线分段。抄录时要保留开头的零和中间的短横线。

## 一、型号的基本读法

<ReferenceKey />

短横线前的数字可以帮你找到一组相关表款，后面的数字要和前面一起读。例如 `RM 07-04` 是运动款，`RM 11-05` 带有第二时区显示。

## 二、读懂报价单上的材质简写

报价单常在型号后补充材质。`TI` 常指钛金属，`RG` 指红金，`CA` 和 `FQ` 分别常用于碳纤维和石英纤维版本。

- **RM 11-03 RG-TI**　先找到大日期计时款，再从侧面看红金表圈与钛金属中壳的接缝。
- **RM 35-02 FQ**　看表圈上的石英纤维层纹。红色表带可以更换，辨认壳料要看表壳本身。

<VisualCompare :study="{
  title: '两种报价简写',
  note: '沿表圈和中壳的交界，比较红金和红色纤维。',
  folder: '',
  fixedPair: true,
  items: [
    ['RG-TI', 'RM 11-03', '/images/brands/richard-mille/11/rm-11-03-rg-ti.jpg', '红金表圈与钛金属中壳。', 70, 44, 1.8],
    ['FQ', 'RM 35-02', '/images/brands/richard-mille/35-auto/rm-35-02-fq-red-quartz.jpg', '看螺丝周围的红色层纹。', 42, 27, 1.9],
  ],
}" />

## 三、盲猜禁区

**连写和分段各有含义。** `RM 035` 是密底手动款，`RM 35-03` 是带蝶形摆陀的自动款。`RM 011` 也不能改写成 `RM 11-01`。

**同一编号，材质可能不同。** 看到 `RM 07-01` 还要核对具体版本。对照表圈、中壳和中央饰片，再看随表文件。

### 查配置与比编号 {#lab}

输入 `35`，用「比编号」对照 `RM 35-02` 和 `RM 35-03`，再试着从壳料反查型号。

<Decoder />

<details>
<summary>十个代表型号的分段详解</summary>

<ClientOnly>
  <RichardMilleReferenceExplorer />
</ClientOnly>

</details>

[查看原厂资料](https://www.richardmille.com/collections/rm-35-03-automatic-rafael-nadal)

## 看图读型号 {#drill}

<Practice />

[下一篇 · 品牌材质](./materials)
