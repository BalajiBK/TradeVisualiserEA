import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useFilter } from '../contexts/FilterContext'
import { toIsoSince, toNumber } from './queryUtils'

export interface EquityPoint {
  date: string
  equity: number
  change?: number
}

export interface DistributionPoint {
  range: string
  count: number
  value: number
}

export interface SymbolBreakdownPoint {
  name: string
  value: number
  percent: number
  color: string
}

const COLORS = ['#10b981', '#6366f1', '#06b6d4', '#f59e0b', '#f43f5e', '#e11d48', '#22c55e']

interface PerformanceTradeRow {
  created_at: string
  market_time: string | null
  symbol: string | null
  profit: number | null
  commission: number | null
  swap: number | null
}

function netResult(row: { profit: number | null; commission: number | null; swap: number | null }) {
  return toNumber(row.profit) + toNumber(row.commission) + toNumber(row.swap)
}

function pnlBucket(value: number): number {
  if (value <= -1000) return -1000
  if (value <= -750) return -750
  if (value <= -500) return -500
  if (value <= -250) return -250
  if (value <= -100) return -100
  if (value < 100) return 0
  if (value < 250) return 100
  if (value < 500) return 250
  if (value < 750) return 500
  if (value < 1000) return 750
  return 1000
}

export function usePerformanceData() {
  const { symbolFilter, dateRange } = useFilter()

  const query = useQuery({
    queryKey: ['performance', symbolFilter, dateRange],
    queryFn: async () => {
      const since = toIsoSince(dateRange)

      let queryBuilder = supabase
        .from('trade_logs')
        .select('created_at, market_time, symbol, profit, commission, swap')
        .order('created_at', { ascending: true })
        .limit(5000)

      if (symbolFilter !== 'ALL') {
        queryBuilder = queryBuilder.eq('symbol', symbolFilter)
      }

      if (since) {
        queryBuilder = queryBuilder.gte('created_at', since)
      }

      const { data, error } = await queryBuilder
      if (error) throw error
      return (data || []) as PerformanceTradeRow[]
    },
    refetchInterval: 60000,
  })

  const equityCurve: EquityPoint[] = useMemo(() => {
    const rows = query.data || []
    let cumulative = 0

    return rows.map((row, index) => {
      const value = netResult(row)
      cumulative += value
      const prev = index > 0 ? cumulative - value : cumulative
      const base = Math.abs(prev) < 1e-9 ? 1 : prev
      const change = ((cumulative - prev) / base) * 100
      const label = new Date(row.market_time || row.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
      })
      return { date: label, equity: cumulative, change }
    })
  }, [query.data])

  const pnlDistribution: DistributionPoint[] = useMemo(() => {
    const buckets = new Map<number, number>()
    const rows = query.data || []

    for (const row of rows) {
      const net = netResult(row)
      const key = pnlBucket(net)
      buckets.set(key, (buckets.get(key) || 0) + 1)
    }

    const ordered = [-1000, -750, -500, -250, -100, 0, 100, 250, 500, 750, 1000]
    return ordered.map((value) => ({
      range: `${value < 0 ? '-' : '+'}$${Math.abs(value)}`.replace('+$0', '$0'),
      count: buckets.get(value) || 0,
      value,
    }))
  }, [query.data])

  const symbolBreakdown: SymbolBreakdownPoint[] = useMemo(() => {
    const symbolMap = new Map<string, number>()
    const rows = query.data || []

    for (const row of rows) {
      const symbol = row.symbol || 'UNKNOWN'
      symbolMap.set(symbol, (symbolMap.get(symbol) || 0) + netResult(row))
    }

    const sorted = Array.from(symbolMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)

    const total = sorted.reduce((sum, item) => sum + item.value, 0)

    return sorted.slice(0, 8).map((item, index) => ({
      name: item.name,
      value: item.value,
      percent: total === 0 ? 0 : Number(((item.value / total) * 100).toFixed(1)),
      color: COLORS[index % COLORS.length],
    }))
  }, [query.data])

  return {
    equityCurve,
    pnlDistribution,
    symbolBreakdown,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
