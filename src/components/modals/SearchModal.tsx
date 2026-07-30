import React, { useState } from 'react';
import { Search, X, CheckCircle2, Wallet, Bike, FileText } from 'lucide-react';
import { Habit, Task, Expense, Note } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  tasks: Task[];
  expenses: Expense[];
  notes: Note[];
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  habits,
  tasks,
  expenses,
  notes,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredHabits = query
    ? habits.filter((h) => h.title.toLowerCase().includes(query.toLowerCase()))
    : [];
  const filteredTasks = query
    ? tasks.filter((t) => t.title.toLowerCase().includes(query.toLowerCase()))
    : [];
  const filteredExpenses = query
    ? expenses.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))
    : [];
  const filteredNotes = query
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(query.toLowerCase()) ||
          n.content.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-xl p-4 rounded-3xl bg-zinc-900 border border-white/10 space-y-4 shadow-2xl">
        <div className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white/5 border border-white/10">
          <Search className="w-5 h-5 text-emerald-400" />
          <input
            type="text"
            placeholder="Search everything across Aura..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white text-sm focus:outline-none"
            autoFocus
          />
          <button onClick={onClose} className="p-1 rounded-lg bg-white/10 text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto space-y-3 px-1 text-xs text-white">
          {!query && <p className="text-center opacity-50 py-4">Type to start searching habits, tasks, bike records, notes...</p>}

          {filteredHabits.length > 0 && (
            <div>
              <span className="font-bold text-emerald-400 uppercase text-[10px] block mb-1">Habits</span>
              {filteredHabits.map((h) => (
                <div key={h.id} className="p-2.5 rounded-xl bg-white/5 mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{h.title}</span>
                </div>
              ))}
            </div>
          )}

          {filteredTasks.length > 0 && (
            <div>
              <span className="font-bold text-blue-400 uppercase text-[10px] block mb-1">Tasks</span>
              {filteredTasks.map((t) => (
                <div key={t.id} className="p-2.5 rounded-xl bg-white/5 mb-1">
                  <span>{t.title}</span>
                </div>
              ))}
            </div>
          )}

          {filteredExpenses.length > 0 && (
            <div>
              <span className="font-bold text-amber-400 uppercase text-[10px] block mb-1">Expenses</span>
              {filteredExpenses.map((e) => (
                <div key={e.id} className="p-2.5 rounded-xl bg-white/5 mb-1 flex justify-between">
                  <span>{e.title}</span>
                  <span className="font-bold">₹{e.amount}</span>
                </div>
              ))}
            </div>
          )}

          {filteredNotes.length > 0 && (
            <div>
              <span className="font-bold text-purple-400 uppercase text-[10px] block mb-1">Notes</span>
              {filteredNotes.map((n) => (
                <div key={n.id} className="p-2.5 rounded-xl bg-white/5 mb-1">
                  <span className="font-bold block">{n.title}</span>
                  <span className="opacity-60 truncate block">{n.content}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
