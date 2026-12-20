import { profiles, dials, labels, link, target, alternateNotes } from './catalog'
import { photos, variants } from './photos'
import type { ComparisonSet, Observation } from '../../modelCompare'

function topic(slug: string, title: string, ids: string) {
  return { slug, title, ids: ids.split(' ') }
}
export const topics: Record<string, ReturnType<typeof topic>> = {
  jumbo: topic('royal-oak-jumbo-15202-vs-16202', '15202 / 16202 · 两代 Jumbo 的表背和调历', '15202 16202'),
  steel: topic('royal-oak-41-selfwinding-15500-vs-15510', '15500 / 15510 · 品牌字与分钟轨', '15500 15510'),
  open: topic('royal-oak-openworked-15407-vs-15416', '15407 / 15416 · 双摆轮的钢壳与陶瓷壳', '15407 15416'),
  chrono: topic(
    'royal-oak-chrono-26331-vs-26239-vs-26240',
    '皇家橡树三代计时 · 小盘换位与飞返',
    '26331 26239 26240',
  ),
  small: topic(
    'royal-oak-mid-ladies-15550-15551-77350-77451-67650',
    '33 至 37 毫米 · 石英、自动与钻圈',
    '67650 77350 77451 15550 15551',
  ),
  offshore: topic(
    'royal-oak-vs-offshore-15720-26238-26231',
    '离岸型 · 双冠潜水、纵排与横排计时',
    '15720 26238 26231',
  ),
  bezel: topic('royal-oak-37-15550-vs-15551', '15550 / 15551 · 同尺寸的素圈与钻圈', '15550 15551'),
  diamonds: topic('diamond-bezels-15551-77451-26231', '三款钻圈 · 先数钻石还是先量表径', '15551 77451 26231'),
  sizes: topic('selfwinding-15510-vs-15550', '15510 / 15550 · 41 与 37 毫米大三针', '15510 15550'),
  twins: topic('two-hands-67650-15202-16202', '双针有历 · 石英与两代超薄机械', '67650 15202 16202'),
  fly: topic('flyback-26240-vs-26238', '26240 / 26238 · 飞返计时横排与纵排', '26240 26238'),
  classic: topic('calibre-2385-26331-vs-26231', '26331 / 26231 · 同用 2385 的两款计时', '26331 26231'),
}
export const related = (ids: string[]) =>
  Object.values(topics)
    .filter((t) => ids.every((id) => t.ids.includes(id)))
    .sort((a, b) => a.ids.length - b.ids.length)
export function collection(ids: string[], title: string): ComparisonSet {
  const views: ComparisonSet['views'] = []
  function add(label: string, zoom: number, view: (id: string) => Observation) {
    views.push({ label, zoom, photos: Object.fromEntries(ids.map((id) => [id, view(id)])) })
  }
  add('正面对比', 1, (id) => ({
    frame: dials[id],
    caption: profiles[id].size + ' mm · ' + profiles[id].summary,
  }))
  function alternate(label: string) {
    add(label, 1, (id) => ({
      frame: variants[id] ?? dials[id],
      caption: alternateNotes[id] ?? profiles[id].summary,
      variant: variants[id]?.code,
    }))
  }
  if (ids.every((k) => topics.steel.ids.includes(k))) alternate('同看黑盘')
  if (ids.every((k) => topics.chrono.ids.includes(k)) && ids.includes('26240')) alternate('26240 金款')
  const allChrono = ids.every((k) => profiles[k].family === 'chrono')
  const angle = (label: string, name = label) => {
    const images = ids.map((id) => photos[id].angles.find((a) => a[0] === label))
    if (images.some((v) => !v)) return
    add(name, 1.25, (id) => {
      const [, src, x, y, caption] = images[ids.indexOf(id)]!
      return {
        frame: { src, crop: [50, 50, 1] },
        point: [x * 2, y * 1.74],
        caption,
        variant: id + ' · ' + label,
      }
    })
  }
  angle('表背')
  if (ids.every((k) => profiles[k].family === 'balance')) {
    angle('机芯', '摆轮桥')
    alternate('换白陶瓷')
  }
  const detail = (label: string, index: number) =>
    add(label, 2.2, (id) => ({
      frame: dials[id],
      point: target(id, index),
      caption: dials[id].points[index][3],
    }))
  detail('12 点位置', 0)
  detail(allChrono ? '走时小秒' : '指针与下部', 1)
  if (allChrono) {
    detail('9 点副盘', 6)
    add('30 分钟盘', 2.3, (id) => {
      const index = profiles[id].cal === '2385' ? 7 : 6
      return { frame: dials[id], point: target(id, index), caption: dials[id].points[index][3] }
    })
  }
  if (ids.every((k) => dials[k].points[6]?.[2] === '格纹与分轨')) detail('分钟轨', 6)
  if (ids.includes('15720'))
    add('计时操作位置', 1.9, (id) => {
      const i = id === '15720' ? 6 : 4
      return { frame: dials[id], point: target(id, i), caption: dials[id].points[i][3] }
    })
  labels.slice(2, 5).forEach((name, i) => detail(name, i + 2))
  add('表带', 1.8, (id) => ({
    frame: id === '15202' ? dials[id] : { src: dials[id].src, crop: [48, 50, 1.1] },
    point: [100, 151],
    caption: profiles[id].strap,
  }))
  angle('侧面', '壳侧实拍')
  angle('微距', '局部实拍')
  if (ids.every((k) => topics.jumbo.ids.includes(k))) alternate('换烟熏红盘')
  if (ids.every((k) => topics.offshore.ids.includes(k)) && ids.includes('26238')) alternate('换蓝陶瓷')
  return {
    title,
    views,
    models: ids.map((id) => ({ id, code: dials[id].code, guide: link(id), lab: link(id, true) })),
  }
}
