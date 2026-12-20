// Positions are in the 200 × 174 teaching frame after applying the photo crop.
export type Position = [number, number]
export interface Frame {
  src: string
  crop: number[]
}
export interface Observation {
  frame: Frame
  point?: Position
  caption: string
  // Explicitly identify a different configuration in a detail view.
  variant?: string
}
export interface ComparisonSet {
  hint?: string
  title: string
  models: { id: string; code: string; guide: string; lab: string }[]
  views: { label: string; photos: Record<string, Observation>; zoom: number }[]
}

// Selecting the watch already shown on the other side swaps the pair.
export function chooseWatch(pair: string[], side: number, event: Event) {
  const id = (event.target as HTMLSelectElement).value
  if (pair[side] === id) return pair
  return pair.includes(id) ? [...pair].reverse() : pair.map((current, i) => (i === side ? id : current))
}
