export function toIsoSince(dateRange: string): string | null {
  const now = new Date()
  const since = new Date(now)

  switch (dateRange) {
    case '24H':
      since.setHours(now.getHours() - 24)
      break
    case '7D':
      since.setDate(now.getDate() - 7)
      break
    case '30D':
      since.setDate(now.getDate() - 30)
      break
    case '90D':
      since.setDate(now.getDate() - 90)
      break
    case '1Y':
      since.setFullYear(now.getFullYear() - 1)
      break
    case 'ALL':
      return null
    default:
      since.setDate(now.getDate() - 7)
      break
  }

  return since.toISOString()
}

export function toNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback
  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : fallback
  }
  return fallback
}

export function timeAgo(isoTimestamp: string): string {
  const diffMs = Date.now() - new Date(isoTimestamp).getTime()
  const min = Math.floor(diffMs / 60000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.floor(hr / 24)
  return `${day}d ago`
}

export function toLocalTimestamp(isoTimestamp: string): string {
  return new Date(isoTimestamp).toLocaleString()
}
