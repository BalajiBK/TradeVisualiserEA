import React, { useRef, useState } from 'react';
import { useBrand } from '../../contexts/BrandContext';
import { cn } from '../../lib/utils';
import {
    CloudUpload,
    Trash2,
    Download,
    Info,
    Palette,
    ChevronRight,
    Lock,
    Edit2
} from 'lucide-react';

export const BrandUploader: React.FC = () => {
    const { brandLogo, setBrandLogo, primaryColor } = useBrand();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBrandLogo(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBrandLogo(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <section className="flex flex-col gap-8 max-w-[800px] w-full">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
                    <span>Settings</span>
                    <ChevronRight size={10} />
                    <span className="text-foreground">Brand Identity</span>
                </div>
                <h2 className="text-3xl font-black text-foreground tracking-tight">Brand Identity</h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xl font-medium">
                    Customize your trading desk's presence. Upload your firm's logo to appear on execution reports, account statements, and the internal operations console.
                </p>
            </div>

            <div className="bg-card dark:bg-card-dark border border-border rounded-2xl shadow-2xl p-8 flex flex-col gap-8">
                <div>
                    <h3 className="text-lg font-black text-foreground uppercase tracking-wider mb-1">Trading Logotype</h3>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest opacity-70">Visible in sidebar and terminal layouts</p>
                </div>

                <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        "group relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer",
                        isDragging ? "border-primary bg-primary/10" : "border-border bg-accent/20 hover:border-primary/50 hover:bg-accent/40"
                    )}
                >
                    <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-primary border border-primary/20">
                        <CloudUpload size={32} />
                    </div>
                    <div className="text-center">
                        <p className="text-foreground font-black text-sm uppercase tracking-widest mb-1">Drop Firm Logic Here</p>
                        <p className="text-muted-foreground text-[10px] font-bold uppercase">or <span className="text-primary">browse files</span> for upload</p>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".jpg,.png,.svg"
                        className="hidden"
                    />
                </div>

                <div className="flex items-center gap-3 text-muted-foreground text-[10px] px-2 font-black uppercase tracking-widest opacity-60">
                    <Info size={14} className="text-primary" />
                    <span>Max file size 2MB (SVG preferred). Square aspect ratio recommended.</span>
                </div>

                <hr className="border-border" />

                <div className="flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-black text-foreground uppercase tracking-widest">Active Logo</span>
                            <span className="text-[10px] text-muted-foreground font-mono">
                                {brandLogo ? 'firm_identity_custom.png' : 'system_default.svg'}
                            </span>
                        </div>
                        <div className="relative size-16 rounded-xl overflow-hidden border-2 border-primary/20 p-2 bg-white flex items-center justify-center shadow-lg shadow-primary/5">
                            {brandLogo ? (
                                <img src={brandLogo} alt="Brand" className="max-w-full max-h-full object-contain" />
                            ) : (
                                <div className="text-primary"><Palette size={24} /></div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-foreground hover:bg-accent border border-border rounded-lg transition-all flex items-center gap-2">
                            <Download size={14} /> Download
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setBrandLogo(null); }}
                            className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-lg transition-all flex items-center gap-2"
                        >
                            <Trash2 size={14} /> Purge Identity
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-card dark:bg-card-dark border border-border rounded-2xl shadow-xl p-8">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-black text-foreground uppercase tracking-wider">Terminal Palette</h3>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest opacity-70">Define report & UI accent colors</p>
                    </div>
                    <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:brightness-110 shadow-lg shadow-primary/20 transition-all">
                        Lock Palette
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-accent/20 border border-border flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div
                                className="size-10 rounded-lg shadow-inner border border-white/10"
                                style={{ backgroundColor: primaryColor }}
                            />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-foreground uppercase tracking-widest">Primary Accent</span>
                                <span className="text-[11px] font-mono text-muted-foreground font-bold">{primaryColor.toUpperCase()}</span>
                            </div>
                        </div>
                        <Edit2 size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-4 rounded-xl bg-accent/10 border border-border/50 flex items-center justify-between opacity-50 grayscale select-none">
                        <div className="flex items-center gap-3">
                            <div
                                className="size-10 rounded-lg bg-muted border border-border/20"
                            />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Secondary</span>
                                <span className="text-[11px] font-mono text-muted-foreground opacity-50 font-bold">LOCKED</span>
                            </div>
                        </div>
                        <Lock size={14} className="text-muted-foreground" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandUploader;
