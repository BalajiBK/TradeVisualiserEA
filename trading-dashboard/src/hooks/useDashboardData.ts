import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useFilter } from '../contexts/FilterContext'
import { toIsoSince, toNumber, timeAgo } from './queryUtils'

export interface DashboardKpis {
  totalNetProfit: number
  winRatePercent: number
  activeMagicNumbers: number
  totalTrades: number
}

export interface HealthCardData {
  magic: string
  name: string
  equity: number
  profitPercent: number
  positions: number
  lots: number
  latency: number
  memory: string
  status: 'online' | 'offline' | 'initializing'
  type: 'scalper' | 'hedge' | 'trend' | 'grid' | 'arbitrage'
}

export interface DashboardAlert {
  id: string
  symbol: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  timestamp: string
}

interface DashboardPayload {
  kpis: DashboardKpis
  health: HealthCardData[]
  alerts: DashboardAlert[]
}

interface TradeSummaryRow {
  id: number
  created_at: string
  symbol: string | null
  magic: number | null
  profit: number | null
  commission: number | null
  swap: number | null
  lot: number | null
  fill_latency_ms: number | null
}

interface HeartbeatSummaryRow {
  id: number
  created_at: string
  symbol: string | null
  magic: number | null
  equity: number | null
  positions_count: number | null
  terminal_connected: boolean | null
  memory_used_bytes: number | null
}

interface CriticalFailureSummaryRow {
  id: number
  created_at: string
  symbol: string
  event_type: string
  detail: string | null
}

interface OrderFailureSummaryRow {
  id: number
  created_at: string
  symbol: string | null
  event: string
  detail: string | null
}

const DEFAULT_KPIS: DashboardKpis = {
  totalNetProfit: 0,
  winRatePercent: 0,
  activeMagicNumbers: 0,
  totalTrades: 0,
}

const HEALTH_TYPES: HealthCardData['type'][] = ['scalper', 'hedge', 'trend', 'grid', 'arbitrage']

function asNetResult(row: Pick<TradeSummaryRow, 'profit' | 'commission' | 'swap'>): number {
  return toNumber(row.profit) + toNumber(row.commission) + toNumber(row.swap)
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB'
  const mb = bytes / (1024 * 1024)
  if (mb < 1024) return `${mb.toFixed(1)} MB`
  return `${(mb / 1024).toFixed(2)} GB`
}

