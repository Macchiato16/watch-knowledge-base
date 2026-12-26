<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../course/variants.data'
const examples = [
  {
    code: '126500LN-0001',
    photo: '/images/general/materials/ceramic/rolex-daytona-126500ln-ceramic.jpg',
    text: '比较黑陶瓷圈外侧的金属细边和 116500LN 的表耳。',
  },
  {
    code: '116518LN-0048',
    photo: '/images/brands/rolex/study/116518ln-0048-front.jpg',
    text: '第 5 位 1 为胶带固定端片不可直改全金链带；Oysterflex 两段字母码须分别核对。',
  },
  {
    code: '116508-0013',
    photo: '/images/general/materials/yellow-gold/rolex-daytona-116508-green-gold.jpg',
    text: '先核实绿盘和红色刻度，再查白牌、服务单与换盘记录。',
  },
  {
    code: '126506-0002',
    photo: '/images/brands/rolex/daytona-new/rolex-daytona-126506-0002.jpg',
    text: '铂金壳、冰蓝盘。放大看长方钻时标，再与普通时标款对照。',
  },
  {
    code: '116595RBOW-0001',
    photo: '/images/general/craftsmanship/gem-setting/rainbow-daytona-baguette.jpg',
    text: '顺着彩虹圈看颜色过渡，再确认黑盘、镶钻部位和链带中节。',
  },
  {
    code: '228238-0004',
    photo: '/images/brands/rolex/day-date/rolex-day-date-228238-0004.jpg',
    text: '黄金元首带、黑盘长方钻时标。先确认直径，再对尾码。',
  },
  {
    code: '126334-0028',
    photo: '/images/brands/rolex/dj-sub-ym/m126334-0028.jpg',
    text: '绿色盘面、纪念型五珠带。查中壳和坑纹圈的材料组合。',
  },
  {
    code: '126610LV-0002',
    photo: '/images/brands/rolex/dj-sub-ym/m126610lv-0002.jpg',
    text: '绿色陶瓷圈、黑盘。补拍零点夜光珠和带扣内部。',
  },
  {
    code: '126720VTNR-0001',
    photo: '/images/brands/rolex/gmt-master-ii/126720vtnr-0001.jpg',
    text: '找左侧表冠与日期窗，末四位接着对表带。',
  },
  {
    code: '126655-0002',
    photo: '/images/brands/rolex/overview/rolex-yacht-master-126655.jpg',
    text: '外圈为哑光黑色，抛光数字凸起，翻面看表带内衬。',
  },
]
const searchQuery = ref(''),
  category = ref('全部')
const choices = computed(() => {
  const q = searchQuery.value
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '')
    .replace(/^M(?=[0-9])/, '')
  return examples.filter((item, i) => {
    const group = i < 5 ? '迪通拿' : i < 7 ? '日志与星期' : '运动款'
    const v = data.find((r) => r.code === item.code)
    const haystack = (item.code + item.text + (v?.series ?? '') + (v?.name ?? '') + (v?.strap ?? '')).toUpperCase()
    return (category.value === '全部' || group === category.value) && haystack.includes(q)
  })
})
const selected = ref(examples[0])
const current = computed(() => (choices.value.includes(selected.value) ? selected.value : choices.value[0]))
const model = computed(() => data.find((r) => r.code === current.value?.code))
const materialMap: Record<string, string> = {
  '0': '蚝式钢（Oystersteel）',
  '1': '永恒玫瑰金钢（钢 + 18K 玫瑰金）',
  '2': '铂金钢（Rolesium：钢壳 + 950 铂金圈）',
  '3': '黄金钢（钢 + 18K 黄金）',
  '4': '白色黄金钢（钢壳钢带 + 18K 白金圈，白色黄金用在表圈）',
  '5': '18K 永恒玫瑰金',
  '6': '950 铂金',
  '7': 'RLX 钛金属（5 级钛，如 126067 / 226627；早期古董 4–5 位型号曾代表 14K 黄金）',
  '8': '18K 黄金',
  '9': '18K 白色黄金',
}

