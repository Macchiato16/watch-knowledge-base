// Keep the teaching order and stored answer keys separate from the order shown on screen.
export function shuffled<T>(source: readonly T[]): T[] {
  const items = source.slice()
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}
