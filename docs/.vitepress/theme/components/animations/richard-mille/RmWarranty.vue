<script setup lang="ts">
import { computed, ref } from 'vue'
import './diagram.css'

const tabs = ['保修判定', '防伪与编号', '附件清点']
const tab = ref(0)
const sources = ['新表 3+2', '新表附条件 5 年', '官方二手 Pre-Owned', '区块链数字护照']
const source = ref(0)
const used = computed(() => source.value === 2)
const digital = computed(() => source.value === 3)
const months = ref(42)
const limit = computed(() => used.value ? 24 : 60)
const checks = ref<string[]>([])
function toggle(list: string[], key: string) {
  const i = list.indexOf(key)
  if (i < 0) list.push(key)
  else list.splice(i, 1)
}
function selectSource(i: number) {
  if (source.value === i) return
  source.value = i
  months.value = i === 2 ? 12 : 42
  checks.value = []
}
const controls = computed(() => [
  ...[
    ['第 3 年授权防水检测记录已核', '同步完成规定授权服务及延保签注'],
    ['第 3 年授权防水检测已核', '同期授权保养已核'],
    ['官方二手保修证及起算日已核'],
    ['现场核对编号及无报失状态', '买方已接收数字证书', '官方记录显示仍在保']
  ][source.value],
  '发现非授权拆修痕迹'
])
const checked = (i: number) => checks.value.includes(controls.value[i])
const risk = computed(() => checked(controls.value.length - 1))
const eligible = computed(() => checked(0) && checked(1))
const status = computed(() => {
  if (risk.value) return ['停单复核', '疑似非授权拆修，确认属实则失保。', '留存痕迹，送授权网点核实。']
  if (digital.value) {
    if (!checked(0) || !checked(1)) return ['暂缓结算', '编号、报失状态或过户尚未核清。', '现场查验并确认买方接收，存疑联系精品店。']
    return checked(2) ? ['记录显示在保', '数字过户不重算期限。', '登记有效期与官服记录。']
      : ['保期待核', '数字证书不能单独证明仍在保。', '查官方保修记录及截止日。']
  }
  if (used.value && !checked(0)) return ['起算日待核', '普通转售不享有新的 24 个月。', '核对授权二手保修证、真品证书和服务册。']
  if (months.value >= limit.value) return ['已达保期上限', '按整月推算已满 ' + limit.value + ' 个月。', '按凭证核准到期日，不计剩余保期。']
  if (used.value) return ['二手保期内', '独立 24 个月国际保修。', '登记认证销售日期及剩余期限。']
  if (months.value < 36) return ['首三年内', '尚未到三年节点。', '核对签售日，按原件条款提前预约授权服务。']
  if (!eligible.value) return ['后两年待核', source.value === 0 ? '早期 3+2 须在满三年前同时核清防水检测与规定授权服务延保签注。' : '本版要求每三年授权保养并检测防水，缺一不可。', '调取服务册内页与工单，未核清不按在保估价。']
  return ['五年期内', source.value === 0 ? '已确认延保资格，期限从首售起算。' : '已核对本版两项服务条件。', '核准截止日，按条款办理转手通知。']
})
const points = [
  { x: 76, y: 14, title: '保修条款', tip: '先读 Conditions。找起算日、服务周期和转手条件，别只看“5 年”。' },
  { x: 26, y: 35, title: '机芯底纹', tip: '放大看酒桶轮廓和齿轮线条。填字处若底纹中断、纤维起毛，查擦改。' },
  { x: 88, y: 47, title: '全息标识', tip: '斜光转动看反光变化和边缘揭贴痕迹，与同版原件比对。' },
  { x: 26, y: 61, title: '型号与编号', tip: '沿型号、材质和编号栏查墨色断层与补笔。未列机芯号时另查官服记录。' },
  { x: 69, y: 86, title: '钢印与签售', tip: '对照正反面压痕，核日期、店章及签字。空白、涂改或签售异常先停单。' }
]
const point = ref(0)
const fields = ['壳号', '限量号', '机芯独立号']
const examples = ['/002', '009/140', '51284', 'CRMC1']
const field = ref(0)
const answers = ref([-1, -1, -1])

