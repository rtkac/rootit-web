type Counted = { description: string; sources: unknown; demo: { title: string; lead: string } }

/** Minutes at about 200 words a minute, counted from everything the page shows. */
export function readMinutes(text: Counted) {
  const words = (value: unknown): number =>
    typeof value === 'string' ? value.split(/\s+/).length : Object.values(value as object).reduce((sum: number, v) => sum + words(v), 0)
  const { description: _, demo, sources: __, ...shown } = text
  return Math.ceil(words([shown, demo.title, demo.lead]) / 200)
}
