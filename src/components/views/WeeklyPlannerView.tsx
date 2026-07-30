import React, { useState } from 'react';
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  Clock,
  Sparkles,
  Repeat,
  Trash2,
} from 'lucide-react';
import { Task } from '../../types';
import { AudioService } from '../../lib/audio';

interface WeeklyPlannerViewProps {
  tasks: Task[];
  onAddTask: (task: Task) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const WeeklyPlannerView: React.FC<WeeklyPlannerViewProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) => {
  const [selectedDay, setSelectedDay] = useState<string>('Friday');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Work');
  const [isRecurring, setIsRecurring] = useState(false);

  const dayTasks = tasks.filter((t) => t.suggestedDay === selectedDay || t.date?.includes(selectedDay));

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const task: Task = {
      id: `t_${Date.now()}`,
      title: newTaskTitle,
      category: newTaskCategory,
      date: todayStr,
      time: '10:00',
      priority: 'high',
      completed: false,
      isImportant: false,
      isFavorite: false,
      recurring: isRecurring ? 'weekly' : 'none',
      suggestedDay: selectedDay,
    };

    onAddTask(task);
    setNewTaskTitle('');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <CalendarDays className="w-7 h-7 text-blue-400" />
            <span>Weekly Planner & Time Blocking</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">
            Organize tasks and recurring routines day by day from Monday to Sunday.
          </p>
        </div>
      </div>

      {/* Day Selector Tabs */}
      <div className="grid grid-cols-7 gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto">
        {DAYS_OF_WEEK.map((day) => {
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`py-3 rounded-xl text-xs font-bold transition-all text-center ${
                isSelected
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div>{day.slice(0, 3)}</div>
              <div className="text-[10px] opacity-70 mt-0.5">{day === 'Friday' ? 'Today' : ''}</div>
            </button>
          );
        })}
      </div>

      {/* Quick Add Form for Selected Day */}
      <div className="p-5 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-400" />
          <span>Add Task for {selectedDay}</span>
        </h3>

        <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder={`Add a new task or recurring schedule for ${selectedDay}...`}
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500"
          />

          <select
            value={newTaskCategory}
            onChange={(e) => setNewTaskCategory(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs"
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Bike">Bike Maintenance</option>
            <option value="Fitness">Fitness</option>
            <option value="Finance">Finance</option>
          </select>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs shadow-lg shrink-0"
          >
            Add Task
          </button>
        </form>
      </div>

      {/* Day's Tasks */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white/80 uppercase tracking-wider">
          Scheduled Tasks for {selectedDay}
        </h3>

        {dayTasks.length === 0 ? (
          <div className="p-8 rounded-2xl border border-dashed border-white/10 text-center text-xs opacity-50">
            No specific tasks scheduled for {selectedDay} yet. Add one above!
          </div>
        ) : (
          dayTasks.map((task) => (
            <div
              key={task.id}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                task.completed
                  ? 'bg-emerald-500/10 border-emerald-500/30 opacity-70'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    AudioService.playCompletionSound();
                    onToggleTask(task.id);
                  }}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-emerald-500 border-emerald-500 text-black'
                      : 'border-white/30 hover:border-emerald-400'
                  }`}
                >
                  {task.completed && <CheckCircle2 className="w-4 h-4" />}
                </button>

                <div>
                  <div className={`text-sm font-semibold text-white ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] opacity-60">
                    <span className="px-2 py-0.5 rounded bg-white/10">{task.category}</span>
                    {task.recurring !== 'none' && (
                      <span className="flex items-center gap-1 text-blue-400">
                        <Repeat className="w-3 h-3" />
                        <span>Recurring</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onDeleteTask(task.id)}
                className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
