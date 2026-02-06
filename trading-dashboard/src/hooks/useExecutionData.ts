import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useFilter } from '../contexts/FilterContext'
import { toIsoSince, toNumber, toLocalTimestamp } from './queryUtils'

export interface SlippagePoint {
  signalPrice: number
  executedPrice: number
  slippageBps: number
  symbol: string
  venue: string
  latency: number
}

export interface LatencyBin {
  bin: string
  count: number
  severity: 'fast' | 'moderate' | 'slow'
}

export interface SignalAccuracyRow {
  timestamp: string
  symbol: string
  signalPrice: number
  executedPrice: number
  conditions: string[]
  outcome: number
}

interface ExecutionPayload {
  trades: {
    created_at: string
    market_time: string | null
    symbol: string | null
    signal_price: number | null
    executed_price: number | null
    slippage_bps: number | null
    fill_latency_ms: number | null
    execution_mode: string | null
    magic: number | null
    profit: number | null
  }[]
  conditions: {
    created_at: string
    market_time: string | null
    symbol: string | null
    magic: number | null
    condition_status: string | null
    all_passed: boolean | null
    signal_price: number | null
  }[]
}

const LATENCY_BUCKETS = [
  { min: 0, max: 20, label: '0-20', severity: 'fast' as const },
  { min: 20, max: 40, label: '20-40', severity: 'fast' as const },
  { min: 40, max: 60, label: '40-60', severity: 'fast' as const },
  { min: 60, max: 80, label: '60-80', severity: 'fast' as const },
  { min: 80, max: 100, label: '80-100', severity: 'fast' as const },
  { min: 100, max: 200, label: '100-200', severity: 'moderate' as const },
  { min: 200, max: 300, label: '200-300', severity: 'moderate' as const },
  { min: 300, max: 400, label: '300-400', severity: 'moderate' as const },
  { min: 400, max: 500, label: '400-500', severity: 'moderate' as const },
  { min: 500, max: 750, label: '500-750', severity: 'slow' as const },
  { min: 750, max: 1000, label: '750-1000', severity: 'slow' as const },
  { min: 1000, max: Number.POSITIVE_INFINITY, label: '1000+', severity: 'slow' as const },
]

export function useExecutionData() {
  const { symbolFilter, dateRange } = useFilter()

  const query = useQuery({
    queryKey: ['execution', symbolFilter, dateRange],
    queryFn: async (): Promise<ExecutionPayload> => {
      const since = toIsoSince(dateRange)

      let tradeQuery = supabase
        .from('trade_logs')
        .select('created_at, market_time, symbol, signal_price, executed_price, slippage_bps, fill_latency_ms, execution_mode, magic, profit')
        .order('created_at', { ascending: false })
        .limit(2000)

      let conditionQuery = supabase
        .from('condition_snapshots')
        .select('created_at, market_time, symbol, magic, condition_status, all_passed, signal_price')
        .order('created_at', { ascending: false })
        .limit(1500)

      if (symbolFilter !== 'ALL') {
        tradeQuery = tradeQuery.eq('symbol', symbolFilter)
        conditionQuery = conditionQuery.eq('symbol', symbolFilter)
      }

      if (since) {
        tradeQuery = tradeQuery.gte('created_at', since)
        conditionQuery = conditionQuery.gte('created_at', since)
      }

      const [tradesResp, conditionsResp] = await Promise.all([tradeQuery, conditionQuery])
      if (tradesResp.error) throw tradesResp.error
      if (conditionsResp.error) throw conditionsResp.error

      return {
        trades: tradesResp.data || [],
        conditions: conditionsResp.data || [],
      }
    },
    refetchInterval: 60000,
  })

  const slippageData: SlippagePoint[] = useMemo(() => {
    const rows = query.data?.trades || []
    return rows
      .filter((row) => row.signal_price != null && row.executed_price != null)
      .slice(0, 600)
      .map((row) => ({
        signalPrice: toNumber(row.signal_price),
        executedPrice: toNumber(row.executed_price),
        slippageBps: row.slippage_bps != null
          ? toNumber(row.slippage_bps)
          : ((toNumber(row.executed_price) - toNumber(row.signal_price)) / Math.max(toNumber(row.signal_price), 1)) * 10000,
        symbol: row.symbol || 'UNKNOWN',
        venue: row.execution_mode || 'N/A',
        latency: Math.round(toNumber(row.fill_latency_ms)),
      }))
  }, [query.data])

  const latencyData: LatencyBin[] = useMemo(() => {
    const counts = new Map<string, number>()
    for (const bucket of LATENCY_BUCKETS) counts.set(bucket.label, 0)

    for (const row of query.data?.trades || []) {
      const latency = toNumber(row.fill_latency_ms)
      const bucket = LATENCY_BUCKETS.find((item) => latency >= item.min && latency < item.max)
      if (bucket) {
        counts.set(bucket.label, (counts.get(bucket.label) || 0) + 1)
      }
    }

    return LATENCY_BUCKETS.map((bucket) => ({
      bin: bucket.label,
      count: counts.get(bucket.label) || 0,
      severity: bucket.severity,
    }))
  }, [query.data])

  const signalAccuracyData: SignalAccuracyRow[] = useMemo(() => {
    const trades = query.data?.trades || []
    const conditions = query.data?.conditions || []

    return trades.slice(0, 200).map((trade) => {
      const tradeTime = new Date(trade.market_time || trade.created_at).getTime()
      const nearestCondition = conditions
        .filter((condition) => {
          if (condition.symbol !== trade.symbol) return false
          if (trade.magic != null && condition.magic != null && trade.magic !== condition.magic) return false
          return true
        })
        .sort((a, b) => {
          const aTime = new Date(a.market_time || a.created_at).getTime()
          const bTime = new Date(b.market_time || b.created_at).getTime()
          return Math.abs(aTime - tradeTime) - Math.abs(bTime - tradeTime)
        })[0]

      const signalPrice = toNumber(trade.signal_price ?? nearestCondition?.signal_price)
      const executedPrice = toNumber(trade.executed_price)
      const outcome = signalPrice === 0 ? 0 : ((executedPrice - signalPrice) / signalPrice) * 100
      const rawCondition = nearestCondition?.condition_status || (nearestCondition?.all_passed ? 'ALL_PASSED' : 'UNKNOWN')

      return {
        timestamp: toLocalTimestamp(trade.market_time || trade.created_at),
        symbol: trade.symbol || 'UNKNOWN',
        signalPrice,
        executedPrice,
        conditions: rawCondition.split(',').map((item) => item.trim()).filter(Boolean),
        outcome,
      }
    })
  }, [query.data])

  return {
    slippageData,
    latencyData,
    signalAccuracyData,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
