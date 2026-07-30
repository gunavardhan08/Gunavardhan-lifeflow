import React, { useState } from 'react';
import {
  Wallet,
  Plus,
  PieChart as PieChartIcon,
  TrendingUp,
  Download,
  Trash2,
  DollarSign,
  Filter,
} from 'lucide-react';
import { Expense } from '../../types';

interface ExpenseTrackerViewProps {
  expenses: Expense[];
  onAddExpense: (exp: Expense) => void;
  onDeleteExpense: (id: string) => void;
}

export const ExpenseTrackerView: React.FC<ExpenseTrackerViewProps> = ({
  expenses,
  onAddExpense,
  onDeleteExpense,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [category, setCategory] = useState<Expense['category']>('Food');
  const [paymentMethod, setPaymentMethod] = useState<Expense['paymentMethod']>('UPI');
  const [notes, setNotes] = useState('');

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  // Group by category
  const categories: Expense['category'][] = ['Food', 'Fuel', 'Shopping', 'Travel', 'Bills', 'Medical', 'Other'];
  const categoryTotals = categories.map((cat) => {
    const total = expenses
      .filter((e) => e.category === cat)
      .reduce((acc, curr) => acc + curr.amount, 0);
    return { category: cat, total };
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    onAddExpense({
      id: `exp_${Date.now()}`,
      title,
      amount: Number(amount),
      category,
      date: new Date().toISOString().split('T')[0],
      paymentMethod,
      notes,
    });

    setTitle('');
    setAmount('');
    setNotes('');
    setIsModalOpen(false);
  };

  const exportCSV = () => {
    const headers = 'ID,Title,Amount,Category,Date,PaymentMethod\n';
    const rows = expenses
      .map((e) => `${e.id},"${e.title}",${e.amount},${e.category},${e.date},${e.paymentMethod}`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Aura_Expenses_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Wallet className="w-7 h-7 text-emerald-400" />
            <span>Expense Tracker & Reports</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Track daily spending across Food, Fuel, Shopping, Travel, Bills, and Medical.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/10"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30">
          <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">July Total Spend</span>
          <div className="text-3xl font-black text-white mt-2">₹{totalExpense.toLocaleString()}</div>
          <span className="text-[10px] opacity-60 mt-1 block">5 logged transactions</span>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <span className="text-xs opacity-60 font-medium block">Highest Category</span>
          <div className="text-xl font-bold text-amber-400 mt-2">Food & Dining</div>
          <span className="text-[10px] opacity-60 mt-1 block">₹2,300 total</span>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <span className="text-xs opacity-60 font-medium block">Motorcycle Fuel Spend</span>
          <div className="text-xl font-bold text-blue-400 mt-2">₹1,080</div>
          <span className="text-[10px] text-emerald-400 mt-1 block">35.8 KM/L average efficiency</span>
        </div>
      </div>

      {/* Category Breakdown Bar Visualization */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-sm font-bold text-white mb-4">Category Breakdown</h3>
        <div className="space-y-3">
          {categoryTotals.map((cat) => {
            const pct = totalExpense > 0 ? Math.round((cat.total / totalExpense) * 100) : 0;
            return (
              <div key={cat.category} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-white/80">{cat.category}</span>
                  <span className="text-emerald-400 font-bold">₹{cat.total.toLocaleString()} ({pct}%)</span>
                </div>
                <div className="w-full bg-black/40 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transactions List */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-sm font-bold text-white mb-4">Recent Transactions</h3>
        <div className="space-y-2.5">
          {expenses.map((exp) => (
            <div
              key={exp.id}
              className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between text-xs group"
            >
              <div>
                <div className="font-bold text-white">{exp.title}</div>
                <div className="text-[10px] opacity-60">
                  {exp.date} • <span className="text-emerald-400">{exp.category}</span> • {exp.paymentMethod}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-black text-sm text-white">₹{exp.amount.toLocaleString()}</span>
                <button
                  onClick={() => onDeleteExpense(exp.id)}
                  className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Add Expense */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Wallet className="w-5 h-5 text-emerald-400" />
              <span>Add Expense</span>
            </h3>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Grocery, Petrol, Dinner..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 850"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : '')}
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
                    <option value="Food">Food</option>
                    <option value="Fuel">Fuel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Travel">Travel</option>
                    <option value="Bills">Bills</option>
                    <option value="Medical">Medical</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/70 mb-1">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
                  >
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Cash</option>
                    <option value="NetBanking">NetBanking</option>
                  </select>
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
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
