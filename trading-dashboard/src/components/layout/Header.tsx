import React from "react";
import { Bell, Search, Globe } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4 bg-accent/30 px-3 py-1.5 rounded-xl border border-border/50 group hover:border-border transition-all">
        <Search size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
        <input 
          placeholder="Command lookup..." 
          className="bg-transparent border-none focus:ring-0 text-xs font-bold uppercase tracking-widest text-foreground placeholder:text-muted-foreground/50 w-64"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/50 text-muted-foreground">
          <Globe size={14} />
          <span className="text-[10px] font-black uppercase">NYC-1</span>
        </div>
        
        <div className="flex items-center gap-4">
           <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
              <Bell size={20} />
              <div className="absolute top-2 right-2 size-1.5 bg-red-500 rounded-full border-2 border-background" />
           </button>
           <div className="size-9 rounded-full bg-cover bg-center border-2 border-primary/20 shadow-lg p-0.5 animate-in zoom-in-50 duration-500" style={{ backgroundImage: "url(\"https://lh3.googleusercontent.com/aida-public/AB6AXuCHr9K1B1C8D2XmRgV4F7Z9Q0Xl2W3M4N5O6P7Q8R9S0T1U2V3W4X5Y6Z\")" }}>
              <div className="size-full rounded-full bg-accent flex items-center justify-center text-[10px] font-black uppercase text-primary">JD</div>
           </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
