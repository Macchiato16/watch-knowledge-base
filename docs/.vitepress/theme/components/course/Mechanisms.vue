<script setup lang="ts">
import { computed, ref, defineAsyncComponent } from 'vue'
import { useData, withBase } from 'vitepress'
import { find } from './recognition'
import './course.css'
const ButterflyLab = defineAsyncComponent(() => import('../animations/richard-mille/ButterflyLab.vue'))
const RichardMilleLab = defineAsyncComponent(() => import('../animations/richard-mille/RichardMilleLab.vue'))
const PinionDemo = defineAsyncComponent(() => import('../animations/richard-mille/PinionDemo.vue'))
const ApLab = defineAsyncComponent(() => import('../animations/audemars-piguet/ApLab.vue'))
const RolexLab = defineAsyncComponent(() => import('../animations/rolex/RolexLab.vue'))

const [, brand, file] = useData().page.value.relativePath.split('/')
const movements: Record<string, [string, string, string, string][]> = {
  'richard-mille': [
    ['RM 35-01', 'RMUL3', 'study-rm/rm-35-01-back.png', '手动密底款：背面为实心碳纤维封底（看不到摆陀），须从正面镂空核对桥板与摆轮砝码。'],
    ['RM 35-02', 'RMAL1', 'study-rm/rm-35-02-back.png', '35 组首款自动透底：看中央扇形可变几何摆陀与镂空五级钛桥板。'],
    ['RM 35-03', 'RMAL2', 'study-rm/rm-35-03-back.png', '专利蝶形摆陀：对比左右两片可对称展开的独立配重翼片。'],
    ['RM 11-03', 'RMAC3', 'study-rm/rm-11-03-back.png', '共研自动计时芯：翻背观察可变几何摆陀与计时传动层。'],
    ['RM 72-01', 'CRMC1', 'study-rm/rm-72-01-back.png', '首款 100% 自产飞返计时芯：采用专利双摆动小齿轮离合机制（可在下方启停体验）。'],
  ],
  rolex: [
    ['126334', 'Cal. 3235', 'study/126334-movement.jpg', '密底款（右为开盖实拍）：70h 动储单历主力，认清蓝色 Parachrom 游丝与无卡度内侧 Microstella 砝码。'],
    ['126610LN', 'Cal. 3235', 'study/126610ln-movement.jpg', '密底款（右为开盖实拍）：与日志 126334 共用 3235，盘面 6 点带小皇冠断代标记。'],
    ['228238', 'Cal. 3255', 'study/228238-movement.jpg', '密底款（右为开盖实拍）：32xx 首发旗舰，12 点星期与 3 点日历午夜同步瞬跳；顺看表耳 Au750 印记。'],
    ['126710BLRO', 'Cal. 3285', 'study/126710blro-movement.jpg', '密底款（右为开盖实拍）：真旅行者 GMT 机芯，本地短时针独立跳调并双向带动日历。'],
    ['116500LN', 'Cal. 4130', 'study/116500ln-movement.jpg', '前代密底钢迪（右为开盖实拍）：44 钻、实心自动摆陀、Kif 缓震，导柱轮＋垂直离合。'],
    ['126500LN', 'Cal. 4131', 'study/126500ln-movement.jpg', '新一代密底钢迪（右为开盖实拍）：47 钻、镂空自动陀、Chronergy 擒纵＋Paraflex 缓震与劳力士日内瓦纹。'],
    ['126506', 'Cal. 4131（透底）', 'craftsmanship/rolex-daytona-126506-caseback-cal4131.jpg', '现役常规目录唯一蓝宝石透底运动款：直视 18K 黄金镂空摆陀与 4131 装饰打磨。'],
  ],
  'audemars-piguet': [
    ['15202', '2121', 'study/15202-back.jpg', '双针日历。对照摆陀边缘和夹板。'],
    ['16202', '7121', 'royal-oak/ap-16202-cal7121-caseback.jpg', '新一代 Jumbo，可快调日期。'],
    ['15510', '4302', 'study/15510-back.jpg', '三针日历，观察自动陀与桥板。'],
    ['15407', '3132', 'study/15407-movement.jpg', '在开口中看同轴双摆轮。'],
    ['26240', '4401', 'study/26240-back.jpg', '背透能看到自动陀与飞返计时机芯。'],
  ],
}
const models: Record<string, string[]> = {
  'richard-mille': ['35-03', '07-04', '65-01', '72-01', '11-05'],
  rolex: ['126610ln', '126655', '126710blro', '126500ln', '228238'],
  'audemars-piguet': ['26331', '26240', '15720', '15407'],
}
const list = movements[brand] ?? []
const n = ref(0),
  zoom = ref(false),
  pinionRunning = ref(true),
  row = computed(() => list[n.value]),
  id = computed(() => (models[brand] ?? [])[n.value])
function change(i: number) {
  n.value = i
  zoom.value = false
}
</script>
<template>
  <div v-if="file === 'movements.md'" class="pp-lab pp-stack academy">
    <div class="pp-row">
      <button v-for="([ref], i) in list" :key="i" :aria-pressed="n === i" @click="change(i)">
        {{ ref }}
      </button>
    </div>
    <div class="twins">
      <button
        v-for="(url, k) in [find(row[0]).photo, '/images/brands/' + brand + '/' + row[2]]"
        :key="k"
        class="frame pp-photo"
        @click="zoom = !zoom"
        aria-label="同步切换细节"
      >
        <img
          loading="lazy"
          :style="{ transform: zoom ? 'scale(1.8)' : 'none' }"
          :src="withBase(url)"
          :alt="row[0] + (k ? '图鉴' : '正面')"
        />
      </button>
    </div>
    <div class="pp-note">
      <b>{{ row[1] }}</b>　{{ row[3] }}
    </div>
    <div v-if="brand === 'richard-mille' && row[1] === 'CRMC1'" class="pp-note pp-stack">
      <div class="pp-row">
        <strong>CRMC1 双摆动小齿轮离合演示</strong>
        <button type="button" :aria-pressed="pinionRunning" @click="pinionRunning = !pinionRunning">
          {{ pinionRunning ? '暂停计时（小齿轮分离）' : '启动计时（小齿轮接合）' }}
        </button>
      </div>
      <PinionDemo :running="pinionRunning" />
    </div>
    <a :href="withBase(find(row[0]).url)">查看 {{ row[0] }} 专章 →</a>
  </div>
  <div v-else>
    <div class="pp-lab pp-row">
      <button v-for="(model, i) in models[brand]" :key="model" :aria-pressed="n === i" @click="n = i">
        {{ model.toUpperCase() }}
      </button>
    </div>
    <ButterflyLab v-if="id === '35-03'" />
    <RichardMilleLab v-else-if="brand === 'richard-mille'" :key="id" :model="id as any" />
    <RolexLab v-else-if="brand === 'rolex'" :key="id" :model="id" />
    <ApLab v-else :key="id" :model="id" />
  </div>
</template>
