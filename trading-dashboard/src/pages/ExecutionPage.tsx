import React from 'react';
import SlippageAnalysis from '../components/execution/SlippageAnalysis';
import LatencyMonitor from '../components/execution/LatencyMonitor';
import SignalAccuracyTable from '../components/execution/SignalAccuracyTable';
import { useExecutionData } from '../hooks/useExecutionData';

const ExecutionPage: React.FC = () => {
    const { slippageData, latencyData, signalAccuracyData, isLoading } = useExecutionData();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-foreground tracking-tight">Execution Analysis</h1>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-70">Infrastructure performance & order precision metrics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <SlippageAnalysis data={slippageData} loading={isLoading} />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <LatencyMonitor data={latencyData} loading={isLoading} />
                </div>
            </div>

            <div className="flex flex-col gap-4">
                <h3 className="text-lg font-black text-foreground uppercase tracking-wider">Signal Precision Audit</h3>
                <SignalAccuracyTable data={signalAccuracyData} loading={isLoading} />
            </div>
        </div>
    );
};

export default ExecutionPage;
