<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { find } from '../course/recognition'
import Photo from './patek/Photo.vue'

interface RmCodeCase {
  model: string
  quote: string
  pattern: string
  layers: string
  calibre: string
  check: string
}

const cases: RmCodeCase[] = [
  {
    model: 'RM 035',
    quote: 'RM035 AL ALMG',
    pattern: '一代三位数连写（保留前导零）',
    layers: '前圈／中壳／底盖均为镁铝合金微弧氧化（标准版实心密底，无云纹）',
    calibre: 'Cal. RMUL1（手动超轻）',
    check: '看正面 8 颗螺丝、9 点红框 RM035 铭牌，翻面核对 4 颗螺丝与底盖 RM035 AL ALMG 刻字。'
  },
  {
    model: 'RM 011',
    quote: 'RM 011 FM TI / RG-TI',
    pattern: '一代三位数连写（不能改写 11-01）',
    layers: 'TI 为全五级钛；RG-TI 为 18K 红金前后圈 + 五级钛中壳',
    calibre: 'Cal. RMAC1（自动飞返年历）',
    check: '表圈光滑无侧凹槽，7–8 点桥板可见 RM 011 FM（或联名款字样）铭牌。'
  },
  {
    model: 'RM 055',
    quote: 'RM 055 ATZ',
    pattern: '一代三位数连写（不能改写 55-01）',
    layers: '标准白幽灵：ATZ 白色陶瓷表圈 + 包胶五级钛中壳与底盖',
    calibre: 'Cal. RMUL2（手动镂空三针）',
    check: '核对白陶瓷均匀哑光表面（无纤维层纹）与对称 X 型镂空桥板，保卡须保留 055 前导零。'
  },
  {
    model: 'RM 07-01',
    quote: 'RM 07-01 ATZ-RG / TI / CA',
    pattern: '二代分段（个位前段保留 07）',
    layers: '多材质矩阵：如 ATZ 白陶瓷前后圈 + 红金中壳，或全钛、碳纤镶钻、雪花白金',
    calibre: 'Cal. CRMA2（自产自动女装）',
    check: '正面 8 颗螺丝 + 中央独立饰片；同一基础编号材质跨度极大，必须三面拍照并核对保修纸。'
  },
  {
    model: 'RM 07-04',
    quote: 'RM 07-04 FQ / CA',
    pattern: '二代分段（07 组女性运动线）',
    layers: 'FQ 为彩色 Quartz TPT® 石英纤维；CA 为黑色 Carbon TPT® 碳纤维',
    calibre: 'Cal. CRMA8（自产超紧凑自动）',
    check: '正面升级为 12 颗螺丝且无中心饰片，4 点带按键；FQ 读不出具体配色，需对照实物与资料。'
  },
  {
    model: 'RM 11-03',
    quote: 'RM 11-03 RG-TI / TI / CA',
    pattern: '二代分段（11 组宽体换代）',
    layers: 'RG-TI 为红金前后圈 + 钛中壳；McLaren 限量版常写作 CA FQ McLaren',
    calibre: 'Cal. RMAC3（自动飞返年历）',
    check: '表圈左右带空气动力学凹槽、7–8 点印 RM11-03；混搭款务必从表冠侧拍清材质接缝。'
  },
  {
    model: 'RM 11-05',
    quote: 'RM11-05 CA CE-G Ti',
    pattern: '二代分段（11 组 GMT 限量）',
    layers: '三料全标：CE-G 灰金属陶瓷表圈 + CA 碳纤维中壳 + Ti 五级钛底盖',
    calibre: 'Cal. RMAC3（带 GMT 飞返年历）',
    check: '9 点多出 GMT 侧键与中央橙色箭头指针，底盖核对 CA CE-G Ti 与 XXX/140 限量编号。'
  },
  {
    model: 'RM 35-01',
    quote: 'RM 35-01 CA',
    pattern: '二代分段（35 组首款碳纤手动）',
    layers: '官方量产仅设全黑 Carbon TPT®（实心碳纤维密底，无透底窗）',
    calibre: 'Cal. RMUL3（手动超轻）',
    check: '9 点黄框 RM35-01 RAFA 铭牌 + 实心碳底；配红色织物带时切勿与 35-02 红石英壳混淆。'
  },
  {
    model: 'RM 35-02',
    quote: 'RM 35-02 FQ / CA',
    pattern: '二代分段（35 组首款自动）',
    layers: 'FQ 常见红白 Quartz TPT®；CA 为全黑 Carbon TPT®，均改用蓝宝石透底',
    calibre: 'Cal. RMAL1（自动可变几何陀）',
    check: '9 点黄框 RM35-02 RAFA 铭牌，翻面核对 RMAL1 自动摆陀与底盖 RM35-02 FQ/CA 刻字。'
  },
  {
    model: 'RM 35-03',
    quote: 'RM 35-03 FQ-CA / CA',
    pattern: '二代分段（35 组蝶形摆陀）',
    layers: '白/蓝/粉 Quartz TPT® 前后圈混搭碳纤或石英中壳，亦有全黑 Carbon TPT®',
    calibre: 'Cal. RMAL2（专利蝶形摆陀）',
    check: '取消 9 点大铭牌，7 点带 SPORT MODE 键与 6 点 ON/OFF 窗，翻面必拍两翼蝶形摆陀。'
  },
  {
    model: 'RM 61-01',
    quote: 'RM61-01 CA-TZP',
    pattern: '二代分段（61 组未见官方市售 61-02）',
    layers: '常规版为 TZP-N 黑陶瓷前后圈 + Carbon TPT® 中壳；终章版改用 TPT 复合壳',
    calibre: 'Cal. RMUL2（手动超轻）',
    check: '2–5 点非对称拉伸护肩，底盖可见 RM61-01 CA-TZP 与 WATER RESISTANT 50M 刻字。'
  },
  {
    model: 'RM 65-01',
    quote: 'RM 65-01 CA / TI / RG-CA / FQ',
    pattern: '二代分段（高振频双秒追针）',
    layers: '涵盖全碳、全钛、红金配碳中壳（RG-CA）与灰/蓝/暗黄 Quartz TPT®（FQ）',
    calibre: 'Cal. RMAC4（5Hz 自动追针）',
    check: '8 点独有快速上链键 + 多色功能编码盘面；不同颜色石英壳在简写中都常标 FQ。'
  },
  {
    model: 'RM 67-01',
    quote: 'RM 67-01 TI / RG / WG',
    pattern: '二代分段（超薄有历金属线）',
    layers: '以五级钛（TI）、18K 红金（RG）、18K 白金（WG）及原厂镶钻高珠版为主',
    calibre: 'Cal. CRMA6（自产超薄自动）',
    check: '5 点垂直日期窗 + 1–2 点 W/D/H 指示；银白色的 TI 与 WG 必须靠称重、Au750 印记与保卡区分。'
  },
  {
    model: 'RM 67-02',
    quote: 'RM 67-02 CA-FQ',
    pattern: '二代分段（超薄无历运动线）',
    layers: 'Carbon TPT® 中壳搭配各运动员国旗配色 Quartz TPT® 前后圈，或全黑碳壳',
    calibre: 'Cal. CRMA7（自产超薄双针）',
    check: '无日期窗，靠壳色、手绘桥板与弹力带区分巴尔希姆、奥吉尔、兹维列夫等版本。'
  },
  {
    model: 'RM 72-01',
    quote: 'RM 72-01 TI / RG / TZP-N',
    pattern: '二代分段（自产飞返计时）',
    layers: '全钛、全红金、黑白陶瓷前后圈配红金中壳，以及白绿 Quartz TPT® 勒芒限量（LMC）',
    calibre: 'Cal. CRMC1（自产摆动小齿轮飞返）',
    check: '2/5/9 点橙绿蓝三副盘 + 7 点垂直日历窗 + 3 点 W/D/H 指示，翻面核对自产 CRMC1。'
  }
]

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return cases
  return cases.filter((c) =>
    [c.model, c.quote, c.pattern, c.layers, c.calibre].some((field) => field.toLowerCase().includes(q))
  )
})
const index = ref(0)
watch(filtered, () => {
  index.value = 0
})
const row = computed(() => filtered.value[index.value] ?? cases[0])
</script>

