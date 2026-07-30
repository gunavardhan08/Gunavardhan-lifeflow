import React, { useState } from 'react';
import { AlertTriangle, Plus, CheckCircle2, ShieldAlert, Trash2 } from 'lucide-react';
import { ImportantReminder } from '../../types';

interface ImportantViewProps {
  reminders: ImportantReminder[];
  onAddImportant: (item: ImportantReminder) => void;
  onToggleImportant: (id: string) => void;
  onDeleteImportant: (id: string) => void;
}

export const ImportantView: React.FC<ImportantViewProps> = ({
  reminders,
  onAddImportant,
  onToggleImportant,
  onDeleteImportant,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ImportantReminder['category']>('insurance');
  const [dueDate, setDueDate] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [notes, setNotes] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    onAddImportant({
      id: `ir_${Date.now()}`,
      title,
      category,
      dueDate,
      amount: amount !== '' ? Number(amount) : undefined,
      priority: 'critical',
      completed: false,
      notes,
    });

    setTitle('');
    setDueDate('');
    setAmount('');
    setNotes('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <AlertTriangle className="w-7 h-7 text-rose-500 animate-pulse" />
            <span>Important & Critical Deadlines</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Never miss high priority items: Insurance, Doctor, Taxes, Passport, License.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Critical Reminder</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reminders.map((item) => (
          <div
            key={item.id}
            className={`p-5 rounded-3xl border backdrop-blur-xl transition-all relative group ${
              item.completed
                ? 'bg-emerald-500/10 border-emerald-500/30 opacity-70'
                : 'bg-rose-500/10 border-rose-500/30 text-white'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  {item.category}
                </span>
                <h3 className={`font-bold text-base mt-2 ${item.completed ? 'line-through' : ''}`}>
                  {item.title}
                </h3>
              </div>

              <button
                onClick={() => onDeleteImportant(item.id)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-rose-500/20 text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3 text-xs space-y-1">
              <div className="flex items-center justify-between text-white/80">
                <span>Due Date:</span>
                <span className="font-bold text-amber-400">{item.dueDate}</span>
              </div>
              {item.amount && (
                <div className="flex items-center justify-between text-white/80">
                  <span>Amount:</span>
                  <span className="font-bold text-emerald-400">₹{item.amount.toLocaleString()}</span>
                </div>
              )}
            </div>

            {item.notes && <p className="mt-3 text-xs opacity-60 bg-black/30 p-2.5 rounded-xl">{item.notes}</p>}

            <button
              onClick={() => onToggleImportant(item.id)}
              className={`w-full mt-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                item.completed
                  ? 'bg-emerald-500 text-black'
                  : 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{item.completed ? 'Completed' : 'Mark as Resolved'}</span>
            </button>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <span>Add Important Reminder</span>
            </h3>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Pay Bike Insurance, Income Tax..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/70 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                  >
                    <option value="insurance">Insurance</option>
                    <option value="bill">Pay Bill</option>
                    <option value="doctor">Doctor</option>
                    <option value="passport">Passport</option>
                    <option value="license">License Renewal</option>
                    <option value="tax">Tax Deadline</option>
                    <option value="interview">Interview</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Amount (Optional ₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Notes / Policy Number</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  rows={2}
                />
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
                  className="px-4 py-2 rounded-xl bg-rose-500 text-white font-bold text-xs"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
