import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine
} from 'recharts';
import { formatCurrency } from '../../lib/utils';

interface EquityCurveProps {
    data?: { date: string; equity: number }[];
    loading?: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-background/80 backdrop-blur-md border border-border p-3 rounded-xl shadow-2xl">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">{label}</p>
                <p className="text-sm font-bold text-foreground">Equity: {formatCurrency(payload[0].value)}</p>
                {payload[0].payload.change && (
                    <p className="text-[10px] font-bold text-primary">
                        {payload[0].payload.change >= 0 ? '+' : ''}{payload[0].payload.change}% Today
                    </p>
                )}
            </div>
        );
    }
    return null;
};

export const EquityCurve: React.FC<EquityCurveProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    if (loading) {
        return <div className="h-[400px] w-full bg-muted animate-pulse rounded-2xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[400px] w-full flex items-center justify-center text-sm text-muted-foreground">No performance data for the selected filters.</div>;
    }

    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsla(var(--border) / 0.1)"
                    />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                        tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                        type="monotone"
                        dataKey="equity"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorEquity)"
                        animationDuration={1500}
                    />
                    <ReferenceLine y={40000} stroke="hsla(var(--foreground) / 0.1)" strokeDasharray="3 3" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default EquityCurve;
