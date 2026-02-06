import React from 'react';
import KPICards from '../components/dashboard/KPICards';
import HealthMonitor from '../components/dashboard/HealthMonitor';
import AlertsPanel from '../components/dashboard/AlertsPanel';
import { useDashboardData } from '../hooks/useDashboardData';

const DashboardPage: React.FC = () => {
    const { kpis, health, alerts, isLoading } = useDashboardData();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-foreground tracking-tight">Executive Dashboard</h1>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-70">Real-time system oversight & performance KPIs</p>
            </div>

            <KPICards data={kpis} loading={isLoading} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 flex flex-col gap-6">
                    <HealthMonitor eas={health} loading={isLoading} />
                </div>
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <AlertsPanel alerts={alerts} loading={isLoading} />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
