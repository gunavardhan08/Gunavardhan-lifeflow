import React from 'react';
import {
  Home,
  CheckCircle2,
  CalendarDays,
  Star,
  AlertTriangle,
  Bike,
  Wallet,
  HeartPulse,
  FileText,
  Target,
  BarChart2,
  Calendar,
  Flame,
  Focus,
  Zap,
} from 'lucide-react';

export type ActiveTab =
  | 'dashboard'
  | 'habits'
  | 'planner'
  | 'favorites'
  | 'important'
  | 'bike'
  | 'expenses'
  | 'health'
  | 'notes'
  | 'goals'
  | 'analytics'
  | 'calendar';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  accentColor: string;
  importantCount: number;
  streakDays: number;
  onOpenFocusMode: () => void;
}

export const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'habits', label: 'Daily Habits', icon: CheckCircle2 },
  { id: 'planner', label: 'Weekly Planner', icon: CalendarDays },
  { id: 'favorites', label: 'Favorites', icon: Star },
  { id: 'important', label: 'Important', icon: AlertTriangle },
  { id: 'bike', label: 'Bike Tracker', icon: Bike },
  { id: 'expenses', label: 'Expense Tracker', icon: Wallet },
  { id: 'health', label: 'Health & Wellness', icon: HeartPulse },
  { id: 'notes', label: 'Notes & Vault', icon: FileText },
  { id: 'goals', label: 'Goals & Milestones', icon: Target },
  { id: 'analytics', label: 'Analytics & Life Score', icon: BarChart2 },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  accentColor,
  importantCount,
  streakDays,
  onOpenFocusMode,
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/[0.08] p-4 space-y-6 min-h-[calc(100vh-4rem)] bg-[#05070A]">
        {/* Quick Streak & Focus Banner */}
        <div className="p-4 rounded-3xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{streakDays} Days Streak</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              Level 4
            </span>
          </div>
          <p className="text-[11px] text-slate-400">You are on an 18-day unbroken streak!</p>
          <button
            onClick={onOpenFocusMode}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-2xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-indigo-300 text-xs font-semibold transition-all"
          >
            <Focus className="w-3.5 h-3.5 text-indigo-400" />
            <span>Enter Focus Mode</span>
          </button>
        </div>

        {/* Nav list */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs transition-all ${
                  isActive
                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04] font-medium'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'scale-110 text-indigo-400' : 'opacity-70'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.id === 'important' && importantCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-500/30 text-rose-300 border border-rose-500/40">
                    {importantCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-2xl bg-[#05070A]/90 border-t border-white/[0.08] px-2 py-2 flex items-center justify-around">
        {[
          { id: 'dashboard' as ActiveTab, label: 'Home', icon: Home },
          { id: 'habits' as ActiveTab, label: 'Habits', icon: CheckCircle2 },
          { id: 'planner' as ActiveTab, label: 'Planner', icon: CalendarDays },
          { id: 'bike' as ActiveTab, label: 'Bike', icon: Bike },
          { id: 'health' as ActiveTab, label: 'Health', icon: HeartPulse },
          { id: 'expenses' as ActiveTab, label: 'Expenses', icon: Wallet },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all ${
                isActive ? 'text-indigo-400 font-bold scale-105 bg-indigo-500/10 border border-indigo-500/20' : 'text-slate-400 opacity-70'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
