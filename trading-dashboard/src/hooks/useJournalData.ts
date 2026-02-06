import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useFilter } from '../contexts/FilterContext'
import { toIsoSince, toNumber, toLocalTimestamp } from './queryUtils'

export interface JournalTrade {
  id: string
  ticket: number | null
  symbol: string
  type: 'Buy' | 'Sell'
  entryPrice: number
  exitPrice: number
  profit: number
  lots: number
  timestamp: string
  fillLatencyMs: number
  slippageBps: number
  executionMode: string
}

export interface RiskEventItem {
  id: number
  eventKind: string
  timestamp: string
  oldSl: number
  newSl: number
  currentPrice: number
  profit: number
  detail: string
}

interface JournalTradeRow {
  id: number
  ticket: number | null
  symbol: string | null
  type: string | null
  signal_price: number | null
  executed_price: number | null
  profit: number | null
  lot: number | null
  created_at: string
  market_time: string | null
  fill_latency_ms: number | null
  slippage_bps: number | null
  execution_mode: string | null
}

interface RiskEventRow {
  id: number
  event_kind: string
  created_at: string
  market_time: string | null
  old_sl: number | null
  new_sl: number | null
  current_price: number | null
  profit: number | null
  detail: string | null
}

export function useJournalTrades() {
  const { symbolFilter, dateRange } = useFilter()

  return useQuery({
    queryKey: ['journal', 'trades', symbolFilter, dateRange],
    queryFn: async (): Promise<JournalTrade[]> => {
      const since = toIsoSince(dateRange)

      let query = supabase
        .from('trade_logs')
        .select('id, ticket, symbol, type, signal_price, executed_price, profit, lot, created_at, market_time, fill_latency_ms, slippage_bps, execution_mode')
        .order('created_at', { ascending: false })
        .limit(1000)

      if (symbolFilter !== 'ALL') {
        query = query.eq('symbol', symbolFilter)
      }

      if (since) {
        query = query.gte('created_at', since)
      }

      const { data, error } = await query
      if (error) throw error

      return ((data || []) as JournalTradeRow[]).map((row) => ({
        id: row.ticket ? String(row.ticket) : `TL-${row.id}`,
        ticket: row.ticket,
        symbol: row.symbol || 'UNKNOWN',
        type: String(row.type || '').toLowerCase().includes('sell') ? 'Sell' : 'Buy',
        entryPrice: toNumber(row.signal_price),
        exitPrice: toNumber(row.executed_price),
        profit: toNumber(row.profit),
        lots: toNumber(row.lot),
        timestamp: toLocalTimestamp(row.market_time || row.created_at),
        fillLatencyMs: Math.round(toNumber(row.fill_latency_ms)),
        slippageBps: toNumber(row.slippage_bps),
        executionMode: row.execution_mode || 'N/A',
      }))
    },
    refetchInterval: 60000,
  })
}

export function useRiskEvents(ticket: number | null) {
  return useQuery({
    queryKey: ['journal', 'risk-events', ticket],
    enabled: ticket != null,
    queryFn: async (): Promise<RiskEventItem[]> => {
      if (ticket == null) return []
      const { data, error } = await supabase
        .from('risk_events')
        .select('id, event_kind, created_at, market_time, old_sl, new_sl, current_price, profit, detail, ticket')
        .eq('ticket', ticket)
        .order('created_at', { ascending: true })
        .limit(200)

      if (error) throw error

      return ((data || []) as RiskEventRow[]).map((row) => ({
        id: row.id,
        eventKind: row.event_kind,
        timestamp: toLocalTimestamp(row.market_time || row.created_at),
        oldSl: toNumber(row.old_sl),
        newSl: toNumber(row.new_sl),
        currentPrice: toNumber(row.current_price),
        profit: toNumber(row.profit),
        detail: row.detail || '',
      }))
    },
  })
}
