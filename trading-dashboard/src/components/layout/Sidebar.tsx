import React from "react";
import { NavLink } from "react-router-dom";
import { useBrand } from "../../contexts/BrandContext";
import { cn } from "../../lib/utils";
import {
  LayoutDashboard,
  LineChart,
  Zap,
  History,
  Settings,
  LogOut,
  ChevronRight,
  TrendingUp
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { brandLogo } = useBrand();

  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Performance", path: "/performance", icon: LineChart },
    { name: "Execution", path: "/execution", icon: Zap },
    { name: "Journal", path: "/journal", icon: History },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card dark:bg-card-dark flex flex-col h-screen fixed sticky top-0">
      <div className="p-6 flex items-center gap-4 border-b border-border/50">
        <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-lg shadow-primary/5 p-1.5 overflow-hidden">
          {brandLogo ? (
            <img src={brandLogo} alt="Logo" className="w-full h-full object-contain" />
          ) : (
            <TrendingUp size={24} className="stroke-[3px]" />
          )}
        </div>
        <div>
          <h1 className="text-sm font-black text-foreground uppercase tracking-wider leading-none">Antigravity</h1>
          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mt-1 opacity-70">Alpha Desk</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
              isActive
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} />
              <span className="text-xs font-black uppercase tracking-widest">{item.name}</span>
            </div>
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 space-y-4">
        <div className="bg-accent/30 rounded-2xl p-4 border border-border/50">
          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-2 opacity-70 tracking-[0.2em]">Engine Status</p>
          <div className="flex items-center gap-2">
            <div className="size-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.8)]" />
            <span className="text-xs font-black text-foreground uppercase tracking-widest">Connected</span>
          </div>
        </div>

        <NavLink
          to="/settings"
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group w-full",
            isActive
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <Settings size={18} />
          <span className="text-xs font-black uppercase tracking-widest">Settings</span>
        </NavLink>

        <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-all opacity-50 hover:opacity-100">
          <LogOut size={18} />
          <span className="text-xs font-black uppercase tracking-widest">Logoff</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
