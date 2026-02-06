import React from 'react';
import { Cpu, Zap, Beaker, Play, RefreshCw, BarChart3, Radio } from 'lucide-react';
import { cn, formatCurrency } from '../../lib/utils';
import type { HealthCardData } from '../../hooks/useDashboardData';

const EACard: React.FC<HealthCardData> = ({
    magic, name, equity, profitPercent, positions, lots, latency, memory, status, type
}) => {
    const Icon = type === 'scalper' ? Cpu : type === 'hedge' ? Zap : type === 'trend' ? BarChart3 : type === 'grid' ? Beaker : Zap;

    return (
        <div className={cn(
            "bg-card dark:bg-card-dark border rounded-xl p-5 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden",
            status === 'offline' ? "border-red-500/20" : "border-border"
        )}>
            {status === 'offline' && <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />}

            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "size-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110",
                        status === 'offline' ? "bg-red-500/10 text-red-500" : "bg-primary/10 text-primary"
                    )}>
                        <Icon size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm tracking-wide">Magic #{magic}</h3>
                        <p className="text-[10px] text-muted-foreground font-medium">{name}</p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                    <div className={cn(
                        "flex items-center gap-2 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter",
                        status === 'online' ? "bg-green-500/10 text-green-500" :
                            status === 'offline' ? "bg-red-500/10 text-red-500" :
                                "bg-amber-500/10 text-amber-500"
                    )}>
                        <span className={cn(
                            "size-1.5 rounded-full",
                            status === 'online' ? "bg-green-500 animate-pulse" :
                                status === 'offline' ? "bg-red-500" :
                                    "bg-amber-500 animate-pulse"
                        )} />
                        {status}
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                        {status === 'online' ? `Lat: ${latency}ms` : status === 'offline' ? 'Disconnected' : 'Starting...'}
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                <div className={cn(status === 'offline' && "opacity-50")}>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">
                        {status === 'online' ? 'Current Equity' : 'Last Balance'}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold">{formatCurrency(equity)}</span>
                        {status === 'online' && (
                            <span className={cn(
                                "text-xs font-bold",
                                profitPercent >= 0 ? "text-green-500" : "text-red-500"
                            )}>
                                {profitPercent >= 0 ? '+' : ''}{profitPercent}%
                            </span>
                        )}
                    </div>
                </div>

                <div className={cn("flex items-center justify-between", status === 'offline' && "opacity-50")}>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-muted-foreground">POSITIONS:</span>
                        <span className="text-xs font-black bg-muted px-2 py-0.5 rounded">{String(positions).padStart(2, '0')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-muted-foreground">LOTS:</span>
                        <span className="text-xs font-black text-primary">{lots.toFixed(2)}</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                    {status === 'offline' ? (
                        <div className="flex flex-col gap-2">
                            <p className="text-[10px] text-center text-red-500/80 italic">Connection Lost - Terminal Ref: 404</p>
                            <button className="w-full flex items-center justify-center gap-2 px-3 py-1.5 bg-red-500 text-white text-[10px] font-black rounded hover:bg-red-600 transition-colors uppercase">
                                <RefreshCw size={12} /> RESTART
                            </button>
                        </div>
                    ) : status === 'initializing' ? (
                        <div className="space-y-2">
                            <div className="w-full bg-muted h-1 rounded-full overflow-hidden">
                                <div className="bg-primary h-full w-2/3 animate-pulse" />
                            </div>
                            <p className="text-[10px] text-center text-muted-foreground italic">Connecting to MT5 Terminal...</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-bold text-muted-foreground uppercase">Memory Usage</span>
                                <span className="text-[10px] font-bold text-primary">{memory}</span>
                            </div>
                            <div className="h-10 flex items-end gap-[2px]">
                                {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => {
                                    const h = ((Number(magic) + n * 17) % 10) / 10;
                                    return (
                                    <div
                                        key={n}
                                        className={cn(
                                            "w-full rounded-t-sm transition-all duration-500",
                                            h > 0.7 ? "bg-primary" : "bg-primary/20"
                                        )}
                                        style={{ height: `${Math.max(0.2, h) * 100}%` }}
                                    />
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

interface HealthMonitorProps {
    eas: HealthCardData[];
    loading?: boolean;
}

export const HealthMonitor: React.FC<HealthMonitorProps> = ({ eas, loading }) => {
    if (loading) {
        return <div className="h-[340px] rounded-xl bg-muted animate-pulse" />;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Total Active</span>
                        <span className="text-sm font-semibold">{eas.filter(e => e.status === 'online').length} EAs</span>
                    </div>
                    <div className="size-4 border-l border-border" />
                    <div className="flex flex-col">
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Status</span>
                        <div className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-xs font-semibold">Healthy</span>
                        </div>
                    </div>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-all">
                    <Play size={14} /> LIVE STATUS
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {eas.length === 0 && (
                    <div className="col-span-full border border-border rounded-xl p-5 text-sm text-muted-foreground">
                        No heartbeat data available for the current filter.
                    </div>
                )}
                {eas.map((ea) => (
                    <EACard key={ea.magic} {...ea} />
                ))}

                <div className="border-2 border-dashed border-border rounded-xl p-5 flex flex-col items-center justify-center gap-3 transition-all group">
                    <div className="size-12 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-colors">
                        <Radio size={24} />
                    </div>
                    <div className="text-center">
                        <h3 className="text-sm font-bold text-muted-foreground group-hover:text-primary">REALTIME WATCH</h3>
                        <p className="text-[10px] text-muted-foreground font-medium">Auto-refresh every 30s</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthMonitor;
