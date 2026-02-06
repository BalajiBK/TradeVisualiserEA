import React, { useState } from 'react'
import { cn, formatCurrency } from '../../lib/utils'
import { X, Activity, Download, Play, Paperclip, Smile } from 'lucide-react'
import type { JournalTrade, RiskEventItem } from '../../hooks/useJournalData'

interface TradeDetailDrawerProps {
  isOpen: boolean
  onClose: () => void
  trade: JournalTrade | null
  riskEvents: RiskEventItem[]
  riskLoading?: boolean
}

export const TradeDetailDrawer: React.FC<TradeDetailDrawerProps> = ({
  isOpen,
  onClose,
  trade,
  riskEvents,
  riskLoading,
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'risk' | 'execution'>('general')

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] animate-in fade-in duration-300"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 h-full w-full max-w-[500px] bg-background border-l border-border z-[101] flex flex-col shadow-2xl animate-in slide-in-from-right duration-500">
        <header className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <Activity size={20} />
            </div>
            <div>
              <h2 className="text-foreground text-lg font-black leading-tight">
                {trade?.symbol || 'UNKNOWN'} {trade?.type || ''}
              </h2>
              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                Order ID: {trade?.id || '-'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center rounded-lg h-10 w-10 bg-accent hover:bg-primary/20 transition-all group"
          >
            <X size={20} className="text-muted-foreground group-hover:text-primary" />
          </button>
        </header>

        <div className="px-6 bg-background">
          <div className="flex border-b border-border gap-8">
            {(['General', 'Risk History', 'Execution'] as const).map((tab) => {
              const tabId = tab.toLowerCase().split(' ')[0] as 'general' | 'risk' | 'execution'
              return (
                <button
                  key={tab}
                  className={cn(
                    'flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 text-[10px] font-black uppercase tracking-widest transition-all',
                    activeTab === tabId
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground',
                  )}
                  onClick={() => setActiveTab(tabId)}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
          {activeTab === 'general' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Entry Price', value: formatCurrency(trade?.entryPrice ?? 0), sub: 'Signal price', color: 'text-foreground' },
                  { label: 'Exit Price', value: formatCurrency(trade?.exitPrice ?? 0), sub: 'Executed price', color: 'text-foreground' },
                  {
                    label: 'Total Profit',
                    value: formatCurrency(trade?.profit ?? 0),
                    sub: 'Trade net result',
                    color: (trade?.profit || 0) >= 0 ? 'text-primary' : 'text-red-500',
                  },
                  {
                    label: 'Volume',
                    value: `${(trade?.lots ?? 0).toFixed(2)} lots`,
                    sub: `Ticket: ${trade?.ticket ?? 'N/A'}`,
                    color: 'text-foreground',
                  },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1 rounded-lg p-4 border border-border bg-accent/20">
                    <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                    <p className={cn('text-xl font-black tracking-tight', stat.color)}>{stat.value}</p>
                    <p className="text-[10px] font-bold text-muted-foreground/70">{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-foreground font-black text-xs uppercase tracking-widest">Reflections & Notes</h3>
                  <Badge variant="outline" className="text-[9px] opacity-70">
                    Local only
                  </Badge>
                </div>
                <div className="flex flex-col rounded-lg border border-border bg-accent/10 overflow-hidden">
                  <textarea
                    className="w-full bg-transparent border-none text-foreground text-sm focus:ring-0 placeholder:text-muted-foreground/40 p-4 min-h-[120px] resize-none"
                    placeholder="Write down why you took this trade, your emotions, and what you learned..."
                  />
                  <div className="p-2 bg-background/50 flex justify-between items-center border-t border-border/30">
                    <div className="flex gap-1">
                      <button className="p-2 hover:bg-accent rounded-md transition-colors text-muted-foreground">
                        <Paperclip size={16} />
                      </button>
                      <button className="p-2 hover:bg-accent rounded-md transition-colors text-muted-foreground">
                        <Smile size={16} />
                      </button>
                    </div>
                    <button className="px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-black uppercase hover:brightness-110 transition-all">
                      Save Note
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'risk' && (
            <div className="space-y-6">
              <h3 className="text-foreground font-black text-xs uppercase tracking-widest">Activity Timeline</h3>
              <div className="relative flex flex-col gap-8 ml-3">
                <div className="absolute top-0 bottom-0 left-[11px] w-[2px] bg-border" />
                {riskLoading && <div className="h-24 rounded-lg bg-muted animate-pulse" />}
                {!riskLoading && riskEvents.length === 0 && (
                  <div className="text-xs text-muted-foreground">No risk events found for this ticket.</div>
                )}
                {riskEvents.map((event) => (
                  <div key={event.id} className="relative flex gap-4 items-start z-10">
                    <div className="bg-background border-2 border-primary size-6 rounded-full flex items-center justify-center">
                      <Activity size={12} className="text-primary" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-foreground text-sm font-bold">{event.eventKind}</p>
                      <p className="text-[10px] text-muted-foreground font-mono">{event.timestamp}</p>
                      <div className="mt-2 bg-accent/50 px-3 py-1.5 rounded-md border border-border inline-block">
                        <span className="text-[11px] font-mono font-bold text-foreground">
                          SL {formatCurrency(event.oldSl)} → {formatCurrency(event.newSl)}
                        </span>
                      </div>
                      {event.detail && <p className="text-[11px] text-muted-foreground">{event.detail}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'execution' && (
            <div className="space-y-6">
              <h3 className="text-foreground font-black text-xs uppercase tracking-widest">Order Execution Audit</h3>
              <div className="border border-border rounded-lg overflow-hidden divide-y divide-border">
                {[
                  { label: 'Server Timestamp', value: trade?.timestamp || '-' },
                  { label: 'Fill Latency', value: `${trade?.fillLatencyMs ?? 0}ms`, highlight: 'text-primary' },
                  { label: 'Slippage', value: `${(trade?.slippageBps ?? 0).toFixed(2)} bps` },
                  { label: 'Execution Mode', value: trade?.executionMode || 'N/A' },
                  { label: 'Ticket', value: trade?.ticket ? String(trade.ticket) : 'N/A' },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-2">
                    <div className="p-4 bg-accent/30 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
                      {row.label}
                    </div>
                    <div className={cn('p-4 text-xs font-mono text-right font-bold', row.highlight || 'text-foreground')}>
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <footer className="p-6 border-t border-border bg-background flex gap-3">
          <button className="flex-1 h-12 flex items-center justify-center gap-2 border border-border text-foreground font-black uppercase text-xs rounded-xl hover:bg-accent transition-all">
            <Download size={16} />
            Export
          </button>
          <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-black uppercase text-xs rounded-xl hover:brightness-110 shadow-lg shadow-primary/20 transition-all">
            <Play size={16} />
            Replay
          </button>
        </footer>
      </div>
    </>
  )
}

const Badge = ({
  children,
  variant = 'default',
  className = '',
}: {
  children: React.ReactNode
  variant?: 'default' | 'outline'
  className?: string
}) => (
  <span
    className={cn(
      'px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider',
      variant === 'default' ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground',
      className,
    )}
  >
    {children}
  </span>
)

export default TradeDetailDrawer
