import React, { useState } from 'react';
import {
  CheckCircle2,
  Plus,
  Flame,
  Zap,
  Calendar,
  Clock,
  Sparkles,
  Award,
  Filter,
  Trash2,
  X,
} from 'lucide-react';
import { Habit, HabitFrequency } from '../../types';
import { AudioService } from '../../lib/audio';
import { HabitOptimizationCard } from '../HabitOptimizationCard';

interface HabitsViewProps {
  habits: Habit[];
  onToggleHabit: (habitId: string) => void;
  onAddHabit: (habit: Habit) => void;
  onDeleteHabit: (habitId: string) => void;
  onUpdateHabitTime?: (habitId: string, newTime: string) => void;
  accentColor: string;
}

export const HabitsView: React.FC<HabitsViewProps> = ({
  habits,
  onToggleHabit,
  onAddHabit,
  onDeleteHabit,
  onUpdateHabitTime,
  accentColor,
}) => {
  const [filterFrequency, setFilterFrequency] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [aiSuggestion, setAiSuggestion] = useState<{ time?: string; tips?: string[] } | null>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  const todayStr = new Date().toISOString().split('T')[0];

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Habit['category']>('fitness');
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');
  const [time, setTime] = useState('07:00');
  const [priority, setPriority] = useState<Habit['priority']>('high');
  const [color, setColor] = useState('#10B981');

  const filteredHabits = habits.filter((h) => {
    if (filterFrequency === 'all') return true;
    return h.frequency === filterFrequency;
  });

  const handleAskAiBestTime = async () => {
    if (!title) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/suggest-schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ habitName: title, existingSchedule: habits.map((h) => ({ title: h.title, time: h.time })) }),
      });
      const data = await res.json();
      setAiSuggestion(data);
      if (data.recommendedTime) setTime(data.recommendedTime);
    } catch {
      // fallback
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSaveHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newHabit: Habit = {
      id: `h_${Date.now()}`,
      title,
      category,
      frequency,
      time,
      priority,
      icon: 'Activity',
      color,
      streak: 0,
      bestStreak: 0,
      completedDates: [],
      reminderEnabled: true,
    };

    onAddHabit(newHabit);
    setTitle('');
    setIsAddModalOpen(false);
    setAiSuggestion(null);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
            <span>Daily Habits & Routines</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Build consistency with circadian schedule optimization & streak tracking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
            style={{ backgroundColor: accentColor }}
          >
            <Plus className="w-4 h-4" />
            <span>Create New Habit</span>
          </button>
        </div>
      </div>

      {/* AI Habit Schedule Optimization Card */}
      {onUpdateHabitTime && (
        <HabitOptimizationCard habits={habits} onUpdateHabitTime={onUpdateHabitTime} />
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/[0.08]">
        {[
          { id: 'all', label: 'All Habits' },
          { id: 'daily', label: 'Daily' },
          { id: 'weekdays', label: 'Weekdays' },
          { id: 'weekends', label: 'Weekends' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterFrequency(tab.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
              filterFrequency === tab.id
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-bold shadow-sm'
                : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.08]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHabits.map((habit) => {
          const isCompleted = habit.completedDates.includes(todayStr);
          return (
            <div
              key={habit.id}
              className={`p-5 glass card-hover transition-all relative group ${
                isCompleted
                  ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                  : 'text-white'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg shadow-inner"
                    style={{ backgroundColor: `${habit.color}25`, color: habit.color }}
                  >
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-base ${isCompleted ? 'line-through opacity-70' : ''}`}>
                      {habit.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{habit.time}</span>
                      <span>•</span>
                      <span className="uppercase font-mono text-[10px]">{habit.frequency}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteHabit(habit.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 transition-all"
                  title="Delete habit"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Streak info */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/[0.08] text-xs">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <Flame className="w-4 h-4 fill-amber-400" />
                  <span>{habit.streak} Days Streak</span>
                </div>

                <button
                  onClick={() => {
                    AudioService.playCompletionSound();
                    onToggleHabit(habit.id);
                  }}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isCompleted
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 scale-105'
                      : 'bg-white/10 hover:bg-indigo-500/20 hover:text-indigo-300 text-white border border-white/10'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Done!' : 'Mark Complete'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Add Habit */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Create Custom Habit</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-xl bg-white/10 hover:bg-white/20">
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <form onSubmit={handleSaveHabit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1">Habit Name</label>
                <input
                  type="text"
                  placeholder="e.g. Read 20 Pages, Drink Green Tea..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              {/* Ask AI best time button */}
              {title && (
                <button
                  type="button"
                  onClick={handleAskAiBestTime}
                  disabled={loadingAi}
                  className="w-full py-2 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center justify-center gap-2 hover:bg-purple-500/30 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>{loadingAi ? 'Analyzing Schedule...' : 'Ask AI Best Time'}</span>
                </button>
              )}

              {aiSuggestion && (
                <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200">
                  <div className="font-bold text-purple-300 mb-1">✨ AI Recommendation:</div>
                  <p>Recommended Time: {aiSuggestion.time || '07:00 AM'}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white/70 mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as HabitFrequency)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekends">Weekends</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/70 mb-1">Time</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs shadow-lg"
                >
                  Save Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