const models = [
  ['手动经典', '035 / 35-01 / 055'],
  ['自动与计时', '35-02 / 11-03 / 72-01'],
  ['女装链带与镶钻', '07-01'],
  ['数字护照', '43-01 / UP-01 Ferrari']
]
const model = ref(0)
const lists = ref<string[][]>(models.map(() => []))
const items = computed(() => [
  model.value === 3 ? '数字证书与实表编号已现场核对' : '原始保修纸、签售与表证编号已核',
  ['静态盒或原配收置盒', '原配表盒及摇表模块', '原配展示盒', '对应版本专属盒或模块盒'][model.value],
  ...[
    ['激活卡与服务册内页', '原配备用带及扣具'],
    ['激活卡与服务册内页', '电池仓无漏液锈蚀、马达试转正常', '备用带与原厂扣具'],
    ['激活卡与服务册内页', '原镶配置有原厂依据', '在表链节与拆下余节已清点'],
    ['已核无报失并完成链上过户', '数字保修与服务记录已核', '专用配件及旅行袋']
  ][model.value],
  '外箱、资料夹及对应说明书'
])
const list = computed(() => lists.value[model.value])
const missing = computed(() => items.value.filter(item => !list.value.includes(item)))
const alert = '发现涂改、编号冲突、无原镶依据、报失或拒验'
const grade = computed(() => {
  const has = (i: number) => list.value.includes(items.value[i])
  if (list.value.includes(alert)) return '高危停单复核'
  if (!list.value.length) return '待核查 · 请逐项勾选'
  if (model.value === 3 && (!has(0) || !has(2))) return '数字核心未核清 · 暂缓结算'
  if (!has(0)) return has(1) ? '有盒无证' : '单表（同无证档）'
  if (model.value === 2 && !has(3)) return '盒证已核 · 待补核原镶依据'
  if (!has(1)) return '有证缺盒'
  return missing.value.length ? '核心盒证已核 · 其余待清点' : '标准大全套'
})
</script>

