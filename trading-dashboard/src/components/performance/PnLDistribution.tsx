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

interface PnLDistributionProps {
    data?: { range: string; count: number; value: number }[];
    loading?: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-background/90 backdrop-blur-md border border-border p-3 rounded-lg shadow-xl">
                <p className="text-[10px] text-muted-foreground uppercase font-bold mb-1">PnL Range</p>
                <p className="text-sm font-bold text-foreground mb-2">{data.range}</p>
                <div className="flex justify-between gap-8 items-center">
                    <span className="text-muted-foreground text-xs">Trade Count:</span>
                    <span className="text-primary font-black">{data.count}</span>
                </div>
            </div>
        );
    }
    return null;
};

export const PnLDistribution: React.FC<PnLDistributionProps> = ({ data: propsData, loading }) => {
    const data = propsData || [];

    if (loading) {
        return <div className="h-[400px] w-full bg-muted animate-pulse rounded-xl" />;
    }
    if (data.length === 0) {
        return <div className="h-[400px] w-full flex items-center justify-center text-sm text-muted-foreground">No distribution data for the selected filters.</div>;
    }

    return (
        <div className="h-[400px] w-full pt-8">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="hsla(var(--border) / 0.1)"
                    />
                    <XAxis
                        dataKey="range"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600 }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsla(var(--primary) / 0.05)' }} />
                    <ReferenceLine x="$0" stroke="hsla(var(--foreground) / 0.2)" strokeWidth={2} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.value >= 0 ? 'hsl(var(--primary))' : '#ff3b3b'}
                                fillOpacity={0.8}
                            />
                        ))}
                    </Bar>
                    <ReferenceLine y={0} stroke="hsla(var(--border) / 0.5)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PnLDistribution;
