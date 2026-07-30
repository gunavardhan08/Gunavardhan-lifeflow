import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, RefreshCw } from 'lucide-react';
import { Habit, Task } from '../../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  tasks: Task[];
  streakDays: number;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  habits,
  tasks,
  streakDays,
}) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchAiReport = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/productivity-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          habits: habits.map((h) => ({ title: h.title, streak: h.streak })),
          tasks: tasks.map((t) => ({ title: t.title, completed: t.completed })),
          lifeScore: 88,
          streak: streakDays,
        }),
      });
      const data = await res.json();
      setReport(data.report || 'Keep momentum going strong!');
    } catch {
      setReport('Focus on completing your top 3 habits today to keep your 18-day streak intact!');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl p-6 rounded-3xl bg-zinc-950 border border-purple-500/40 text-white space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Aura AI Executive Coach</h3>
              <span className="text-[10px] text-purple-300">Powered by Gemini 3.6 Flash</span>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-xl bg-white/10 hover:bg-white/20">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 min-h-[160px] flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-purple-300 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Weekly Productivity Report & Insights</span>
            </div>
            <p className="text-xs text-purple-100/90 whitespace-pre-line leading-relaxed">
              {report || "Click 'Generate AI Report' below for personalized habit optimization advice!"}
            </p>
          </div>

          <div className="pt-3">
            <button
              onClick={fetchAiReport}
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Analyzing Habits & Routines...' : 'Generate AI Weekly Report'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