<template>
  <section class="rm-visual bench" aria-label="理查米尔收表核验工作台">
    <div class="three">
      <button v-for="(t,i) in tabs" :key="t" type="button" :aria-pressed="tab === i" @click="tab = i">{{ t }}</button>
    </div>
    <template v-if="tab === 0">
      <div class="two">
        <button v-for="(s,i) in sources" :key="s" type="button" :aria-pressed="source === i" @click="selectSource(i)">{{ s }}</button>
      </div>
      <article>
        <svg viewBox="0 0 320 84" role="img" :aria-label="sources[source] + ' · ' + status[0]">
          <template v-if="digital">
            <g v-for="(label,i) in ['现场实查','过户接收','核实保期']" :key="label" :transform="'translate(' + (54+i*106) + ' 32)'">
              <path d="M-44 0H44" stroke-width="6" :stroke="checked(i) && !risk ? 'var(--vp-c-brand-1)' : 'var(--vp-c-warning-1)'" :stroke-dasharray="checked(i) ? 'none' : '5 4'"/>
              <text y="29">{{ label }}</text>
            </g>
          </template>
          <template v-else>
            <g :stroke="risk ? 'var(--vp-c-danger-1)' : 'var(--vp-c-brand-1)'" stroke-width="6">
              <path :d="used ? 'M30 40H290' : 'M30 40H186'" :stroke-dasharray="used && !checked(0) ? '6 4' : 'none'"/>
              <path v-if="!used" d="M186 40H290" :stroke="!risk && !eligible ? 'var(--vp-c-warning-1)' : undefined" :stroke-dasharray="eligible ? 'none' : '6 4'"/>
            </g>
            <circle :cx="30 + 260*Math.min(months/limit,1)" cy="40" r="7" stroke="var(--vp-c-bg)" stroke-width="2"/>
            <text x="30" y="22">0</text><text v-if="!used" x="186" y="22">3 年</text>
            <text x="285" y="22">{{ used ? '24 月' : '5 年' }}</text>
            <text x="160" y="70">{{ used ? '认证销售起算 · 独立保期' : eligible ? '已核服务条件' : '虚线段须核实服务条件' }}</text>
          </template>
        </svg>
        <label v-if="!digital">距{{ used ? '认证销售' : '首售' }} <b class="accent">{{ months }} 个月</b>
          <input v-model.number="months" type="range" min="0" :max="limit + 12">
        </label>
      </article>
      <div class="stack">
        <button v-for="(c,i) in controls" :key="c" type="button" :aria-pressed="checked(i)" :class="{danger:i===controls.length-1}" @click="toggle(checks,c)">{{ c }}</button>
      </div>
      <article aria-live="polite"><strong :class="risk ? 'red' : 'accent'">{{ status[0] }}</strong> · {{ status[1] }}<small>收表动作　{{ status[2] }}</small></article>
    </template>
    <template v-else-if="tab === 1">
      <div class="paper-grid">
        <div class="paper">
          <svg viewBox="0 0 240 340" aria-label="A4 五年版字段示意" role="img">
            <rect x="2" y="2" width="236" height="336" rx="5" fill="var(--vp-c-bg)" stroke="var(--vp-c-divider)"/>
            <g fill="none" stroke="currentColor" opacity=".22">
              <path d="M54 55Q120 35 186 55Q226 158 186 258Q120 278 54 258Q14 158 54 55Z"/>
              <g v-for="(p,i) in ['91 121','149 165','92 207']" :key="i" :transform="'translate('+p+')'">
                <circle r="34" stroke-width="5" stroke-dasharray="4 3"/><circle r="29"/><circle r="10"/>
                <path v-for="n in 6" :key="n" d="M10 0H29" :transform="'rotate('+n*60+')'"/>
              </g>
            </g>
            <g fill="var(--vp-c-brand-1)" opacity=".45">
              <path v-for="n in 23" :key="n" :transform="'translate(217 '+n*12+')'" d="M0 8L12 0V10L0 18Z"/>
            </g>
            <text x="110" y="33" font-weight="700">WARRANTY</text>
            <text x="110" y="61">Conditions</text>
            <path v-for="n in 6" :key="n" :d="'M50 '+(65+n*10)+'h124'" stroke="currentColor" opacity=".48"/>
            <text x="117" y="177">型号 / 材质</text><text x="117" y="216">腕表编号</text>
            <path d="M50 188H190M50 227H190M110 310H205" stroke="currentColor"/>
            <g stroke="currentColor" fill="none"><circle cx="62" cy="288" r="24"/><circle cx="62" cy="288" r="20"/></g>
            <text x="62" y="293">印</text><text x="145" y="265">日期 · 店章</text>
            <path d="M108 299q40-49 11-1t18-8l-3 12 20-12" stroke="currentColor" fill="none"/>
          </svg>
          <button v-for="(p,i) in points" :key="p.title" type="button" :style="{left:p.x+'%',top:p.y+'%'}" :aria-label="p.title" :aria-pressed="point===i" @click="point=i">{{ i+1 }}</button>
        </div>
        <article aria-live="polite"><small>A4 示意 · 点选编号</small><strong class="accent">{{ point+1 }} / 5　{{ points[point].title }}</strong><div>{{ points[point].tip }}</div></article>
      </div>
      <b>先选登记栏，再选实物刻字</b>
      <div class="three">
        <button v-for="(f,i) in fields" :key="f" type="button" :aria-pressed="field===i" @click="field=i">{{ f }}<small>{{ examples[answers[i]] || '待填' }}</small></button>
      </div>
      <div class="two">
        <button v-for="i in [3,1,0,2]" :key="i" type="button" :aria-pressed="answers[field]===i" @click="answers[field]=i">{{ examples[i] }}</button>
      </div>
      <article aria-live="polite">{{ answers[field] === 3 ? 'CRMC1 是机芯型号，不能填入编号栏。' : answers[field] < 0 ? '各列为独立示例，三号无需相同。' : answers[field] === field ? '本栏正确。' : '错栏，应填入' + fields[answers[field]] + '。' }} 已核对 {{ answers.filter((a,i)=>a===i).length }}/3</article>
    </template>
    <template v-else>
      <div class="two">
        <button v-for="([name,refs],i) in models" :key="name" type="button" :aria-pressed="model===i" @click="model=i">{{ name }}<small>{{ refs }}</small></button>
      </div>
      <small>按示例配置练习，未勾项暂按缺失处理。实收以交付清单为准；女装示例为原镶链带款，自动示例配摇表器。</small>
      <div class="stack">
        <button v-for="item in [...items,alert]" :key="item" type="button" :class="{danger:item===alert}" :aria-pressed="list.includes(item)" @click="toggle(list,item)">{{ item }}</button>
      </div>
      <article aria-live="polite">
        <strong :class="grade==='高危停单复核' ? 'red' : grade.includes('暂缓') || grade.includes('待补核') ? 'amber' : 'accent'">{{ grade }}</strong> · {{ items.length-missing.length }}/{{ items.length }}
        <small v-if="list.includes(alert)">异常优先，暂停结算并联系品牌核实。</small>
        <small v-else-if="grade.includes('暂缓') && model===3">数字护照须先现场核对编号、确认无报失并落实链上过户，未完成前暂缓结算；如卖家拒验或有报失请勾选最下方风险项。</small>
        <small v-else-if="grade.includes('待补核') && model===2">原镶表款须核清原厂镶钻依据方可放行；若核实为后镶或无依据，请勾选最下方风险项停单。</small>
        <small v-if="missing.length">待核或缺失　{{ missing.join('、') }}</small>
      </article>
      <button type="button" @click="lists[model]=[]">重置本款</button>
    </template>
  </section>
