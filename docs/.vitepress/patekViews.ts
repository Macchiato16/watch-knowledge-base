import { dials } from './theme/components/animations/patek/dials'
import type { Lesson } from './theme/components/comparisons'

type Sample = Lesson['items'][number]
type View = [string, ...Sample[]]

function seriesExample(series: string, id: string, cue: string): Sample {
  const { src, crop } = dials[id]
  return [series, id, src, cue, 32, 39, 1.65, crop]
}

export function patekViews(key: string, _originals: Sample[]) {
  const views: Record<string, () => View[]> = {
    series: () => [
      [
        '三个运动风格系列',
        seriesExample('鹦鹉螺', '5711', '圆润八角表圈，两侧有护耳，盘面是横纹。'),
        seriesExample('手雷', '5167', '圆润八角表圈，盘面和胶带都有格纹。'),
        seriesExample('Cubitus', '5821', '方形表壳，四角收圆，两侧有护耳。')
      ]
    ]
  }
  return views[key]?.().map(([label, ...items]) => ({ label, items }))
}
