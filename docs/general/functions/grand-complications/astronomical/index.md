<script setup>
import { withBase } from 'vitepress'
</script>

# 天文星象总览

看天文腕表时，先找盘面上最特别的显示，再问它记录的是月亮、太阳还是星空的变化。下面四篇都配有实表照片、交互演示和随堂练习。

## 一、从盘面特征进入专题

第一次学习，建议从月相开始。手边有实表时，可以按最像的盘面直接选一篇。

<div class="astro-cards">
  <a class="astro-card" :href="withBase('/general/functions/grand-complications/astronomical/moonphase')">
    <figure>
      <img :src="withBase('/images/general/functions/astronomical/rolex-cellini-50535-moonphase.jpg')" alt="劳力士切利尼月相型 50535 蓝珐琅陨石月相盘" loading="lazy" data-no-zoom />
      <figcaption>
        <span class="astro-badge">01　月亮</span>
        <strong>月相盈亏与月龄</strong>
        <p>看拱窗里的月亮形状，再读指针指向的月龄天数。</p>
      </figcaption>
    </figure>
  </a>

  <a class="astro-card" :href="withBase('/general/functions/grand-complications/astronomical/equation-of-time')">
    <figure>
      <img :src="withBase('/images/general/functions/astronomical/breguet-5887-running-eot.jpg')" alt="宝玑航海系列 Marine 5887 行进式时间等式双分针" loading="lazy" data-no-zoom />
      <figcaption>
        <span class="astro-badge">02　太阳</span>
        <strong>时间等式</strong>
        <p>找带正负号的分钟刻度，或带太阳标记的第二根分针。</p>
      </figcaption>
    </figure>
  </a>

  <a class="astro-card" :href="withBase('/general/functions/grand-complications/astronomical/celestial-chart')">
    <figure>
      <img :src="withBase('/images/general/functions/astronomical/patek-6102r-celestial.jpg')" alt="百达翡丽 Celestial 苍穹图 Ref. 6102R 星空表盘" loading="lazy" data-no-zoom />
      <figcaption>
        <span class="astro-badge">03　星空</span>
        <strong>恒星时与旋转苍穹星图</strong>
        <p>找星图上的椭圆框，观察同一颗星每天怎样移动。</p>
      </figcaption>
    </figure>
  </a>

  <a class="astro-card" :href="withBase('/general/functions/grand-complications/astronomical/sunrise-sunset')">
    <figure>
      <img :src="withBase('/images/general/functions/astronomical/krayon-anywhere-sunrise-sunset.jpg')" alt="Krayon Anywhere Magnolia 24 小时昼夜弧线表盘" loading="lazy" data-no-zoom />
      <figcaption>
        <span class="astro-badge">04　昼夜</span>
        <strong>日出日落与昼夜长短</strong>
        <p>看昼夜双色环的交界，试着读出日出和日落时刻。</p>
      </figcaption>
    </figure>
  </a>
</div>

---

## 二、四类天文功能怎么区分

判断功能时，把盘面特征和读数单位放在一起看。

| 天文功能 | 追踪的天体周期 | 盘面第一眼识别特征 | 读数时先问 | 核心代表表款 | 专章直达 |
| --- | --- | --- | --- | --- | --- |
| **月相与月龄** | 朔望月（29.53 天） | 6 点或偏心拱形扇窗、蓝色星月圆盘，或 0–29.5 指针小盘 | 显示月亮的形状，还是距上次新月的天数？ | 百达翡丽 `5712` / `5205` / `5740` / `5002P`、劳力士 `50535` | [进入学习](/general/functions/grand-complications/astronomical/moonphase) |
| **时间等式** | 地球椭圆公转 + 23.44° 倾角（1 年） | `-15 ~ +15` 扇形刻度窗，或同轴双分针（一根带太阳尖端） | 今天真太阳时比平太阳时快还是慢？ | 宝玑 `Ref. 3470/3477` / `Marine 5887`、爱彼 `2120/2808` | [进入学习](/general/functions/grand-complications/astronomical/equation-of-time) |
| **恒星时与苍穹星图** | 恒星日（23h 56m 04s）与太阴日 | 深蓝银河星群盘面、`S/E/N/W` 方位字样、椭圆地平线框、双表冠 | 哪些星体在椭圆框内？ | 百达翡丽 `5102` / `6102` / `5002` / `6002` | [进入学习](/general/functions/grand-complications/astronomical/celestial-chart) |
| **日出日落与昼夜** | 太阳赤纬与当地地理纬度（1 年） | `SUNRISE / SUNSET` 弧形刻度、双副盘或 24 小时可伸缩双色昼夜环 | 这枚表按哪个地点设定？ | `Krayon Anywhere`、爱彼时间等式、江诗丹顿 `Solaria` | [进入学习](/general/functions/grand-complications/astronomical/sunrise-sunset) |

---

## 三、延伸阅读

在极少数博物馆级孤品或大复杂天文表王（如江诗丹顿 `Celestia`、`Solaria` 及梵克雅宝天象系列）上，还会见到以下衍生天文显示：

- **黄道十二宫与四季节气（Zodiac & Seasons）**：用指针或圆盘标示太阳当前在黄道带上的位置，以及春分、夏至、秋分、冬至四个节点。
- **潮汐显示（Tide Indicator）**：利用太阳与月球引力叠加（新月、满月为大潮，上弦、下弦为小潮），同步月相周期指示涨潮、落潮与潮差强度。
- **机械太阳系仪（Orrery / Planétarium）**：在表盘上用微型宝石球体按真实公转周期绕太阳运转（例如土星绕表盘一周需约 29.5 年），属于极具观赏性的机械天体微缩艺术。

<style scoped>
.astro-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin: 18px 0 8px;
}
.vp-doc a.astro-card {
  display: block;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.astro-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.08);
}
.astro-card figure {
  margin: 0;
}
.vp-doc .astro-card img {
  box-shadow: none;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  height: auto;
  object-fit: cover;
  margin: 0;
  border-radius: 0;
}
.dark .astro-card figure > img {
  filter: brightness(0.95);
}
.dark .astro-card:hover figure > img {
  filter: brightness(1);
}
.astro-card figcaption {
  padding: 14px 16px 16px;
}
.astro-badge {
  display: inline-block;
  font-size: max(14px, .85em);
  line-height: 1.3;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
  margin-bottom: 8px;
}
.astro-card strong {
  display: block;
  font-size: 1.05em;
  line-height: 1.4;
  color: var(--vp-c-text-1);
  margin-bottom: 6px;
}
.astro-card p {
  margin: 0;
  font-size: max(14px, .92em);
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
@media (max-width: 680px) {
  .astro-card figure {
    display:grid;
    grid-template-columns: 32% minmax(0,1fr);
    align-items:center;
  }
  .vp-doc .astro-card img {
    aspect-ratio: auto;
    height: 100%;
    min-height: 128px;
  }
  .astro-card figcaption {padding: 10px 12px}
  .astro-badge {margin-bottom: 5px}
  .astro-card strong {margin-bottom: 3px}
  .astro-cards {
    gap: 10px;
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
