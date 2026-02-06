import React from 'react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    ZAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceLine
} from 'recharts';
import { formatNumber } from '../../lib/utils';
import { Info } from 'lucide-react';

interface SlippageData {
    signalPrice: number;
    executedPrice: number;
    slippageBps: number;
    symbol: string;
    venue: string;
    latency: number;
}

interface SlippageAnalysisProps {
    data?: SlippageData[];
    loading?: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-background/90 backdrop-blur-md border border-border p-4 rounded-xl shadow-2xl min-w-[180px]">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Trade Details</span>
                    <div className={cn(
                        "size-2 rounded-full shadow-sm",
                        data.slippageBps > 5 ? "bg-red-500 shadow-red-500/50" :
                            data.slippageBps > 2 ? "bg-yellow-400 shadow-yellow-400/50" :
                                "bg-primary shadow-primary/50"
                    )} />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Symbol</span>
                        <span className="font-bold">{data.symbol}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Slippage</span>
                        <span className={cn(
                            "font-bold",
                            data.slippageBps > 5 ? "text-red-500" :
                                data.slippageBps > 2 ? "text-yellow-400" :
                                    "text-primary"
                        )}>+{data.slippageBps} BPS</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Latency</span>
                        <span className="font-bold">{data.latency} ms</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">Venue</span>
                        <span className="font-bold">{data.venue}</span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

// Helper for conditional classNames inside the component
const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');

export const SlippageAnalysis: React.FC<SlippageAnalysisProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    if (loading) {
        return <div className="h-[500px] w-full bg-muted animate-pulse rounded-2xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[500px] w-full flex items-center justify-center text-sm text-muted-foreground">No slippage data for the selected filters.</div>;
    }

    return (
        <div className="h-full bg-card dark:bg-card-dark rounded-2xl border border-border shadow-lg flex flex-col relative overflow-hidden group">
            <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-primary"></span>
                        <span className="text-[10px] font-bold uppercase">Low (0-2 BPS)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-yellow-400"></span>
                        <span className="text-[10px] font-bold uppercase">Mid (2-5 BPS)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-red-500"></span>
                        <span className="text-[10px] font-bold uppercase">High (5+ BPS)</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Info size={14} className="text-muted-foreground cursor-help" />
                </div>
            </div>

            <div className="flex-1 min-h-[400px] p-6">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsla(var(--border) / 0.1)" />
                        <XAxis
                            type="number"
                            dataKey="signalPrice"
                            name="Signal Price"
                            unit=" USD"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                        />
                        <YAxis
                            type="number"
                            dataKey="executedPrice"
                            name="Executed Price"
                            unit=" USD"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                        />
                        <ZAxis type="number" range={[50, 400]} />
                        <Tooltip content={<CustomTooltip />} />
                        <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 100, y: 100 }]} stroke="hsl(var(--primary))" strokeDasharray="5 5" strokeOpacity={0.3} />
                        <Scatter name="Trades" data={data}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.slippageBps > 5 ? '#ef4444' : entry.slippageBps > 2 ? '#facc15' : 'hsl(var(--primary))'}
                                    fillOpacity={0.7}
                                    className="data-point hover:scale-150 transition-transform duration-200"
                                />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>

            <div className="p-4 pt-0 flex items-center justify-between border-t border-border/50">
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">Slippage Intensity</span>
                    <div className="h-1.5 w-32 rounded-full bg-gradient-to-r from-primary via-yellow-400 to-red-600" />
                </div>
                <div className="text-[10px] font-medium text-muted-foreground">
                    Total trades in view: {formatNumber(data.length)}
                </div>
            </div>
        </div>
    );
};

export default SlippageAnalysis;
