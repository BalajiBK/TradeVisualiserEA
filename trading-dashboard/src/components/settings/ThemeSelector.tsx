import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { THEMES } from '../../lib/themes';
import { cn } from '../../lib/utils';
import { Check, Settings2 as Tune } from 'lucide-react';

export const ThemeSelector: React.FC = () => {
    const { currentTheme, setTheme } = useTheme();

    return (
        <div className="bg-card dark:bg-card-dark rounded-xl border border-border p-8 shadow-xl">
            <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-black text-foreground uppercase tracking-wider">Visual Presets</h2>
                    <p className="text-xs text-muted-foreground font-bold tracking-widest uppercase opacity-70">Personalize your desk experience</p>
                </div>
                <span className="text-[10px] font-black px-3 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-widest border border-primary/20">
                    {THEMES.length} Presets Available
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {THEMES.map((theme) => {
                    const isSelected = currentTheme.id === theme.id;
                    return (
                        <button
                            key={theme.id}
                            onClick={() => setTheme(theme)}
                            className={cn(
                                "flex flex-col gap-4 group text-left rounded-xl p-3 transition-all duration-300 border-2",
                                isSelected
                                    ? "border-primary bg-primary/5 shadow-[0_0_20px_rgba(var(--primary),0.1)]"
                                    : "border-transparent bg-accent/20 hover:bg-accent/40"
                            )}
                        >
                            <div
                                className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-border p-2 flex flex-col gap-1.5"
                                style={{ backgroundColor: theme.colors.background }}
                            >
                                <div className="flex justify-between items-center px-1">
                                    <div className="h-1.5 w-6 rounded-full" style={{ backgroundColor: theme.colors.mutedForeground, opacity: 0.3 }}></div>
                                    <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                                </div>
                                <div className="flex gap-1.5 h-full">
                                    <div className="w-1/4 h-full rounded-md flex flex-col gap-1 p-1" style={{ backgroundColor: theme.colors.card, opacity: 0.5 }}>
                                        <div className="h-1 w-full rounded" style={{ backgroundColor: theme.colors.primary, opacity: 0.4 }}></div>
                                    </div>
                                    <div className="flex-1 h-full rounded-md p-2 flex flex-col gap-2" style={{ backgroundColor: theme.colors.card }}>
                                        <div className="h-3 w-full rounded relative overflow-hidden" style={{ backgroundColor: theme.colors.primary, opacity: 0.1 }}>
                                            <div className="absolute inset-y-0 left-0 w-2/3" style={{ backgroundColor: theme.colors.primary }}></div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-1 grow">
                                            <div className="rounded" style={{ backgroundColor: theme.colors.mutedForeground, opacity: 0.1 }}></div>
                                            <div className="rounded" style={{ backgroundColor: theme.colors.mutedForeground, opacity: 0.1 }}></div>
                                        </div>
                                    </div>
                                </div>
                                {isSelected && (
                                    <div className="absolute top-2 right-2 bg-primary text-primary-foreground size-5 rounded-full flex items-center justify-center shadow-lg">
                                        <Check size={12} className="stroke-[4px]" />
                                    </div>
                                )}
                            </div>
                            <div className="px-1 pb-1">
                                <p className={cn("font-black text-xs uppercase tracking-widest transition-colors", isSelected ? "text-primary" : "text-foreground")}>
                                    {theme.name}
                                </p>
                                <div className="flex gap-1 mt-2">
                                    <div className="size-2.5 rounded-full border border-border" style={{ backgroundColor: theme.colors.background }}></div>
                                    <div className="size-2.5 rounded-full border border-border" style={{ backgroundColor: theme.colors.primary }}></div>
                                    <div className="size-2.5 rounded-full border border-border" style={{ backgroundColor: theme.colors.card }}></div>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary border border-primary/20">
                        <Tune size={24} />
                    </div>
                    <div>
                        <p className="font-black text-sm uppercase tracking-widest text-foreground">Advanced Control</p>
                        <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-tight opacity-70">Enable experimental color overrides</p>
                    </div>
                </div>
                <div className="relative inline-flex items-center cursor-pointer group">
                    <div className="w-12 h-6 bg-accent rounded-full border border-border transition-colors group-hover:border-primary/50"></div>
                    <div className="absolute left-1 top-1 size-4 bg-muted-foreground rounded-full transition-all"></div>
                </div>
            </div>
        </div>
    );
};

export default ThemeSelector;
