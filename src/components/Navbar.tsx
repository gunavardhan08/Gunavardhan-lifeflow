import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Plus,
  Bell,
  Sun,
  Moon,
  Shield,
  Clock,
  CloudSun,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Mic,
} from 'lucide-react';
import { UserProfile, ThemeMode } from '../types';

interface NavbarProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onOpenQuickAdd: () => void;
  onOpenAiAssistant: () => void;
  onOpenVoiceAssistant?: () => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onOpenNotifications: () => void;
  onTriggerFullReminderAlert: () => void;
  unreadNotificationsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onUpdateProfile,
  onOpenQuickAdd,
  onOpenAiAssistant,
  onOpenVoiceAssistant,
  onOpenSearch,
  onOpenSettings,
  onOpenNotifications,
  onTriggerFullReminderAlert,
  unreadNotificationsCount,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
      setCurrentDate(
        now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    let nextTheme: ThemeMode = 'dark';
    if (profile.theme === 'dark') nextTheme = 'amoled';
    else if (profile.theme === 'amoled') nextTheme = 'light';
    else nextTheme = 'dark';

    onUpdateProfile({ theme: nextTheme });
  };

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-xl bg-[#05070A]/80 border-b border-white/[0.08] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand & Live Clock */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-indigo-500/25 accent-gradient transition-transform hover:scale-105">
              LF
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-xl tracking-tight text-white">
                LifeFlow
              </span>
              <span className="text-xs ml-1.5 font-semibold text-indigo-400/80 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20" title="Organize • Track • Grow">
                Personal Life Dashboard
              </span>
            </div>
          </div>

          {/* Clock & Weather pill */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-mono text-indigo-300 font-semibold">{currentTime}</span>
            <span className="opacity-30 text-white">•</span>
            <span className="text-slate-300">{currentDate}</span>
            <span className="opacity-30 text-white">•</span>
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-300">23°C Sunny</span>
          </div>
        </div>

        {/* Center: Search trigger */}
        <div className="flex-1 max-w-md mx-2">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.15] text-xs text-left transition-all group backdrop-blur-md"
          >
            <Search className="w-4 h-4 opacity-50 group-hover:text-indigo-400 transition-colors" />
            <span className="flex-1 opacity-60 truncate text-slate-300">
              Search tasks, habits, bike, notes, expenses...
            </span>
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] rounded-lg bg-white/10 font-mono opacity-60 text-slate-200">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Voice Assistant Button */}
          {onOpenVoiceAssistant && (
            <button
              onClick={onOpenVoiceAssistant}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold shadow-sm transition-all hover:scale-105"
              title="Speak with LifeFlow Voice Assistant"
            >
              <Mic className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span className="hidden md:inline">Voice AI</span>
            </button>
          )}

          {/* AI Life Coach */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold shadow-sm transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">AI Coach</span>
          </button>

          {/* Test Alert Simulation trigger */}
          <button
            onClick={onTriggerFullReminderAlert}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium transition-all"
            title="Simulate Full-Screen Rich Reminder Alert"
          >
            <Bell className="w-3.5 h-3.5 animate-bounce" />
            <span>Test Alert</span>
          </button>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors relative"
            title={`Current theme: ${profile.theme}. Click to change.`}
          >
            {profile.theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : profile.theme === 'amoled' ? (
              <Moon className="w-4 h-4 text-indigo-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400" />
            )}
          </button>

          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            className="p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors relative text-slate-200"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors text-slate-200"
            title="Settings & Personalization"
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Quick Add FAB Header Button */}
          <button
            onClick={onOpenQuickAdd}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-bold text-xs text-white shadow-lg shadow-indigo-500/20 accent-gradient accent-gradient-hover transition-transform hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden md:inline">Quick Add</span>
          </button>

          {/* Profile Avatar & E2E status */}
          <div className="flex items-center gap-2 pl-1 border-l border-white/[0.1]">
            <div className="relative group cursor-pointer" onClick={onOpenSettings}>
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/50"
              />
              {profile.encryptionEnabled && (
                <span
                  className="absolute -bottom-0.5 -right-0.5 bg-indigo-500 text-white rounded-full p-0.5 shadow-sm"
                  title="End-to-End Encryption Active"
                >
                  <ShieldCheck className="w-2.5 h-2.5" />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
