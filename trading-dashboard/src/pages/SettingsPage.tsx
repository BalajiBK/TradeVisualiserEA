import React from 'react';
import ThemeSelector from '../components/settings/ThemeSelector';
import BrandUploader from '../components/settings/BrandUploader';
import { Shield, Bell, Database, Globe } from 'lucide-react';

const SettingsPage: React.FC = () => {
    return (
        <div className="space-y-12 animate-in fade-in duration-500 pb-20">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-foreground tracking-tight">Control Center</h1>
                <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest opacity-70">Manage your desk preferences & brand identity</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4 space-y-2">
                    <h3 className="text-lg font-black text-foreground uppercase tracking-wider">Visual Experience</h3>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed uppercase tracking-widest opacity-70">
                        Customize the look and feel of your workspace. Choose from presets or define your own brand identity for white-label reports.
                    </p>
                    <div className="mt-8 space-y-4 pt-6">
                        {[
                            { icon: Shield, label: 'Security & Auth', desc: 'Manage API keys and MFA' },
                            { icon: Bell, label: 'Alert Config', desc: 'Notification triggers & webhooks' },
                            { icon: Database, label: 'Supabase Sync', desc: 'Configure real-time data flow' },
                            { icon: Globe, label: 'Connectivity', desc: 'Node endpoints and proxy settings' },
                        ].map((item) => (
                            <div key={item.label} className="flex gap-4 p-4 rounded-xl border border-transparent hover:border-border hover:bg-accent/20 transition-all cursor-pointer group">
                                <div className="size-10 rounded-lg bg-accent flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                                    <item.icon size={20} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-black text-foreground uppercase tracking-widest">{item.label}</span>
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight opacity-60">{item.desc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-8 flex flex-col gap-12">
                    <ThemeSelector />
                    <BrandUploader />
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
