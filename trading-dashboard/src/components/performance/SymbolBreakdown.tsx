import React from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../../lib/utils';
import { TrendingUp, Info } from 'lucide-react';

interface SymbolBreakdownProps {
    data?: { name: string; value: number; percent: number; color: string }[];
    loading?: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-background/90 backdrop-blur-md border border-border p-3 rounded-lg shadow-xl">
                <p className="text-sm font-bold text-foreground mb-1">{payload[0].name}</p>
                <p className="text-xs text-primary font-bold">Profit: {formatCurrency(payload[0].value)}</p>
                <p className="text-[10px] text-muted-foreground">Allocation: {payload[0].payload.percent}%</p>
            </div>
        );
    }
    return null;
};

export const SymbolBreakdown: React.FC<SymbolBreakdownProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    const totalProfit = data.reduce((sum: number, item: any) => sum + item.value, 0);

    if (loading) {
        return <div className="h-[400px] w-full bg-muted animate-pulse rounded-xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[400px] w-full flex items-center justify-center text-sm text-muted-foreground">No symbol breakdown data for the selected filters.</div>;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            <div className="lg:col-span-8 flex flex-col items-center justify-center relative min-h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                            animationBegin={0}
                            animationDuration={1500}
                        >
                            {data.map((entry: any, index: number) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.color}
                                    className="hover:opacity-80 transition-opacity cursor-pointer outline-none"
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Labels */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-muted-foreground text-xs font-medium uppercase tracking-widest">Total Profit</span>
                    <span className="text-3xl font-black text-foreground mt-1">{formatCurrency(totalProfit)}</span>
                    <div className="flex items-center gap-1 text-primary mt-2 bg-primary/10 px-2 py-0.5 rounded-full">
                        <TrendingUp size={12} />
                        <span className="text-[10px] font-bold">+12.5%</span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4 py-4">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Symbol Breakdown</h4>
                    <span className="text-[10px] font-medium text-muted-foreground">{data.length} Assets</span>
                </div>

                <div className="space-y-2 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                    {data.map((item: any) => (
                        <div key={item.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 transition-all cursor-pointer border border-transparent hover:border-border">
                            <div className="flex items-center gap-3">
                                <div
                                    className="size-3 rounded-full"
                                    style={{ backgroundColor: item.color }}
                                />
                                <div>
                                    <p className="text-xs font-bold text-foreground">{item.name}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-foreground">{formatCurrency(item.value)}</p>
                                <span className="text-[10px] text-muted-foreground">{item.percent}%</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-auto pt-4 border-t border-border/50">
                    <div className="bg-primary/5 rounded-lg p-3 flex items-start gap-3">
                        <Info size={14} className="text-primary mt-0.5" />
                        <p className="text-[10px] text-muted-foreground leading-relaxed">
                            <span className="text-primary font-bold">{data[0]?.name || 'N/A'}</span> remains your most profitable asset, contributing to nearly half of your earnings.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SymbolBreakdown;
