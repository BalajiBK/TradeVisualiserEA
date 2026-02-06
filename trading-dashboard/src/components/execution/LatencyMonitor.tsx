import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceLine
} from 'recharts';
import { formatNumber } from '../../lib/utils';
import { AlertTriangle } from 'lucide-react';

interface LatencyData {
    bin: string;
    count: number;
    severity: 'fast' | 'moderate' | 'slow';
}

interface LatencyMonitorProps {
    data?: LatencyData[];
    loading?: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-background/90 backdrop-blur-md border border-border p-2 rounded shadow-xl">
                <p className="text-[10px] font-bold text-foreground">{data.bin}ms Range</p>
                <p className="text-xs font-bold text-primary">{formatNumber(data.count)} Orders</p>
            </div>
        );
    }
    return null;
};

export const LatencyMonitor: React.FC<LatencyMonitorProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    if (loading) {
        return <div className="h-[400px] w-full bg-muted animate-pulse rounded-2xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[400px] w-full flex items-center justify-center text-sm text-muted-foreground">No latency data for the selected filters.</div>;
    }

    return (
        <div className="bg-card dark:bg-card-dark rounded-2xl border border-border shadow-lg flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col">
                    <h4 className="text-lg font-bold tracking-tight text-foreground">Fill Latency Distribution</h4>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Historical bins (Last 24 Hours)</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-primary" />
                        <span className="text-[10px] font-bold uppercase text-muted-foreground">Optimal</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-amber-500" />
                        <span className="text-[10px] font-bold uppercase text-muted-foreground">Warning</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-red-500" />
                        <span className="text-[10px] font-bold uppercase text-muted-foreground">Critical</span>
                    </div>
                </div>
            </div>

            <div className="p-6 h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsla(var(--border) / 0.1)" />
                        <XAxis
                            dataKey="bin"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                            tickFormatter={(v) => v >= 1000 ? `${v / 1000}k` : v}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsla(var(--primary) / 0.05)' }} />
                        <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.severity === 'fast' ? 'hsl(var(--primary))' : entry.severity === 'moderate' ? '#f59e0b' : '#f43f5e'}
                                    fillOpacity={0.8}
                                />
                            ))}
                        </Bar>
                        <ReferenceLine x="100-200" stroke="hsla(var(--foreground) / 0.3)" strokeDasharray="3 3" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="px-6 py-4 bg-accent/5 border-t border-border flex items-center gap-6 overflow-x-auto">
                <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase font-black">P90</span>
                    <span className="text-sm font-bold text-foreground">{data[Math.floor(data.length * 0.9)]?.bin || '-'}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase font-black">P95</span>
                    <span className="text-sm font-bold text-foreground">{data[Math.floor(data.length * 0.95)]?.bin || '-'}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase font-black text-red-500">P99</span>
                    <span className="text-sm font-bold text-red-500">{data[data.length - 1]?.bin || '-'}</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                    <AlertTriangle size={14} className="text-amber-500" />
                    <span className="text-[10px] text-muted-foreground font-medium italic">Spike detected on NYC-LDN Node</span>
                </div>
            </div>
        </div>
    );
};

export default LatencyMonitor;
