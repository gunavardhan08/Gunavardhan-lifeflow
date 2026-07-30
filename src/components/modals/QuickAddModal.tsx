import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  Wallet,
  Bike,
  Target,
  FileText,
  Mic,
  Bell,
  Sparkles,
} from 'lucide-react';
import { Task, Habit, Expense, Goal, Note, ImportantReminder } from '../../types';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (t: Task) => void;
  onAddHabit: (h: Habit) => void;
  onAddExpense: (e: Expense) => void;
  onAddGoal: (g: Goal) => void;
  onAddNote: (n: Note) => void;
  onAddImportant: (i: ImportantReminder) => void;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  onClose,
  onAddTask,
  onAddHabit,
  onAddExpense,
  onAddGoal,
  onAddNote,
  onAddImportant,
}) => {
  const [activeType, setActiveType] = useState<
    'task' | 'habit' | 'expense' | 'bike' | 'goal' | 'note' | 'reminder'
  >('task');

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState<number | ''>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const todayStr = new Date().toISOString().split('T')[0];

    if (activeType === 'task') {
      onAddTask({
        id: `t_${Date.now()}`,
        title,
        category: 'Personal',
        date: todayStr,
        time: '10:00',
        priority: 'high',
        completed: false,
        isImportant: false,
        isFavorite: false,
      });
    } else if (activeType === 'habit') {
      onAddHabit({
        id: `h_${Date.now()}`,
        title,
        category: 'fitness',
        frequency: 'daily',
        time: '08:00',
        priority: 'high',
        icon: 'Activity',
        color: '#10B981',
        streak: 0,
        bestStreak: 0,
        completedDates: [],
        reminderEnabled: true,
      });
    } else if (activeType === 'expense') {
      onAddExpense({
        id: `exp_${Date.now()}`,
        title,
        amount: Number(amount || 500),
        category: 'Food',
        date: todayStr,
        paymentMethod: 'UPI',
      });
    } else if (activeType === 'note') {
      onAddNote({
        id: `n_${Date.now()}`,
        title,
        content: title,
        tags: ['QuickNote'],
        pinned: false,
        isEmergency: false,
        updatedAt: todayStr,
      });
    }

    setTitle('');
    setAmount('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Quick Create</span>
          </h3>
          <button onClick={onClose} className="p-1 rounded-xl bg-white/10 hover:bg-white/20 text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: 'task', label: 'Task', icon: CheckCircle2 },
            { id: 'habit', label: 'Habit', icon: Calendar },
            { id: 'expense', label: 'Expense', icon: Wallet },
            { id: 'note', label: 'Note', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = activeType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveType(item.id as any)}
                className={`p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 pt-2">
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1">Title / Details</label>
            <input
              type="text"
              placeholder={`Enter quick ${activeType} title...`}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
              autoFocus
              required
            />
          </div>

          {activeType === 'expense' && (
            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1">Amount (₹)</label>
              <input
                type="number"
                placeholder="e.g. 500"
                value={amount}
                onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : '')}
                className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                required
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs shadow-lg"
            >
              Create Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
