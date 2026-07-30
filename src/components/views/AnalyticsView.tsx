import React from 'react';
import {
  BarChart2,
  Award,
  Flame,
  TrendingUp,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { AchievementBadge } from '../../types';

interface AnalyticsViewProps {
  badges: AchievementBadge[];
  streakDays: number;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  badges,
  streakDays,
}) => {
  // Heatmap generation (28 days simulation)
  const heatmapData = Array.from({ length: 28 }, (_, i) => {
    const level = (i % 5) + 1; // 1 to 5 level of completion
    return { day: i + 1, level };
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <BarChart2 className="w-7 h-7 text-emerald-400" />
            <span>Analytics, Life Score & Achievements</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Visual productivity metrics, 28-day habit heatmap, and unlocked milestone badges.
          </p>
        </div>
      </div>

      {/* Top Scores Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 text-center">
          <span className="text-xs opacity-60 font-semibold uppercase block">Life Score</span>
          <div className="text-3xl font-black text-emerald-400 mt-2">88 / 100</div>
          <span className="text-[10px] text-emerald-300 block mt-1">Peak Level 4</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 text-center">
          <span className="text-xs opacity-60 font-semibold uppercase block">Weekly Streak</span>
          <div className="text-3xl font-black text-amber-400 mt-2 flex items-center justify-center gap-1">
            <Flame className="w-6 h-6 fill-amber-400" />
            <span>{streakDays}d</span>
          </div>
          <span className="text-[10px] text-amber-300 block mt-1">Best: 30 days</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 text-center">
          <span className="text-xs opacity-60 font-semibold uppercase block">Weekly Completion</span>
          <div className="text-3xl font-black text-blue-400 mt-2">92%</div>
          <span className="text-[10px] text-blue-300 block mt-1">+6% vs last week</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 text-center">
          <span className="text-xs opacity-60 font-semibold uppercase block">Focus Time Logged</span>
          <div className="text-3xl font-black text-purple-400 mt-2">14.5 hrs</div>
          <span className="text-[10px] text-purple-300 block mt-1">This week</span>
        </div>
      </div>

      {/* 28-Day Heatmap Grid */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-400" />
          <span>28-Day Habit Activity Heatmap</span>
        </h3>

        <div className="grid grid-cols-7 gap-2">
          {heatmapData.map((item) => {
            const colors = [
              'bg-white/10',
              'bg-emerald-900/40 border-emerald-800',
              'bg-emerald-700/60 border-emerald-600',
              'bg-emerald-500 border-emerald-400',
              'bg-emerald-400 border-emerald-300 shadow-lg shadow-emerald-500/30',
            ];
            return (
              <div
                key={item.day}
                className={`h-10 rounded-xl border flex flex-col items-center justify-center text-[10px] font-mono font-bold text-white transition-transform hover:scale-110 ${colors[item.level - 1]}`}
              >
                <span>Day {item.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Badges Section */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Achievement Badges & Trophies</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border flex items-center gap-3 transition-all ${
                b.unlocked
                  ? 'bg-amber-500/10 border-amber-500/40 text-white'
                  : 'bg-white/5 border-white/10 opacity-50 grayscale'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold ${
                  b.unlocked ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/40'
                }`}
              >
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">{b.title}</div>
                <div className="text-[10px] opacity-70 mt-0.5">{b.description}</div>
                {b.unlocked && b.unlockedAt && (
                  <div className="text-[9px] text-amber-400 font-semibold mt-1">
                    Unlocked: {b.unlockedAt}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
