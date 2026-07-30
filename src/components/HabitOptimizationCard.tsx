import React, { useState, useEffect } from 'react';
import { Sparkles, Clock, CheckCircle2, Zap, ArrowRight, RefreshCw, BrainCircuit, ShieldCheck } from 'lucide-react';
import { Habit } from '../types';
import { AudioService } from '../lib/audio';

interface HabitSuggestion {
  habitTitle: string;
  currentSchedule: string;
  suggestedTime: string;
  category: string;
  confidence: string;
  reason: string;
  scienceTip: string;
}

interface OptimizationData {
  efficiencyScore: number;
  summary: string;
  suggestions: HabitSuggestion[];
  overallImpact: string;
}

interface HabitOptimizationCardProps {
  habits: Habit[];
  onUpdateHabitTime: (habitId: string, newTime: string) => void;
  onApplyAllTimes?: (updates: { title: string; time: string }[]) => void;
}

export const HabitOptimizationCard: React.FC<HabitOptimizationCardProps> = ({
  habits,
  onUpdateHabitTime,
  onApplyAllTimes,
}) => {
  const [data, setData] = useState<OptimizationData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [appliedTitles, setAppliedTitles] = useState<string[]>([]);
  const [appliedAll, setAppliedAll] = useState<boolean>(false);

  const fetchOptimization = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/optimize-habit-times', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          habits: habits.map(h => ({ title: h.title, time: h.time, streak: h.streak, completed: h.completedToday })),
        }),
      });
      if (response.ok) {
        const json = await response.json();
        setData(json);
      }
    } catch (err) {
      console.error('Failed to load habit optimization', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOptimization();
  }, []);

  const handleApplyTime = (suggestion: HabitSuggestion) => {
    // Find matching habit
    const matchingHabit = habits.find(h => h.title.toLowerCase().includes(suggestion.habitTitle.toLowerCase()) || suggestion.habitTitle.toLowerCase().includes(h.title.toLowerCase()));
    if (matchingHabit) {
      onUpdateHabitTime(matchingHabit.id, suggestion.suggestedTime);
      AudioService.playCompletionSound();
      setAppliedTitles(prev => [...prev, suggestion.habitTitle]);
    }
  };

  const handleApplyAll = () => {
    if (!data) return;
    const updates: { title: string; time: string }[] = [];
    data.suggestions.forEach(s => {
      const matchingHabit = habits.find(h => h.title.toLowerCase().includes(s.habitTitle.toLowerCase()) || s.habitTitle.toLowerCase().includes(h.title.toLowerCase()));
      if (matchingHabit) {
        onUpdateHabitTime(matchingHabit.id, s.suggestedTime);
        updates.push({ title: matchingHabit.title, time: s.suggestedTime });
      }
    });
    AudioService.playCompletionSound();
    setAppliedAll(true);
    setAppliedTitles(data.suggestions.map(s => s.habitTitle));
  };

  return (
    <div className="p-6 rounded-3xl glass backdrop-blur-xl border border-indigo-500/20 shadow-2xl relative overflow-hidden space-y-5">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <BrainCircuit className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">AI Habit Time Optimizer</h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Circadian AI
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Science-backed optimal schedules for Wake up, Jogging, Meditation & Routine
            </p>
          </div>
        </div>

        <button
          onClick={fetchOptimization}
          disabled={loading}
          className="self-start sm:self-auto p-2 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-all disabled:opacity-50"
          title="Re-analyze habit history"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
          <span>{loading ? 'Analyzing...' : 'Re-analyze'}</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-xs text-indigo-300 font-medium">Analyzing circadian rhythms & habit completion logs...</p>
        </div>
      ) : data ? (
        <div className="space-y-4">
          {/* Summary Banner */}
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  Circadian Efficiency Score: <span className="text-white text-sm font-black">{data.efficiencyScore}/100</span>
                </div>
                <p className="text-xs text-slate-200 mt-1">{data.summary}</p>
              </div>
            </div>

            <button
              onClick={handleApplyAll}
              disabled={appliedAll}
              className={`shrink-0 px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-md ${
                appliedAll
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'accent-gradient text-white hover:scale-105 shadow-indigo-500/25'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{appliedAll ? 'All Times Applied!' : 'Apply All Optimal Times'}</span>
            </button>
          </div>

          {/* Individual Habit Suggestions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.suggestions.map((item, idx) => {
              const isApplied = appliedTitles.includes(item.habitTitle) || appliedAll;
              const habitMatch = habits.find(h => h.title.toLowerCase().includes(item.habitTitle.toLowerCase()) || item.habitTitle.toLowerCase().includes(h.title.toLowerCase()));

              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-semibold">{item.confidence} Match</span>
                    </div>

                    <h3 className="font-extrabold text-white text-sm flex items-center gap-1.5">
                      <span>{item.habitTitle}</span>
                      {habitMatch && (
                        <span className="text-[10px] text-slate-400 font-normal">({habitMatch.time})</span>
                      )}
                    </h3>

                    {/* Schedule Shift Badge */}
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-black/40 border border-white/5 text-xs">
                      <span className="line-through text-slate-500 font-mono text-[11px]">{item.currentSchedule}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span className="font-mono font-bold text-amber-300 text-xs">{item.suggestedTime}</span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed">{item.reason}</p>

                    <div className="text-[10px] text-slate-400 bg-white/[0.02] p-2 rounded-lg border border-white/5 italic">
                      💡 <strong>Science Tip:</strong> {item.scienceTip}
                    </div>
                  </div>

                  <button
                    onClick={() => handleApplyTime(item)}
                    disabled={isApplied}
                    className={`w-full py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      isApplied
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Applied ({item.suggestedTime})</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" />
                        <span>Set to {item.suggestedTime}</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-slate-400 text-center pt-1">
            ✨ {data.overallImpact}
          </div>
        </div>
      ) : null}
    </div>
  );
};
