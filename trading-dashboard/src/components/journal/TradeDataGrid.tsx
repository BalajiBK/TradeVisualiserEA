import React, { useState } from 'react';
import { cn, formatCurrency } from '../../lib/utils';
import {
    ArrowUpRight,
    ArrowDownRight,
    Filter,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Download,
    Trash2,
    Tag
} from 'lucide-react';
import type { JournalTrade } from '../../hooks/useJournalData';

interface TradeDataGridProps {
    trades: JournalTrade[];
    loading?: boolean;
    onRowClick?: (trade: JournalTrade) => void;
}

export const TradeDataGrid: React.FC<TradeDataGridProps> = ({ trades, loading, onRowClick }) => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const toggleSelectAll = () => {
        if (selectedRows.length === trades.length) {
            setSelectedRows([]);
        } else {
            setSelectedRows(trades.map(t => t.id));
        }
    };

    const toggleSelectRow = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter(r => r !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-card dark:bg-card-dark rounded-xl border border-border overflow-hidden shadow-sm relative">
            <div className="overflow-x-auto w-full custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                    <thead>
                        <tr className="bg-accent/30 border-b border-border">
                            <th className="p-4 w-12 text-center">
                                <input
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-border bg-transparent text-primary focus:ring-primary"
                                    checked={selectedRows.length === trades.length && trades.length > 0}
                                    onChange={toggleSelectAll}
                                />
                            </th>
                            {['Ticket ID', 'Symbol', 'Type', 'Entry / Exit', 'Profit/Loss', 'Lot Size', 'Timestamp'].map((head) => (
                                <th key={head} className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between group">
                                            {head}
                                            <Filter size={12} className="opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity" />
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full h-8 bg-background border border-border rounded px-2 text-[11px] font-normal focus:border-primary focus:ring-0 placeholder:text-muted-foreground/50"
                                            placeholder={`Filter...`}
                                        />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loading && (
                            <tr>
                                <td colSpan={8} className="p-6">
                                    <div className="h-16 bg-muted animate-pulse rounded-lg" />
                                </td>
                            </tr>
                        )}
                        {!loading && trades.length === 0 && (
                            <tr>
                                <td colSpan={8} className="p-6 text-sm text-muted-foreground">
                                    No trades found for the selected filters.
                                </td>
                            </tr>
                        )}
                        {trades.map((trade) => (
                            <tr
                                key={trade.id}
                                className={cn(
                                    "hover:bg-accent/50 transition-colors group cursor-pointer",
                                    selectedRows.includes(trade.id) && "bg-primary/5"
                                )}
                                onClick={() => onRowClick?.(trade)}
                            >
                                <td className="p-4 text-center">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-border bg-transparent text-primary focus:ring-primary"
                                        checked={selectedRows.includes(trade.id)}
                                        onChange={() => { }} // Controlled by row click if preferred, or just this input
                                        onClick={(e) => toggleSelectRow(trade.id, e)}
                                    />
                                </td>
                                <td className="p-4 font-mono text-xs text-muted-foreground">{trade.id}</td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded bg-accent border border-border text-foreground text-xs font-bold">{trade.symbol}</span>
                                </td>
                                <td className="p-4">
                                    <div className={cn(
                                        "flex items-center gap-1.5 font-bold text-xs",
                                        trade.type === 'Buy' ? "text-green-500" : "text-red-500"
                                    )}>
                                        {trade.type === 'Buy' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                        {trade.type}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className="flex flex-col text-[11px]">
                                        <span className="text-foreground font-bold">{formatCurrency(trade.entryPrice)}</span>
                                        <span className="text-muted-foreground">Exit: {formatCurrency(trade.exitPrice)}</span>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className={cn(
                                        "inline-flex items-center justify-center px-3 py-1 rounded-full font-black text-xs min-w-[90px]",
                                        trade.profit >= 0 ? "bg-green-500/10 text-green-500 ring-1 ring-green-500/20" : "bg-red-500/10 text-red-500 ring-1 ring-red-500/20"
                                    )}>
                                        {trade.profit >= 0 ? '+' : ''}{formatCurrency(trade.profit)}
                                    </div>
                                </td>
                                <td className="p-4 text-xs font-bold text-muted-foreground">{trade.lots.toFixed(2)}</td>
                                <td className="p-4 text-[10px] text-muted-foreground/80 font-mono">{trade.timestamp}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-border flex flex-wrap items-center justify-between gap-4 bg-accent/10">
                <div className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                    Showing <span className="text-foreground">1-50</span> of <span className="text-foreground">1,200</span> trades
                </div>
                <div className="flex items-center gap-1">
                    <button className="size-8 flex items-center justify-center rounded border border-border bg-background hover:border-primary hover:text-primary transition-all">
                        <ChevronsLeft size={16} />
                    </button>
                    <button className="size-8 flex items-center justify-center rounded border border-border bg-background hover:border-primary hover:text-primary transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <div className="flex items-center gap-1 px-2">
                        {[1, 2, 3].map(p => (
                            <button
                                key={p}
                                className={cn(
                                    "size-8 rounded font-bold text-xs transition-colors",
                                    p === 1 ? "bg-primary text-primary-foreground" : "hover:bg-accent text-foreground"
                                )}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                    <button className="size-8 flex items-center justify-center rounded border border-border bg-background hover:border-primary hover:text-primary transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button className="size-8 flex items-center justify-center rounded border border-border bg-background hover:border-primary hover:text-primary transition-all">
                        <ChevronsRight size={16} />
                    </button>
                </div>
            </div>

            {/* Selection Overlay */}
            {selectedRows.length > 0 && (
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md border border-border rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl z-[60] animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                        <span className="size-5 bg-primary text-background rounded-full flex items-center justify-center text-[10px] font-black">
                            {selectedRows.length}
                        </span>
                        Selected
                    </div>
                    <div className="h-4 w-px bg-white/20" />
                    <div className="flex items-center gap-4">
                        <button className="text-white hover:text-red-400 transition-colors text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Trash2 size={14} /> Delete
                        </button>
                        <button className="text-white hover:text-primary transition-colors text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Tag size={14} /> Tag
                        </button>
                        <button className="text-primary hover:brightness-110 transition-colors text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Download size={14} /> Export
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TradeDataGrid;
