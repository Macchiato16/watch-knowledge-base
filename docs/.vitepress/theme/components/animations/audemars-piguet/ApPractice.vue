<script setup lang="ts">
import PhotoPractice, { type Drill } from '../../PhotoPractice.vue'
import { profiles, dials, link, landmark, models, path, target } from './catalog'
import { topics, related } from './topics'
const props = defineProps<{ topic?: string }>()
const ids = props.topic ? topics[props.topic].ids : models
const questions: Record<string, [string, string, string, string]> = {
  '15202': [
    '2121 如何让日期前进？',
    '拨针跨过午夜',
    '使用独立快调档',
    '2121 没有独立快调档，需用调时机构带动日历。',
  ],
  '16202': [
    '和 2121 相比，7121 多了什么？',
    '独立快调日期',
    '中央秒针',
    '两代都只有时分针。7121 可单独调整日期。',
  ],
  '15500': [
    '这枚 41 毫米大三针的分钟刻度印在哪里？',
    '独立光滑外环',
    '格纹上',
    '观察时标外侧，方格纹在分轨内侧结束。',
  ],
  '15510': [
    '常规版没有 50 YEARS 字样，机芯变了吗？',
    '仍是 4302',
    '变成 5900',
    '周年摆陀是特定批次的配置，5900 用于 37 毫米款。',
  ],
  '15407': ['两枚摆轮如何运动？', '共轴同步', '相互独立', '两枚摆轮和两根游丝共用摆轴，不能分别调两地时间。'],
  '15416': [
    '背面大块扇形件有什么作用？',
    '自动上链',
    '显示第二时区',
    '它是自动陀。真正的双摆轮在同一根摆轴上。',
  ],
  '26331': [
    '运行中可以直接按下键重新计时吗？',
    '先停再归零',
    '可以飞返',
    '2385 是普通计时。先按上键暂停，再用下键归零。',
  ],
  '26239': ['哪一侧读 30 分钟累计？', '9 点', '3 点', '虽然还有三层标识，内部已换成 4401。3 点读小时。'],
  '26240': [
    '运行时按下计时下键会怎样？',
    '归零后立即再计时',
    '停在原读数',
    '4401 有飞返功能。停止后按下键则只归零。',
  ],
  '15550': ['37 毫米无钻款搭载哪枚机芯？', '5900', '5800', '这组 37 毫米三针款同用 5900。'],
  '15551': [
    '仅凭 40 颗钻能判断 37 毫米吗？',
    '还要核对尺寸',
    '可以直接判断',
    '77451 也有每段五颗的钻圈。还要核对编号与机芯。',
  ],
  '77350': [
    '怎样和 67650 双针石英区分？',
    '找中央秒针和透底',
    '只看八角轮廓',
    '图中 77350CE 采用 5800 自动机芯。',
  ],
  '77451': [
    '34 毫米的这枚钻圈款采用什么机芯？',
    '5800 自动',
    '2713 石英',
    '中央有细长秒针，背面可见自动陀。',
  ],
  '67650': [
    '这枚 33 毫米表正常走时时有秒针吗？',
    '没有',
    '有中央秒针',
    '石英双针只有时、分针，不能因为没有秒针就判断停走。',
  ],
  '15720': [
    '测经过时间，内圈三角先对准什么？',
    '分针',
    '时针',
    '10 点表冠控制内圈。对准分针后再读经过的分钟数。',
  ],
  '26238': ['12 点的计时盘读什么？', '累计小时', '运行小秒', '6 点读小秒，9 点累计分钟，日期在 3 点。'],
  '26231': [
    '横排计时盘的右边小盘读什么？',
    '累计分钟',
    '累计小时',
    '2385 在 3 点累计 30 分钟，9 点累计 12 小时。',
  ],
}
const bank: Record<string, Drill> = {}
for (const id of models) bank[id] = [profiles[id].find, ...questions[id]]
const nearest = (id: string) => related([id, profiles[id].other])[0] ?? related([id])[0]
function hint(id: string) {
  const p = profiles[id]
  if (p.family === 'jumbo')
    return id === '15202' ? '补充线索 · 无独立日历快调档。' : '补充线索 · 超薄双针，可独立快调日期。'
  const size = '表径 ' + p.size + ' mm'
  return p.family === 'chrono' ? size + ' · ' + (p.cal === '2385' ? '实心底盖' : '透明底盖') : size
}
</script>
<template>
  <PhotoPractice
    :ids="ids"
    :count="models.length"
    :bank="bank"
    :landmark="landmark"
    :scoped="!!topic"
    storage-key="ap-practice-v1"
    :all-url="path('#ap-quiz')"
    :pool="(id) => nearest(id).ids"
    :prefer="(id) => profiles[id].other"
    :frame="(id) => dials[id]"
    :targets="(id) => dials[id].points.map((_, i) => target(id, i))"
    :label="(id) => id"
    :context="hint"
    :clue="(id) => profiles[id].summary"
    :single="link"
    :compare="(id) => path(nearest(id).slug)"
  />
</template>
