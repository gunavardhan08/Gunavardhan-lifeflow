import React, { useState } from 'react';
import { Target, Plus, CheckSquare, Calendar, Trash2 } from 'lucide-react';
import { Goal } from '../../types';

interface GoalsViewProps {
  goals: Goal[];
  onAddGoal: (goal: Goal) => void;
  onUpdateGoalProgress: (goalId: string, progress: number) => void;
  onDeleteGoal: (goalId: string) => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({
  goals,
  onAddGoal,
  onUpdateGoalProgress,
  onDeleteGoal,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'short-term' | 'long-term'>('short-term');
  const [category, setCategory] = useState('Productivity');
  const [targetDate, setTargetDate] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !targetDate) return;

    onAddGoal({
      id: `g_${Date.now()}`,
      title,
      type,
      category,
      targetDate,
      progress: 25,
      milestones: [
        { id: 'm1', title: 'Phase 1 Planning & Setup', done: true },
        { id: 'm2', title: 'Execution Phase', done: false },
        { id: 'm3', title: 'Final Review & Target Met', done: false },
      ],
    });

    setTitle('');
    setTargetDate('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Target className="w-7 h-7 text-emerald-400" />
            <span>Goals & Milestones</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Track short-term and long-term life objectives with visual progress meters.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Set New Goal</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative group"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {goal.type} • {goal.category}
                </span>
                <h3 className="font-bold text-lg text-white mt-2">{goal.title}</h3>
              </div>

              <button
                onClick={() => onDeleteGoal(goal.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-rose-500/20 text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="opacity-60">Progress</span>
                <span className="font-bold text-emerald-400">{goal.progress}%</span>
              </div>
              <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>

            {/* Milestones */}
            <div className="mt-4 space-y-2 pt-3 border-t border-white/10 text-xs">
              <div className="font-semibold opacity-70 mb-1">Key Milestones:</div>
              {goal.milestones.map((m) => (
                <div key={m.id} className="flex items-center gap-2 opacity-80">
                  <CheckSquare
                    className={`w-3.5 h-3.5 ${m.done ? 'text-emerald-400' : 'text-white/30'}`}
                  />
                  <span className={m.done ? 'line-through opacity-70' : ''}>{m.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 text-[10px] opacity-60 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-amber-400" />
              <span>Target Date: {goal.targetDate}</span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white">Set New Goal</h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Goal Title</label>
                <input
                  type="text"
                  placeholder="e.g. Master React, Monsoon Solo Ride..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/70 mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                  >
                    <option value="short-term">Short-Term</option>
                    <option value="long-term">Long-Term</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1">Target Date</label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