<template>
  <section class="pp-lab pp-stack academy" aria-label="理查米尔 15 款编号与壳料速查">
    <strong>15 款常用型号与报价单简写速查</strong>
    <input
      v-model="query"
      type="search"
      class="rm-search"
      placeholder="输入型号或材质后缀筛选，如 35、FQ、CA、CE-G、ALMG、ATZ"
      aria-label="筛选理查米尔型号或材质后缀"
    />
    <div v-if="filtered.length" class="rm-grid">
      <button v-for="(item, i) in filtered" :key="item.model" type="button" :aria-pressed="index === i" @click="index = i">
        {{ item.model }}
      </button>
    </div>
    <div v-else class="pp-note">未找到匹配「{{ query }}」的款型，可清空后直接点选上方型号。</div>
    <div v-if="filtered.length" class="pp-note rm-detail" aria-live="polite">
      <div class="rm-detail-body">
        <div class="rm-thumb">
          <Photo :src="find(row.model).photo" :label="row.model + ' 正面'" />
        </div>
        <div class="rm-meta">
          <div class="rm-head">
            <strong>{{ row.quote }}</strong>
            <span>{{ row.pattern }}</span>
          </div>
          <dl class="rm-dl">
            <div><dt>壳料拆解</dt><dd>{{ row.layers }}</dd></div>
            <div><dt>对应机芯</dt><dd>{{ row.calibre }}</dd></div>
            <div><dt>核验要点</dt><dd>{{ row.check }}</dd></div>
          </dl>
        </div>
      </div>
    </div>
    <a v-if="filtered.length" :href="withBase(find(row.model).url)">进入 {{ row.model }} 单表专章 →</a>
  </section>
</template>

<style scoped>
.rm-search {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 0.92em;
}
.rm-search:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}
.rm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(5.6em, 1fr));
  gap: 6px;
}
.rm-grid button {
  text-align: center;
  font-family: var(--vp-font-family-mono);
  font-size: 0.88em;
  padding: 6px 4px;
}
.rm-detail-body {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}
.rm-thumb :deep(.pp-photo) {
  aspect-ratio: 3 / 4;
  background: var(--reading-photo-mat, var(--vp-c-bg-soft));
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
}
.rm-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
  margin-bottom: 8px;
}
.rm-head strong {
  font-family: var(--vp-font-family-mono);
  font-size: 1.04em;
}
.rm-head span {
  font-size: 0.86em;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.rm-dl {
  margin: 0;
}
.rm-dl div {
  display: grid;
  grid-template-columns: 4.8em minmax(0, 1fr);
  gap: 8px;
  padding: 5px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.rm-dl dt {
  font-size: 0.88em;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.rm-dl dd {
  margin: 0;
  font-size: 0.93em;
}
@media (max-width: 560px) {
  .rm-detail-body {
    grid-template-columns: 1fr;
  }
  .rm-thumb {
    max-width: 140px;
    margin: 0 auto;
    width: 100%;
  }
}
</style>
