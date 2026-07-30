import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Flame,
  CheckCircle2,
  Clock,
  Bike,
  Wallet,
  TrendingUp,
  AlertCircle,
  Plus,
  ArrowRight,
  Sun,
  Award,
  ChevronRight,
  Droplets,
  Calendar as CalendarIcon,
  Activity,
  Zap,
  Mic,
  BrainCircuit,
} from 'lucide-react';
import {
  UserProfile,
  Habit,
  Task,
  ImportantReminder,
  BikeRecord,
  Expense,
  HealthLog,
  ReminderAlert,
} from '../../types';
import { AudioService } from '../../lib/audio';
import { HabitOptimizationCard } from '../HabitOptimizationCard';
import { getTimeBasedGreeting, getTimeOfDayCategory } from '../../lib/greeting';

interface DashboardViewProps {
  profile: UserProfile;
  habits: Habit[];
  tasks: Task[];
  importantReminders: ImportantReminder[];
  bikeRecord: BikeRecord;
  expenses: Expense[];
  healthLog: HealthLog;
  reminders: ReminderAlert[];
  onToggleHabit: (habitId: string) => void;
  onToggleTask: (taskId: string) => void;
  onUpdateHabitTime: (habitId: string, newTime: string) => void;
  onOpenQuickAdd: () => void;
  onNavigateTab: (tab: any) => void;
  onTriggerFullReminderAlert: () => void;
  onOpenVoiceAssistant?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  habits,
  tasks,
  importantReminders,
  bikeRecord,
  expenses,
  healthLog,
  reminders,
  onToggleHabit,
  onToggleTask,
  onUpdateHabitTime,
  onOpenQuickAdd,
  onNavigateTab,
  onTriggerFullReminderAlert,
  onOpenVoiceAssistant,
}) => {
  const [quote, setQuote] = useState<string>(
    'Focus on being productive instead of busy. Discipline equals freedom.'
  );

  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate stats
  const habitsToday = habits.length;
  const habitsCompletedToday = habits.filter((h) => h.completedDates.includes(todayStr)).length;
  const habitPercentage = habitsToday > 0 ? Math.round((habitsCompletedToday / habitsToday) * 100) : 0;

  const tasksToday = tasks.filter((t) => t.date === todayStr);
  const tasksCompletedToday = tasksToday.filter((t) => t.completed).length;

  const totalMonthlyExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  // Life Score Calculation (0-100)
  const lifeScore = Math.round(
    habitPercentage * 0.4 +
      (healthLog.waterIntakeMl / healthLog.waterGoalMl) * 20 +
      (healthLog.sleepHours / 8) * 20 +
      (tasksToday.length > 0 ? (tasksCompletedToday / tasksToday.length) * 20 : 20)
  );

  const greeting = getTimeBasedGreeting();
  const timeOfDayCat = getTimeOfDayCategory();
  const now = new Date();
  const formattedDate = `${now.toLocaleDateString('en-US', { weekday: 'long' })} • ${now.getDate()} ${now.toLocaleDateString('en-US', { month: 'short' })} • ${now.getFullYear()}`;

  useEffect(() => {
    // Fetch AI quote from server
    fetch('/api/ai/daily-quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName: profile.name, timeOfDay: timeOfDayCat }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.quote) setQuote(data.quote);
      })
      .catch(() => {});
  }, [profile.name, timeOfDayCat]);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* 1. Header Banner & Greeting */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl glass backdrop-blur-2xl border border-white/[0.08] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                LifeFlow • Organize • Track • Grow
              </span>
              <span className="text-xs text-slate-400">{formattedDate}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {greeting.toLowerCase().includes('how') ? `${greeting}, ` : `${greeting}, `}
              <span className="text-indigo-400">{profile.name}</span>
              {greeting.toLowerCase().includes('how') ? '?' : ''}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 italic max-w-2xl flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              "{quote}"
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Voice Assistant Banner Callout */}
            {onOpenVoiceAssistant && (
              <button
                onClick={onOpenVoiceAssistant}
                className="hidden sm:flex flex-col items-center justify-center p-3.5 rounded-2xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/40 text-white transition-all hover:scale-105 shadow-lg group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white mb-1 animate-pulse">
                  <Mic className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-extrabold text-indigo-200">Voice AI</span>
                <span className="text-[9px] text-slate-400">Talk to LifeFlow</span>
              </button>
            )}

            {/* Life Score Gauge */}
            <div className="flex items-center gap-4 bg-white/[0.04] p-4 rounded-3xl border border-white/[0.08] shrink-0 backdrop-blur-md">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" className="text-white/10" fill="transparent" />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#6366f1"
                    strokeWidth="6"
                    strokeDasharray={175}
                    strokeDashoffset={175 - (175 * lifeScore) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    fill="transparent"
                  />
                </svg>
                <span className="absolute text-base font-black text-white">{lifeScore}</span>
              </div>
              <div>
                <div className="text-xs text-indigo-400 font-bold uppercase tracking-wider">LifeFlow Score</div>
                <div className="text-sm font-semibold text-white">Peak Performer</div>
                <div className="text-[10px] text-slate-400">+4 points from yesterday</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. AI Habit Optimization Card */}
      <HabitOptimizationCard habits={habits} onUpdateHabitTime={onUpdateHabitTime} />

      {/* 3. Top Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Today Progress */}
        <div
          onClick={() => onNavigateTab('habits')}
          className="p-5 glass card-hover transition-all cursor-pointer group hover:-translate-y-1"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Habit Completion</span>
            <div className="p-2 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">{habitPercentage}%</span>
            <span className="text-xs text-indigo-400">({habitsCompletedToday}/{habitsToday})</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500" style={{ width: `${habitPercentage}%` }} />
          </div>
        </div>

        {/* Next Alert */}
        <div
          onClick={onTriggerFullReminderAlert}
          className="p-5 glass card-hover border-amber-500/30 transition-all cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-amber-400 font-medium">Next Alert</span>
            <div className="p-2 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-lg font-bold text-white truncate">🏃 06:30 AM</div>
            <div className="text-xs text-amber-200/80 truncate">Morning Jogging</div>
          </div>
          <div className="mt-2 text-[10px] text-amber-400 font-medium flex items-center gap-1">
            <span>Tap to test full alarm screen</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Habit Streak */}
        <div
          onClick={() => onNavigateTab('analytics')}
          className="p-5 glass card-hover transition-all cursor-pointer group hover:-translate-y-1"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Streak 🔥</span>
            <div className="p-2 rounded-2xl bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <Flame className="w-4 h-4 fill-orange-400" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">18</span>
            <span className="text-xs text-slate-400">Days unbroken</span>
          </div>
          <div className="mt-2 flex gap-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className={`flex-1 h-2 rounded-full ${i < 6 ? 'bg-orange-500' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        {/* Bike Service & Expenses */}
        <div
          onClick={() => onNavigateTab('bike')}
          className="p-5 glass card-hover transition-all cursor-pointer group hover:-translate-y-1"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Hunter 350</span>
            <div className="p-2 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Bike className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-lg font-bold text-white">8,420 KM</div>
            <div className="text-xs text-blue-300">Insurance due Aug 15</div>
          </div>
          <div className="mt-2 text-[10px] text-slate-400">Chain lube & oil status ok</div>
        </div>
      </div>

      {/* 4. Main Dashboard Grid: Habits & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Today's Daily Habits & Quick Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Habits Section */}
          <div className="p-6 glass">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-bold text-white">Today's Daily Habits</h2>
              </div>
              <button
                onClick={() => onNavigateTab('habits')}
                className="text-xs text-indigo-400 font-semibold hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {habits.slice(0, 6).map((habit) => {
                const isCompleted = habit.completedDates.includes(todayStr);
                return (
                  <div
                    key={habit.id}
                    onClick={() => {
                      AudioService.playCompletionSound();
                      onToggleHabit(habit.id);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isCompleted
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                        : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.08] text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-transform ${
                          isCompleted ? 'scale-110' : ''
                        }`}
                        style={{ backgroundColor: `${habit.color}30`, color: habit.color }}
                      >
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className={`text-sm font-semibold ${isCompleted ? 'line-through opacity-70' : ''}`}>
                          {habit.title}
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-2">
                          <span>{habit.time}</span>
                          <span>•</span>
                          <span className="text-amber-400 font-bold">🔥 {habit.streak}d streak</span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-indigo-500 border-indigo-500 text-white'
                          : 'border-white/30 hover:border-indigo-400'
                      }`}
                    >
                      {isCompleted && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's Timeline View */}
          <div className="p-6 glass">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-bold text-white">Today's Smart Timeline</h2>
              </div>
              <button
                onClick={onOpenQuickAdd}
                className="px-3 py-1.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Event</span>
              </button>
            </div>

            <div className="relative pl-6 space-y-4 border-l-2 border-white/10 ml-2">
              {[
                { time: '06:00 AM', title: 'Wake up (Optimal Circadian Window)', type: 'habit', color: 'indigo' },
                { time: '06:30 AM', title: 'Morning Jogging & Stretch', type: 'habit', color: 'indigo' },
                { time: '08:30 AM', title: 'Multivitamin & Hydration', type: 'health', color: 'blue' },
                { time: '10:00 AM', title: 'Review Quarter 3 Product Roadmap', type: 'task', color: 'purple' },
                { time: '02:00 PM', title: 'Pay Motorcycle Insurance Premium', type: 'important', color: 'rose' },
                { time: '09:30 PM', title: 'Meditation & Deep Sleep Prep', type: 'habit', color: 'indigo' },
              ].map((item, index) => (
                <div key={index} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-indigo-400 ring-4 ring-[#05070A]" />

                  <div className="p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] flex items-center justify-between transition-colors">
                    <div>
                      <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase">{item.time}</span>
                      <div className="text-sm font-medium text-white">{item.title}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 uppercase font-semibold">
                      {item.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1 col): Important Alerts, Water Tracker, Bike Reminder, Expense Quick View */}
        <div className="space-y-6">
          {/* Important Deadline Cards */}
          <div className="p-6 rounded-3xl bg-rose-500/10 border border-rose-500/30 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-rose-400">
                <AlertCircle className="w-5 h-5 animate-pulse" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Important Alerts</h3>
              </div>
              <button
                onClick={() => onNavigateTab('important')}
                className="text-xs text-rose-400 hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-2.5">
              {importantReminders.slice(0, 3).map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-black/40 border border-rose-500/20 text-xs flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="text-[10px] text-slate-400">Due: {item.dueDate}</div>
                  </div>
                  {item.amount && (
                    <span className="font-bold text-amber-400">₹{item.amount}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Water Tracker Widget */}
          <div className="p-6 rounded-3xl bg-blue-500/10 border border-blue-500/30 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-blue-400">
                <Droplets className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Water Intake</h3>
              </div>
              <span className="text-xs font-bold text-white">
                {healthLog.waterIntakeMl} / {healthLog.waterGoalMl} ml
              </span>
            </div>

            <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden p-0.5 border border-blue-500/30">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (healthLog.waterIntakeMl / healthLog.waterGoalMl) * 100)}%` }}
              />
            </div>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  healthLog.waterIntakeMl += 250;
                  AudioService.playCompletionSound();
                }}
                className="flex-1 py-2 rounded-2xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-semibold border border-blue-500/40 transition-colors"
              >
                +250 ml
              </button>
              <button
                onClick={() => {
                  healthLog.waterIntakeMl += 500;
                  AudioService.playCompletionSound();
                }}
                className="flex-1 py-2 rounded-2xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-semibold border border-blue-500/40 transition-colors"
              >
                +500 ml
              </button>
            </div>
          </div>

          {/* Expenses Quick Summary Widget */}
          <div className="p-6 glass">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-indigo-400">
                <Wallet className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">July Expenses</h3>
              </div>
              <button onClick={() => onNavigateTab('expenses')} className="text-xs text-indigo-400 hover:underline font-medium">
                Report
              </button>
            </div>

            <div className="text-2xl font-black text-white">₹{totalMonthlyExpenses.toLocaleString()}</div>
            <p className="text-xs text-slate-400 mt-1">₹1,080 spent on Hunter 350 fuel today</p>

            <div className="mt-4 space-y-2">
              {[
                { cat: 'Fuel', amount: 1080, pct: 33 },
                { cat: 'Food & Dining', amount: 2300, pct: 45 },
                { cat: 'Bills', amount: 1180, pct: 22 },
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{c.cat}</span>
                  <span className="font-semibold text-white">₹{c.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

