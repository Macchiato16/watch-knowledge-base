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
    ['15202', 'Cal. 2121', 'study/15202-back.jpg', '初代超薄 Jumbo：2.75 Hz / 40h，外缘红宝石滚轮导轨摆陀，无快调日期、无停秒。'],
    ['16202', 'Cal. 7121', 'royal-oak/ap-16202-cal7121-caseback.jpg', '50 周年换代 Jumbo：4 Hz / 52h，双臂横跨无卡度桥＋新增独立快调日期，但仍无停秒！'],
    ['15500', 'Cal. 4302（常规金陀）', 'study/15500-back.jpg', '上代 41mm 大三针：4 Hz / 70h 停秒，配常规 22K 玫瑰金 AP 镂空摆陀（从未配周年陀）。'],
    ['15510', 'Cal. 4302（50 周年陀）', 'study/15510-back.jpg', '现行 41mm 大三针：与 15500 同芯 70h；图中为 2022 限定 50 YEARS 镀铑摆陀（2023+ 切常规陀）。'],
    ['15720', 'Cal. 4308', 'study/15720-back.jpg', '离岸 300m 潜水专属：4302 同源架构但动储 60h，配发黑处理 22K 玫瑰金镂空摆陀。'],
    ['26331', 'Cal. 2385（密底裸芯）', 'study/26331-movement.jpg', '实心密底款（右为离壳机芯实拍）：FP 1185 血统，3 Hz / 40h，普通计时无飞返。'],
    ['26240', 'Cal. 4401', 'study/26240-back.jpg', '现行自产一体飞返计时：4 Hz / 70h，背透直视导柱轮、垂直离合与三叉归零锤。'],
    ['26238', 'Cal. 4404', 'study/26238-back.jpg', '42mm 离岸纵三眼飞返计时：4401 同源 70h 架构，借模组还原 12/9/6 纵三眼布局。'],
    ['15407', 'Cal. 3132', 'study/15407-movement.jpg', '同轴双摆轮镂空：3 Hz / 45h，单轴上下双摆轮＋180° 反相双游丝抵消位差误差。'],
    ['77350', 'Cal. 5800', 'study/77350-back.jpg', '34mm 全陶瓷自动主力：基于 Vaucher VMF 3002，4 Hz / 50h 停秒（37mm 15550 为 60h Cal. 5900）。'],
  ],
}
const models: Record<string, string[]> = {
  'richard-mille': ['35-03', '07-04', '65-01', '72-01', '11-05'],
  rolex: ['126610ln', '126655', '126710blro', '126500ln', '228238'],
  'audemars-piguet': ['26331', '26240', '26238', '15720', '15202', '16202', '15407'],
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
          :alt="row[0] + (k ? ' 表背 / 机芯' : ' 正面')"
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