export function useDashboardData() {
  const { symbolFilter, dateRange } = useFilter()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['dashboard', symbolFilter, dateRange],
    queryFn: async (): Promise<DashboardPayload> => {
      const since = toIsoSince(dateRange)

      let tradeQuery = supabase
        .from('trade_logs')
        .select('id, created_at, symbol, magic, profit, commission, swap, lot, fill_latency_ms')
        .order('created_at', { ascending: false })
        .limit(3000)

      if (symbolFilter !== 'ALL') {
        tradeQuery = tradeQuery.eq('symbol', symbolFilter)
      }
      if (since) {
        tradeQuery = tradeQuery.gte('created_at', since)
      }

      let hbQuery = supabase
        .from('session_heartbeats')
        .select('id, created_at, symbol, magic, equity, positions_count, terminal_connected, memory_used_bytes')
        .order('created_at', { ascending: false })
        .limit(1000)

      if (symbolFilter !== 'ALL') {
        hbQuery = hbQuery.eq('symbol', symbolFilter)
      }

      let criticalQuery = supabase
        .from('critical_failures')
        .select('id, created_at, symbol, event_type, detail')
        .order('created_at', { ascending: false })
        .limit(20)

      let orderFailureQuery = supabase
        .from('order_failures')
        .select('id, created_at, symbol, event, detail')
        .order('created_at', { ascending: false })
        .limit(20)

      if (symbolFilter !== 'ALL') {
        criticalQuery = criticalQuery.eq('symbol', symbolFilter)
        orderFailureQuery = orderFailureQuery.eq('symbol', symbolFilter)
      }

      const [tradesResp, hbResp, criticalResp, orderFailureResp] = await Promise.all([
        tradeQuery,
        hbQuery,
        criticalQuery,
        orderFailureQuery,
      ])

      if (tradesResp.error) throw tradesResp.error
      if (hbResp.error) throw hbResp.error
      if (criticalResp.error) throw criticalResp.error
      if (orderFailureResp.error) throw orderFailureResp.error

      const trades = (tradesResp.data ?? []) as TradeSummaryRow[]
      const heartbeats = (hbResp.data ?? []) as HeartbeatSummaryRow[]
      const criticalFailures = (criticalResp.data ?? []) as CriticalFailureSummaryRow[]
      const orderFailures = (orderFailureResp.data ?? []) as OrderFailureSummaryRow[]

      const totalNetProfit = trades.reduce((sum, row) => sum + asNetResult(row), 0)
      const totalTrades = trades.length
      const winningTrades = trades.filter((row) => toNumber(row.profit) > 0).length
      const winRatePercent = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0

      const latestByMagic = new Map<number, HeartbeatSummaryRow>()
      for (const row of heartbeats) {
        if (row.magic == null) continue
        if (!latestByMagic.has(row.magic)) {
          latestByMagic.set(row.magic, row)
        }
      }

      const tradeByMagic = new Map<number, TradeSummaryRow[]>()
      for (const row of trades) {
        if (row.magic == null) continue
        const key = Number(row.magic)
        const list = tradeByMagic.get(key) || []
        list.push(row)
        tradeByMagic.set(key, list)
      }

      const health: HealthCardData[] = Array.from(latestByMagic.values()).map((row) => {
        const magic = Number(row.magic)
        const relatedTrades = tradeByMagic.get(magic) || []
        const avgLatency =
          relatedTrades.length > 0
            ? relatedTrades.reduce((sum, t) => sum + toNumber(t.fill_latency_ms), 0) / relatedTrades.length
            : 0
        const lots = relatedTrades.reduce((sum, t) => sum + toNumber(t.lot), 0)
        const profitPercent = relatedTrades.length > 0 ? asNetResult(relatedTrades[0]) / 100 : 0
        const minutesSinceHeartbeat = (Date.now() - new Date(row.created_at).getTime()) / 60000
        const status: HealthCardData['status'] =
          row.terminal_connected && minutesSinceHeartbeat <= 5
            ? 'online'
            : row.terminal_connected
              ? 'initializing'
              : 'offline'

        return {
          magic: String(magic),
          name: `${row.symbol || 'Unknown'} Strategy`,
          equity: toNumber(row.equity),
          profitPercent,
          positions: toNumber(row.positions_count),
          lots,
          latency: Math.round(avgLatency),
          memory: formatBytes(toNumber(row.memory_used_bytes)),
          status,
          type: HEALTH_TYPES[magic % HEALTH_TYPES.length],
        }
      })

      const activeMagicNumbers = health.filter((row) => row.status === 'online').length

      const alerts: DashboardAlert[] = [
        ...criticalFailures.map((row) => ({
          id: `critical-${row.id}`,
          symbol: row.symbol,
          message: row.detail || row.event_type,
          severity: 'critical' as const,
          timestamp: timeAgo(row.created_at),
          createdAt: row.created_at,
        })),
        ...orderFailures.map((row) => ({
          id: `order-${row.id}`,
          symbol: row.symbol || 'UNKNOWN',
          message: row.detail || row.event,
          severity: 'warning' as const,
          timestamp: timeAgo(row.created_at),
          createdAt: row.created_at,
        })),
      ]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 20)
        .map(({ createdAt: _createdAt, ...alert }) => alert)

      return {
        kpis: {
          totalNetProfit,
          winRatePercent,
          activeMagicNumbers,
          totalTrades,
        },
        health,
        alerts,
      }
    },
    refetchInterval: 30000,
  })

  useEffect(() => {
    const channel = supabase
      .channel('dashboard-heartbeats')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'session_heartbeats' },
        () => {
          queryClient.invalidateQueries({ queryKey: ['dashboard'] })
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient])

  return {
    kpis: query.data?.kpis || DEFAULT_KPIS,
    health: query.data?.health || [],
    alerts: query.data?.alerts || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
