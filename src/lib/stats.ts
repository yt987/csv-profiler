export type ColumnType = 'numeric' | 'categorical' | 'date' | 'boolean' | 'text'

export function inferType(values: (string | null | undefined)[]): ColumnType {
  const cleaned = values.filter(v => v !== null && v !== undefined && String(v).trim() !== '')
  if (cleaned.length === 0) return 'text'
  const nums = cleaned.filter(v => !isNaN(Number(String(v).replace(/,/g, '')))).length
  if (nums / cleaned.length > 0.9) return 'numeric'
  const bools = cleaned.filter(v => /^(true|false|yes|no)$/i.test(String(v))).length
  if (bools / cleaned.length > 0.9) return 'boolean'
  const dates = cleaned.filter(v => !isNaN(Date.parse(String(v)))).length
  if (dates / cleaned.length > 0.9) return 'date'
  const distinct = new Set(cleaned.map(v => String(v))).size
  if (distinct / cleaned.length < 0.2) return 'categorical'
  return 'text'
}

export function summarizeNumeric(values: number[]) {
  const n = values.length
  const sorted = [...values].sort((a,b) => a-b)
  const min = sorted[0]
  const max = sorted[n-1]
  const mean = sorted.reduce((a,b)=>a+b,0)/n
  const median = n%2? sorted[(n-1)/2] : (sorted[n/2-1]+sorted[n/2])/2
  const variance = sorted.reduce((a,b)=>a+(b-mean)**2,0)/n
  const std = Math.sqrt(variance)
  return { n, min, max, mean, median, std }
}

export function histogram(values: number[], bins=20) {
  if (values.length === 0) return { bins: [], counts: [] }
  const min = Math.min(...values)
  const max = Math.max(...values)
  const width = (max - min) / bins || 1
  const edges = Array.from({length: bins+1}, (_,i)=> min + i*width)
  const counts = new Array(bins).fill(0)
  for (const v of values) {
    const idx = Math.min(bins-1, Math.floor((v - min) / width))
    counts[idx]++
  }
  const mids = edges.slice(0,-1).map((e,i)=> e + width/2)
  return { bins: mids, counts }
}

export function topCategories(values: string[], topN=20) {
  const freq = new Map<string, number>()
  for (const v of values) freq.set(v, (freq.get(v) || 0) + 1)
  return [...freq.entries()].sort((a,b)=> b[1]-a[1]).slice(0, topN)
}

export function pearson(x: number[], y: number[]) {
  const n = Math.min(x.length, y.length)
  if (n === 0) return 0
  const mx = x.reduce((a,b)=>a+b,0)/n
  const my = y.reduce((a,b)=>a+b,0)/n
  let num=0, dx=0, dy=0
  for (let i=0;i<n;i++){
    const vx = x[i]-mx
    const vy = y[i]-my
    num += vx*vy; dx += vx*vx; dy += vy*vy
  }
  const den = Math.sqrt(dx*dy) || 1
  return num/den
}