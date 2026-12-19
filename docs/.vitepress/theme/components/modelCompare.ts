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
  title: string
  models: { id: string; code: string; guide: string; lab: string }[]
  views: { label: string; photos: Record<string, Observation>; zoom: number }[]
}