</template>

<style scoped>
.bench, .two, .three, .stack, .paper-grid { display:grid; gap:8px; grid-template-columns:minmax(0,1fr); }
.bench { gap:14px; }
.two { grid-template-columns:repeat(2,minmax(0,1fr)); }
.three { grid-template-columns:repeat(3,minmax(0,1fr)); }
.bench button { font-size:.9em; line-height:1.45; cursor:pointer; }
.bench article { padding:14px; }
.bench input { width:100%; display:block; height:44px; margin:0; accent-color:var(--vp-c-brand-1); }
.bench input:focus-visible { outline:2px solid var(--vp-c-brand-1); }
.stack button { display:flex; align-items:center; text-align:left; gap:10px; padding:8px 12px; }
.stack button::before { content:''; flex:none; width:18px; height:18px; border:1px solid currentColor; border-radius:5px; text-align:center; line-height:18px; }
.stack button[aria-pressed=true]::before { content:'✓'; }
.bench .danger[aria-pressed=true] { color:var(--vp-c-danger-1); background:var(--vp-c-danger-soft); border-color:var(--vp-c-danger-1); }
.red { color:var(--vp-c-danger-1); }
.amber { color:var(--vp-c-warning-1); }
.paper { position:relative; width:min(90%,240px); margin:auto; }
.paper button { position:absolute; transform:translate(-50%,-50%); width:44px; height:44px; padding:0; border-radius:50%; }
.paper button[aria-pressed=true] { background:var(--vp-c-bg); color:var(--vp-c-brand-1); box-shadow:inset 0 0 0 3px var(--vp-c-brand-1); }
.paper-grid { align-items:center; }
.paper-grid strong { display:block; margin:6px 0; }
@container (min-width: 495px) {
  .paper-grid { grid-template-columns: 250px 1fr; gap:16px; }
}
</style>