const bezelSuffixMap: Record<string, string> = {
  LN: 'Lunette Noire（黑色外圈）',
  LV: 'Lunette Verte（绿色外圈）',
  LB: 'Lunette Bleue（蓝色外圈）',
  BLRO: 'Bleu / Rouge（红蓝双色“百事圈”）',
  BLNR: 'Bleu / Noir（蓝黑双色“国米圈”）',
  GRNR: 'Gris / Noir（灰黑双色“皮蛋圈”）',
  CHNR: 'Chocolat / Noir（棕黑双色“沙士圈”）',
  VTNR: 'Vert / Noir（绿黑双色“雪碧圈”）',
  RBOW: 'Rainbow（原厂彩虹渐变蓝宝石圈）',
  RBR: 'Ronds Brillants（原厂圆钻外圈）',
  TBR: 'Tessellé Brillants（原厂梯形方钻外圈）',
  SARU: 'Saphir / Rubis（原厂红蓝宝石彩宝外圈）',
  SANR: 'Saphir / Noir（原厂黑蓝宝石彩宝外圈）',
  SACO: 'Saphir / Cognac（原厂干邑色蓝宝石外圈）',
  SATS: 'Saphir / Tsavorite（原厂 32 蓝宝 + 8 沙弗莱石 + 1 钻外圈）',
  GV: 'Glace Verte（原厂绿色蓝宝石水晶表镜，如格磁型 116400GV）',
}

const liveQuickDecode = computed(() => {
  const raw = searchQuery.value.trim().toUpperCase().replace(/\s+/g, '')
  if (!raw || raw.length < 5) return null
  const match = raw.match(/^M?(\d{5,6})([A-Z]{2,4})?(-\d{4})?$/)
  if (!match) return null
  const baseDigits = match[1]
  const suffix = match[2] || ''
  const lastDigit = baseDigits[baseDigits.length - 1]
  const genNote = baseDigits.length === 5 ? '5 位经典老代（多为铝圈 / 31xx 或 4030）' : '6 位现代款'
  const matText = materialMap[lastDigit]
  const suffixText = suffix ? bezelSuffixMap[suffix] || `后缀 ${suffix}` : '无外圈字母后缀'
  return {
    baseDigits,
    genNote,
    lastDigit,
    matText,
    suffix,
    suffixText,
  }
})
</script>
<template>
  <section class="pp-lab pp-stack academy" aria-label="劳力士编号速查">
    <div class="pp-row">
      <button
        v-for="s in ['全部', '迪通拿', '日志与星期', '运动款']"
        :key="s"
        @click="category = s"
        :aria-pressed="category === s"
      >
        {{ s }}
      </button>
    </div>
    <input type="search" v-model="searchQuery" aria-label="六位表头或外圈后缀" placeholder="例如 126710BLRO" />
    <div v-if="liveQuickDecode" class="pp-note">
      {{ liveQuickDecode.baseDigits }}（{{ liveQuickDecode.genNote }}）· 末位 {{ liveQuickDecode.lastDigit }} 对应{{ liveQuickDecode.matText }} ·
      {{ liveQuickDecode.suffixText }}
    </div>
    <div class="pp-row">
      <button v-for="item in choices" :key="item.code" @click="selected = item" :aria-pressed="current === item">
        {{ item.code }}
      </button>
    </div>
    <div v-if="current && model" class="pp-split">
      <div class="frame"><img :src="withBase(current.photo)" :alt="model.code" /></div>
      <div class="stack">
        <b>{{ model.series }} · {{ current.code }}</b>
        <span>{{ model.metal }} · {{ model.strap }} · {{ model.name }}</span>
        <span>{{ current.text }}</span><a :href="withBase(model.url)">看实物专章 →</a>
      </div>
    </div>
    <span v-else>这十个示例里没有匹配项，可以到上方查完整配置。</span>
  </section>
</template>
