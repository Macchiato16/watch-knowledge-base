<script setup lang="ts">
import PhotoPractice, { type Drill } from '../../PhotoPractice.vue'
import { profiles, dials, link, landmark, models, path, target } from './catalog'
import { topics, related } from './topics'
const props = defineProps<{ topic?: string }>()
const ids = props.topic ? topics[props.topic].ids : models
type Question = [string, string, string, string]
const questions: Record<string, Question> = {
  '116500ln': [
    '正常走时时，哪根针始终走动？',
    '6 点小秒',
    '中央计时秒针',
    '上键控制中央计时针。暂停后，6 点小秒仍在走。',
  ],
  '126500ln': [
    '计时结束，怎样归零？',
    '上键暂停再按下键',
    '运行中直接按下键',
    '下键用于停止后的归零，迪通拿没有飞返。',
  ],
  '116505': ['3 点小盘读什么？', '累计分钟', '走时小秒', '30 分钟走完一圈，超过一圈还要看 9 点的小时累计。'],
  '126505': ['哪个位置能读到累计小时？', '9 点小盘', '6 点小盘', '9 点累计 12 小时，6 点显示走时小秒。'],
  '116508': [
    '黄金外圈的大数字用来读什么？',
    '平均速度',
    '第二时区',
    '用计时秒针记录走完一个单位距离所用的时间，再查测速刻度。',
  ],
  '126508': [
    '停止后想接着累计，要按哪一个键？',
    '上键',
    '下键',
    '上键继续累计，下键会清空已停止的计时读数。',
  ],
  '116515ln': [
    '按把锁紧时，使用前要做什么？',
    '旋松按把锁套',
    '拉出表冠',
    '计时按钮和调时表冠是分开的部件。',
  ],
  '116518ln': [
    '计时 75 秒后，3 点小盘读几分钟？',
    '1 分钟',
    '15 分钟',
    '中央针已走一圈又 15 秒，小盘累计 1 分钟。',
  ],
  '126518ln': [
    '计时归零后，哪根针仍走动？',
    '走时小秒',
    '中央计时秒针',
    '中央细针回到 12 点位置，6 点小秒不停。',
  ],
  '126506': ['哪处能直接观察金色自动陀？', '透明底盖', '陶瓷外圈', '本款用蓝宝石透明底盖展示 4131 机芯。'],
  '116595rbow': [
    '宝石圈代替了哪种刻度？',
    '测速刻度',
    '星期刻度',
    '仍能使用计时功能，但圈口没有常规测速数字。',
  ],
  '126599rbow': [
    '彩色圈能否像潜水圈一样转动计时？',
    '不能',
    '可以',
    '本款用右侧计时按把和三个小盘配合读数。',
  ],
  '126710blro': ['红色箭头针多久转一圈？', '24 小时', '12 小时', '外圈归正时，红箭头指示基准时间。'],
  '126710blnr': [
    '独立调当地时针时，蓝色箭头针会跳吗？',
    '不会',
    '一起跳时',
    '当地短时针独立跳动，基准时间不受影响。',
  ],
  '126710grnr': [
    '临时看第三时区要动哪里？',
    '旋转 24 小时圈',
    '快调日期',
    '将外圈相对基准时间转过相应时差，读绿色箭头。',
  ],
  '126720vtnr': [
    '当地时针跨午夜后，哪里显示新日期？',
    '左侧 9 点',
    '右侧 3 点',
    '本款表冠与放大镜均在左侧。',
  ],
  '126711chnr': ['拨动外圈会改变日期吗？', '不会', '会', '外圈只改变读数基准，日期随当地时间变化。'],
  '126715chnr': [
    '调当地时间时，哪根针独立跳动？',
    '短时针',
    '箭头针',
    '玫瑰金色箭头指示基准时间，短时针每次跳一小时。',
  ],
  '126610ln': ['分钟圈允许向哪个方向转动？', '逆时针', '双向', '零位三角对齐分针后，沿圈读经过的分钟数。'],
  '126610lv': ['使用外圈计时，零位先对准哪里？', '分针', '时针', '对齐分针后再推进时间，观察外圈分钟刻度。'],
  '126655': ['黑色浮雕圈怎样转动？', '双向', '仅逆时针', '游艇名仕为双向分钟圈，潜航者为单向。'],
  '126334': ['这款表的日历显示包含星期吗？', '只有日期', '同时显示星期', '3 点开窗，12 点没有弧形星期窗。'],
  '128238': [
    '表冠在快调档怎样单独调整星期？',
    '逆时针旋转',
    '顺时针旋转',
    '星期日历型快调档顺时针调日期，逆时针调星期。',
  ],
  '228238': [
    '正常走时跨过午夜时哪些显示会推进？',
    '星期和日期',
    '仅日期',
    '上面的弧形窗与右侧日期窗一起进到下一天。',
  ],
}
const bank: Record<string, Drill> = {}
for (const id of models) bank[id] = [profiles[id].find, ...questions[id]]
const nearest = (id: string) => related([id])[0]
</script>
<template>
  <PhotoPractice
    class="rolex-practice"
    :ids="ids"
    :count="models.length"
    :bank="bank"
    :landmark="landmark"
    :scoped="!!topic"
    storage-key="rolex-practice-v1"
    :all-url="path('#rolex-quiz')"
    :pool="(id) => nearest(id).ids"
    :prefer="(id) => profiles[id].other"
    :frame="(id) => dials[id]"
    :targets="(id) => dials[id].points.map((_, i) => target(id, i))"
    :label="(id) => id.toUpperCase()"
    :clue="(id) => profiles[id].find + '。' + dials[id].points[landmark[id]][3]"
    :single="link"
    :compare="(id) => path(nearest(id).slug)"
  />
</template>
