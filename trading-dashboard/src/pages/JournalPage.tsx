import React, { useState } from 'react';
import TradeDataGrid from '../components/journal/TradeDataGrid';
import TradeDetailDrawer from '../components/journal/TradeDetailDrawer';
import { Filter, Plus } from 'lucide-react';
import { useJournalTrades, useRiskEvents, type JournalTrade } from '../hooks/useJournalData';

const JournalPage: React.FC = () => {
    const { data: trades = [], isLoading } = useJournalTrades();
    const [selectedTrade, setSelectedTrade] = useState<JournalTrade | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const { data: riskEvents = [], isLoading: riskLoading } = useRiskEvents(selectedTrade?.ticket ?? null);

    const handleRowClick = (trade: JournalTrade) => {
        setSelectedTrade(trade);
        setIsDrawerOpen(true);
    };

    return (
        <div className="flex flex-col gap-8 animate-in fade-in duration-500 h-full overflow-hidden">
            <div className="flex flex-wrap justify-between items-end gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-foreground tracking-tight">Operation Journal</h1>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-70">Comprehensive trade audit & strategy reflection</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent border border-border text-xs font-black uppercase tracking-widest hover:bg-accent/80 transition-all">
                        <Filter size={14} /> Filter
                    </button>
                    <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                        <Plus size={14} className="stroke-[4px]" /> Manual Entry
                    </button>
                </div>
            </div>

            <TradeDataGrid trades={trades} loading={isLoading} onRowClick={handleRowClick} />

            <TradeDetailDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                trade={selectedTrade}
                riskEvents={riskEvents}
                riskLoading={riskLoading}
            />
        </div>
    );
};

export default JournalPage;
