import React from 'react';
import { cn, formatCurrency } from '../../lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface SignalAccuracy {
    timestamp: string;
    symbol: string;
    signalPrice: number;
    executedPrice: number;
    conditions: string[];
    outcome: number;
}

interface SignalAccuracyTableProps {
    data?: SignalAccuracy[];
    loading?: boolean;
}

export const SignalAccuracyTable: React.FC<SignalAccuracyTableProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    if (loading) {
        return <div className="h-[400px] w-full bg-muted animate-pulse rounded-xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[400px] w-full flex items-center justify-center text-sm text-muted-foreground">No signal accuracy data for the selected filters.</div>;
    }

    return (
        <div className="bg-card dark:bg-card-dark rounded-xl border border-border shadow-lg overflow-hidden flex flex-col">
            <div className="p-4 border-b border-border bg-accent/20 flex flex-wrap gap-3 items-center justify-between">
                <div className="flex gap-2">
                    <span className="px-3 py-1 rounded bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider border border-primary/20">Live Feed</span>
                    <span className="px-3 py-1 rounded bg-muted text-muted-foreground text-[10px] font-black uppercase tracking-wider">Historical</span>
                </div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    Last updated: <span className="text-foreground">Live from Supabase</span>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/50 text-muted-foreground text-[10px] uppercase tracking-widest font-black border-b border-border">
                            <th className="px-6 py-4">Timestamp</th>
                            <th className="px-6 py-4">Symbol</th>
                            <th className="px-6 py-4">Signal Price</th>
                            <th className="px-6 py-4">Executed</th>
                            <th className="px-6 py-4">Conditions</th>
                            <th className="px-6 py-4 text-right">Outcome</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {data.map((row, idx) => (
                            <tr key={idx} className="group hover:bg-primary/5 transition-colors cursor-pointer">
                                <td className="px-6 py-4 text-muted-foreground text-[11px] font-mono">{row.timestamp}</td>
                                <td className="px-6 py-4 font-bold text-foreground">{row.symbol}</td>
                                <td className="px-6 py-4 font-mono text-muted-foreground text-xs">{formatCurrency(row.signalPrice)}</td>
                                <td className="px-6 py-4 font-mono text-foreground text-xs font-bold">{formatCurrency(row.executedPrice)}</td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {row.conditions.map(c => (
                                            <span key={c} className="px-1.5 py-0.5 rounded-[4px] text-[9px] font-black bg-accent border border-border text-muted-foreground uppercase">{c}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className={cn(
                                        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black border",
                                        row.outcome >= 0
                                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                                            : "bg-red-500/10 text-red-500 border-red-500/20"
                                    )}>
                                        {row.outcome >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                        {Math.abs(row.outcome)}%
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-accent/10 border-t border-border flex items-center justify-between">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    Showing <span className="text-foreground">{data.length}</span> outcomes
                </div>
                <div className="flex gap-2">
                    {[1, 2, 3].map(p => (
                        <button
                            key={p}
                            className={cn(
                                "size-8 rounded-lg text-xs font-bold transition-all",
                                p === 1 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground hover:bg-accent"
                            )}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SignalAccuracyTable;
