import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Habit, Task, ImportantReminder } from '../../types';

interface CalendarViewProps {
  habits: Habit[];
  tasks: Task[];
  importantReminders: ImportantReminder[];
  onOpenQuickAdd: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  habits,
  tasks,
  importantReminders,
  onOpenQuickAdd,
}) => {
  const [currentMonth, setCurrentMonth] = useState('July 2026');
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <CalendarIcon className="w-7 h-7 text-blue-400" />
            <span>Interactive Life Calendar</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Integrated view combining habits, tasks, bike service dates, and critical deadlines.
          </p>
        </div>

        <button
          onClick={onOpenQuickAdd}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-500 hover:bg-blue-600 text-white shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Add Event</span>
        </button>
      </div>

      {/* Month Header */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
        <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-base font-extrabold text-white tracking-wide">{currentMonth}</span>
        <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-white/60 mb-3">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {daysInMonth.map((day) => {
            const isToday = day === 31;
            return (
              <div
                key={day}
                className={`min-h-[70px] p-2 rounded-2xl border flex flex-col justify-between transition-all ${
                  isToday
                    ? 'bg-blue-500/20 border-blue-400 text-white ring-2 ring-blue-500/50'
                    : 'bg-black/30 border-white/10 hover:bg-white/5 text-white/80'
                }`}
              >
                <span className={`text-xs font-bold ${isToday ? 'text-blue-400' : ''}`}>{day}</span>

                {/* Simulated color dots */}
                <div className="flex gap-1 flex-wrap mt-1">
                  {day % 2 === 0 && <span className="w-2 h-2 rounded-full bg-emerald-400" title="Habit" />}
                  {day % 3 === 0 && <span className="w-2 h-2 rounded-full bg-blue-400" title="Task" />}
                  {day % 5 === 0 && <span className="w-2 h-2 rounded-full bg-rose-500" title="Deadline" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
