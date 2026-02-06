import React from 'react';
import EquityCurve from '../components/performance/EquityCurve';
import PnLDistribution from '../components/performance/PnLDistribution';
import SymbolBreakdown from '../components/performance/SymbolBreakdown';
import { usePerformanceData } from '../hooks/usePerformanceData';

const PerformancePage: React.FC = () => {
    const { equityCurve, pnlDistribution, symbolBreakdown, isLoading } = usePerformanceData();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-foreground tracking-tight">Performance Analytics</h1>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-70">Deep dive into profitability and wealth growth</p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                <div className="bg-card dark:bg-card-dark p-6 rounded-2xl border border-border shadow-xl">
                    <h3 className="text-lg font-black text-foreground uppercase tracking-wider mb-6">Equity Growth Curve</h3>
                    <EquityCurve data={equityCurve} loading={isLoading} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-card dark:bg-card-dark p-6 rounded-2xl border border-border shadow-xl">
                        <h3 className="text-lg font-black text-foreground uppercase tracking-wider mb-6">PnL Distribution (Histogram)</h3>
                        <PnLDistribution data={pnlDistribution} loading={isLoading} />
                    </div>
                    <div className="bg-card dark:bg-card-dark p-6 rounded-2xl border border-border shadow-xl">
                        <h3 className="text-lg font-black text-foreground uppercase tracking-wider mb-6">Symbol Profit Breakdown</h3>
                        <SymbolBreakdown data={symbolBreakdown} loading={isLoading} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PerformancePage;
