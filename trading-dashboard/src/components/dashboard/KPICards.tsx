import React from 'react';
import { Wallet, Target, Activity, Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { cn, formatCurrency, formatNumber } from '../../lib/utils';
import type { DashboardKpis } from '../../hooks/useDashboardData';

interface KPICardProps {
    title: string;
    value: string | number;
    trend?: number;
    icon: React.ReactNode;
    progress?: number;
    loading?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, trend, icon, progress, loading }) => (
    <div className="bg-card dark:bg-card-dark border border-border rounded-2xl p-6 shadow-sm hover:border-primary/50 transition-all duration-300 group">
        <div className="flex justify-between items-start mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                {icon}
            </div>
            {trend !== undefined && (
                <div className={cn(
                    "flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold",
                    trend >= 0 ? "text-green-500 bg-green-500/10" : "text-red-500 bg-red-500/10"
                )}>
                    {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {Math.abs(trend)}%
                </div>
            )}
        </div>
        <div className="space-y-1">
            <p className="text-muted-foreground text-sm font-medium">{title}</p>
            {loading ? (
                <div className="h-9 w-24 bg-muted animate-pulse rounded" />
            ) : (
                <h3 className="text-3xl font-extrabold tracking-tight text-foreground">{value}</h3>
            )}
        </div>
        {progress !== undefined && (
            <div className="mt-4 flex items-center gap-2">
                <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        )}
    </div>
);

interface KPICardsProps {
    data: DashboardKpis;
    loading?: boolean;
}

export const KPICards: React.FC<KPICardsProps> = ({ data, loading }) => {
    const stats = [
        { title: 'Total Net Profit', value: formatCurrency(data.totalNetProfit), icon: <Wallet size={20} />, progress: Math.min(100, Math.abs(data.winRatePercent)) },
        { title: 'Win Rate', value: `${data.winRatePercent.toFixed(2)}%`, icon: <Target size={20} /> },
        { title: 'Active Magic Numbers', value: formatNumber(data.activeMagicNumbers), icon: <Zap size={20} /> },
        { title: 'Total Trades', value: formatNumber(data.totalTrades), icon: <Activity size={20} /> },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
                <KPICard key={index} {...stat} loading={loading} />
            ))}
        </div>
    );
};

export default KPICards;
