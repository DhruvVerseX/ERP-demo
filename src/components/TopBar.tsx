import React from 'react';
import { Search, Bell, Grid, ChevronDown } from 'lucide-react';

interface TopBarProps {
  currentView: string;
}

export function TopBar({ currentView }: TopBarProps) {
  const titles: Record<string, string> = {
    dashboard: 'Clinical Dashboard',
    patients: 'Patient Management',
    appointments: 'Appointment Scheduling',
    staff: 'Staff Directory',
    community: 'Clinical Community',
    analytics: 'Performance Analytics',
    settings: 'System Settings',
  };

  const title = titles[currentView] || 'Viruj Health';

  return (
    <header className="flex justify-between items-center w-full px-10 py-5 bg-slate-50 sticky top-0 z-30 border-b border-slate-200">
      <div className="flex items-center gap-8">
        <h2 className="text-2xl font-bold tracking-tight text-on-surface headline">{title}</h2>
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={18} />
          <input 
            className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-lg w-80 text-sm focus:ring-2 focus:ring-primary/20" 
            placeholder="Search patients, records, doctors..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-slate-50"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-200/50 rounded-full transition-colors">
          <Grid size={20} />
        </button>
        <div className="h-8 w-px bg-slate-200"></div>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-200/50 p-1.5 rounded-lg transition-colors">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-on-surface">Dr. Sarah Chen</p>
            <p className="text-[10px] text-outline">Chief Administrator</p>
          </div>
          <img 
            alt="User Profile" 
            className="w-9 h-9 rounded-lg object-cover ring-2 ring-primary/10" 
            src="https://images.unsplash.com/photo-1559839734-2b71f1536783?w=100&h=100&fit=crop"
          />
          <ChevronDown size={14} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}
