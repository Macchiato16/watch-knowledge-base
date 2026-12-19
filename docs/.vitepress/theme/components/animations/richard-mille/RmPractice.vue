<script setup lang="ts">
import PhotoPractice, { type Drill } from '../../PhotoPractice.vue'
import { allIds, clues, detail, labIds, landmark, point, photo, root } from './comparison'
import { richardMille } from './study'
import { groups, related, groupPath } from './groups'
const bank: Record<string, Drill> = {
  '07-01': [
    '中央实心饰片',
    '调时前要怎样操作？',
    '拔出表冠',
    '按右下选择键',
    '右下方没有独立按键，采用拔拉式表冠。',
  ],
  '07-04': [
    '4 点位选择键',
    '要切换到 H 档，先用哪个部件？',
    '4 点选择键',
    '拔拉表冠',
    '按键切档后看 6 点方向的竖排字母。',
  ],
  '011': [
    '浅色斜切计时按把',
    '计时运行中按右下键会怎样？',
    '从零重新计时',
    '定格追针',
    '这是飞返计时，右下按把可在运行中重新起计。',
  ],
  '11-03': [
    '带黄色胶圈的表冠',
    '如何在计时中立即开始下一段？',
    '按 4 点飞返键',
    '按 10 点追针键',
    '右下按把控制飞返，左上没有追针键。',
  ],
  '11-05': ['左侧 GMT 快调键', '9 点按键调整什么？', '第二时区', '月份', '第二时区由中央箭头指示。'],
  '035': [
    '红字 RM035 小牌',
    '图中 8 颗螺丝的标准款怎样上链？',
    '手动上链',
    '自动上链',
    '标准款是合金密底。部分陶瓷限量款改为透底，仍为手动。',
  ],
  '35-01': [
    '末尾为 01 的 RAFA 铭牌',
    '这款表翻到背面能看到什么？',
    '碳纤维密底',
    '扇形自动陀',
    'RMUL3 是手动上链机芯。',
  ],
  '35-02': [
    '末尾为 02 的 RAFA 铭牌',
    '谁可以调节可变几何摆陀的配重？',
    '制表师',
    '佩戴者按运动键',
    '这款没有运动键，调节配重需要打开底盖。',
  ],
  '35-03': [
    '6 点 OFF / ON 状态牌',
    '按 7 点键切到 OFF 后会怎样？',
    '暂停自动上链',
    '停止走时',
    '两片配重展开，机芯仍可靠已有动力运行。',
  ],
  '055': [
    '白色对称表壳内的留空',
    '这款透底表如何上链？',
    '手动旋转表冠',
    '摆腕自动上链',
    '背面能看到机芯，找不到自动陀。',
  ],
  '61-01': [
    '靠下的彩色横桥',
    '透底内有没有自动摆陀？',
    '没有，手动上链',
    '有，可切换运动模式',
    '两道横桥位于正面，翻到表背也看不到自动陀。',
  ],
  '65-01': [
    '11 点日期窗',
    '计时中要读一个分段，按哪里？',
    '10 点追针键',
    '4 点归零键',
    '10 点定格蓝针，主针继续计时。',
  ],
  '67-01': [
    '5 点日期窗',
    '拉到 D 档后转动表冠会怎样？',
    '调整日期',
    '调整时分',
    '右上档位指示 D 对应右下日期窗。',
  ],
  '67-02': ['彩绘交叉桥板', '拉出表冠进入什么状态？', '调时', '快调日期', '没有日期窗，也省去了日期档。'],
  '72-01': ['7 点日期窗', '哪一侧的按把用于飞返？', '右下方', '左上方', '右下按把可在计时中归零重启。'],
}
const props = defineProps<{ group?: string }>()
const dark = props.group === 'carbon'
const ids = props.group ? groups[props.group].ids : allIds
const targets = (id: string) => richardMille.dials[id].points.map((_, n) => point(id, n, dark)!)
const single = (id: string, op: boolean) => detail(id) + (op && labIds.includes(id) ? '#rm-lab' : '#rm-dial')
</script>
<template>
  <PhotoPractice
    class="rm-practice"
    :ids="ids"
    :count="allIds.length"
    :bank="bank"
    :landmark="landmark"
    :scoped="!!group"
    storage-key="rm-practice-v1"
    :all-url="root + 'comparisons/#rm-quiz'"
    :pool="(id) => related([id])[0]?.ids || allIds"
    :prefer="(id) => richardMille.match[id][0]"
    :frame="(id, focus) => photo(id, focus, dark)"
    :targets="targets"
    :label="(id) => 'RM ' + id"
    :clue="(id) => clues[id] + '。'"
    :single="single"
    :compare="(id) => (related([id]).length ? groupPath(related([id])[0]) : '')"
  />
</template>
