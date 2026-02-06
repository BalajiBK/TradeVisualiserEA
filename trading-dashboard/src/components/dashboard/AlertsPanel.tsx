import React from 'react';
import { AlertTriangle, ShieldAlert, Bell, Trash2, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { DashboardAlert } from '../../hooks/useDashboardData';

const AlertItem: React.FC<{ alert: DashboardAlert }> = ({ alert }) => {
    const Icon = alert.severity === 'critical' ? ShieldAlert :
        alert.severity === 'warning' ? AlertTriangle : Bell;

    return (
        <div className="p-4 border-b border-border hover:bg-accent/30 cursor-pointer transition-colors group">
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Icon className={cn(
                        "size-5",
                        alert.severity === 'critical' ? "text-red-500 animate-pulse" :
                            alert.severity === 'warning' ? "text-amber-500" : "text-blue-500"
                    )} />
                    <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-extrabold uppercase text-white tracking-widest",
                        alert.severity === 'critical' ? "bg-red-500" :
                            alert.severity === 'warning' ? "bg-amber-500" : "bg-blue-500"
                    )}>
                        {alert.severity}
                    </span>
                </div>
                <span className="text-muted-foreground text-[11px] font-medium">{alert.timestamp}</span>
            </div>
            <div className="flex justify-between items-baseline gap-2">
                <h3 className="text-sm font-bold tracking-tight text-foreground">{alert.symbol}</h3>
                <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 rounded">ID: {alert.id}</span>
            </div>
            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                {alert.message}
            </p>
        </div>
    );
};

interface AlertsPanelProps {
    alerts: DashboardAlert[];
    loading?: boolean;
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts, loading }) => {

    return (
        <div className="bg-card dark:bg-card-dark border border-border rounded-xl flex flex-col shadow-lg overflow-hidden h-full">
            {/* Panel Header */}
            <div className="p-5 border-b border-border flex items-center justify-between shrink-0 bg-accent/10">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-foreground">System Alerts</h2>
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full border border-primary/20">
                        {alerts.length} Active
                    </span>
                </div>
                <button className="text-muted-foreground hover:text-red-500 text-sm font-bold transition-colors flex items-center gap-1">
                    <Trash2 size={16} />
                    Clear All
                </button>
            </div>

            {/* Scrollable List Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {loading && <div className="h-32 bg-muted animate-pulse m-4 rounded-lg" />}
                {!loading && alerts.length === 0 && (
                    <div className="p-4 text-sm text-muted-foreground">No recent failures for the current filter.</div>
                )}
                {alerts.map((alert) => (
                    <AlertItem key={alert.id} alert={alert} />
                ))}
            </div>

            {/* Panel Footer */}
            <div className="p-4 bg-accent/5 border-t border-border flex justify-center shrink-0">
                <button className="w-full bg-primary/10 hover:bg-primary/20 text-primary font-bold py-2 rounded-lg transition-all text-sm flex items-center justify-center gap-2">
                    View Full Activity Log
                    <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
};

export default AlertsPanel;
