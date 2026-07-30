import React, { useState, useEffect } from 'react';
import {
  UserProfile,
  Habit,
  Task,
  FavoriteItem,
  ImportantReminder,
  BikeRecord,
  Expense,
  HealthLog,
  Note,
  Goal,
  ReminderAlert,
  AchievementBadge,
} from './types';
import { StorageService } from './lib/storage';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { HabitsView } from './components/views/HabitsView';
import { WeeklyPlannerView } from './components/views/WeeklyPlannerView';
import { FavoritesView } from './components/views/FavoritesView';
import { ImportantView } from './components/views/ImportantView';
import { BikeTrackerView } from './components/views/BikeTrackerView';
import { ExpenseTrackerView } from './components/views/ExpenseTrackerView';
import { HealthView } from './components/views/HealthView';
import { NotesView } from './components/views/NotesView';
import { GoalsView } from './components/views/GoalsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { CalendarView } from './components/views/CalendarView';
import { ReminderAlertModal } from './components/modals/ReminderAlertModal';
import { FocusModeModal } from './components/modals/FocusModeModal';
import { QuickAddModal } from './components/modals/QuickAddModal';
import { AiAssistantModal } from './components/modals/AiAssistantModal';
import { VoiceAssistantModal } from './components/modals/VoiceAssistantModal';
import { SearchModal } from './components/modals/SearchModal';
import { SettingsModal } from './components/modals/SettingsModal';

export default function App() {
  // Load initial seed data if empty
  useEffect(() => {
    StorageService.loadInitialData();
  }, []);

  // State
  const [profile, setProfile] = useState<UserProfile>(() =>
    StorageService.get('profile', {
      name: 'Gunavardhan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      email: 'gunavardhan888@gmail.com',
      theme: 'dark',
      accentColor: '#10B981',
      encryptionEnabled: true,
      bikeName: 'Royal Enfield Hunter 350',
      bikeOdometerKm: 8420,
    })
  );

  const [habits, setHabits] = useState<Habit[]>(() => StorageService.get('habits', []));
  const [tasks, setTasks] = useState<Task[]>(() => StorageService.get('tasks', []));
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => StorageService.get('favorites', []));
  const [importantReminders, setImportantReminders] = useState<ImportantReminder[]>(() =>
    StorageService.get('important', [])
  );
  const [bikeRecord, setBikeRecord] = useState<BikeRecord>(() =>
    StorageService.get('bike', {
      bikeName: 'Royal Enfield Hunter 350',
      odometerKm: 8420,
      fuelHistory: [],
      engineOilHistory: [],
      serviceHistory: [],
      insuranceExpiryDate: '2026-08-15',
      pollutionCertExpiryDate: '2026-11-20',
      tyreReplacementKm: 20000,
      batteryStatus: 'Good',
      chainLubeLastDate: '2026-07-25',
      accessories: [],
      serviceReminders: [],
    })
  );
  const [expenses, setExpenses] = useState<Expense[]>(() => StorageService.get('expenses', []));
  const [healthLog, setHealthLog] = useState<HealthLog>(() =>
    StorageService.get('health', {
      date: new Date().toISOString().split('T')[0],
      weightKg: 72.5,
      heightCm: 178,
      waterIntakeMl: 2250,
      waterGoalMl: 3000,
      sleepHours: 7.5,
      bloodPressureSys: 118,
      bloodPressureDia: 78,
      steps: 8450,
      stepsGoal: 10000,
      workoutMinutes: 45,
      caloriesBurned: 480,
      medicines: [],
      doctorReminders: [],
    })
  );
  const [notes, setNotes] = useState<Note[]>(() => StorageService.get('notes', []));
  const [goals, setGoals] = useState<Goal[]>(() => StorageService.get('goals', []));
  const [reminders, setReminders] = useState<ReminderAlert[]>(() => StorageService.get('reminders', []));
  const [badges, setBadges] = useState<AchievementBadge[]>(() => StorageService.get('badges', []));

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFocusModeOpen, setIsFocusModeOpen] = useState(false);
  const [activeReminderAlert, setActiveReminderAlert] = useState<ReminderAlert | null>(null);

  const handleUpdateHabitTime = (habitId: string, newTime: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === habitId ? { ...h, time: newTime } : h))
    );
  };

  // Sync state to local storage
  useEffect(() => { StorageService.set('profile', profile); }, [profile]);
  useEffect(() => { StorageService.set('habits', habits); }, [habits]);
  useEffect(() => { StorageService.set('tasks', tasks); }, [tasks]);
  useEffect(() => { StorageService.set('favorites', favorites); }, [favorites]);
  useEffect(() => { StorageService.set('important', importantReminders); }, [importantReminders]);
  useEffect(() => { StorageService.set('bike', bikeRecord); }, [bikeRecord]);
  useEffect(() => { StorageService.set('expenses', expenses); }, [expenses]);
  useEffect(() => { StorageService.set('health', healthLog); }, [healthLog]);
  useEffect(() => { StorageService.set('notes', notes); }, [notes]);
  useEffect(() => { StorageService.set('goals', goals); }, [goals]);
  useEffect(() => { StorageService.set('reminders', reminders); }, [reminders]);

  // Handlers
  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const handleToggleHabit = (habitId: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === habitId) {
          const isDone = h.completedDates.includes(todayStr);
          const newDates = isDone
            ? h.completedDates.filter((d) => d !== todayStr)
            : [...h.completedDates, todayStr];
          const newStreak = isDone ? Math.max(0, h.streak - 1) : h.streak + 1;
          return {
            ...h,
            completedDates: newDates,
            streak: newStreak,
            bestStreak: Math.max(h.bestStreak, newStreak),
          };
        }
        return h;
      })
    );
  };

  const handleAddHabit = (newHabit: Habit) => {
    setHabits((prev) => [newHabit, ...prev]);
  };

  const handleDeleteHabit = (habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const handleAddFavorite = (fav: FavoriteItem) => {
    setFavorites((prev) => [fav, ...prev]);
  };

  const handleDeleteFavorite = (favId: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== favId));
  };

  const handleAddImportant = (item: ImportantReminder) => {
    setImportantReminders((prev) => [item, ...prev]);
  };

  const handleToggleImportant = (id: string) => {
    setImportantReminders((prev) =>
      prev.map((i) => (i.id === id ? { ...i, completed: !i.completed } : i))
    );
  };

  const handleDeleteImportant = (id: string) => {
    setImportantReminders((prev) => prev.filter((i) => i.id !== id));
  };

  const handleAddExpense = (exp: Expense) => {
    setExpenses((prev) => [exp, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleAddNote = (note: Note) => {
    setNotes((prev) => [note, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAddGoal = (goal: Goal) => {
    setGoals((prev) => [goal, ...prev]);
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
  };

  const triggerFullReminderAlert = () => {
    setActiveReminderAlert({
      id: 'r_alert_test',
      title: 'Time for Morning Jogging!',
      datetime: '07:00 AM Today',
      type: 'habit',
      priority: 'high',
      icon: 'Activity',
      illustration: 'jogging',
      status: 'active',
    });
  };

  // Determine theme CSS class
  const themeClass =
    profile.theme === 'light'
      ? 'bg-slate-50 text-slate-900'
      : profile.theme === 'amoled'
      ? 'bg-black text-white'
      : 'bg-[#05070A] text-slate-100';

  return (
    <div className={`min-h-screen ${themeClass} font-sans selection:bg-emerald-500 selection:text-black transition-colors duration-200`}>
      {/* Top Header Navbar */}
      <Navbar
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNotifications={() => setIsSearchOpen(true)}
        onTriggerFullReminderAlert={triggerFullReminderAlert}
        unreadNotificationsCount={importantReminders.filter((i) => !i.completed).length}
      />

      {/* Main Layout Container */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
        {/* Desktop Sidebar & Mobile Nav */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          accentColor={profile.accentColor}
          importantCount={importantReminders.filter((i) => !i.completed).length}
          streakDays={18}
          onOpenFocusMode={() => setIsFocusModeOpen(true)}
        />

        {/* View Content Area */}
        <main className="flex-1 p-4 sm:p-6 min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardView
              profile={profile}
              habits={habits}
              tasks={tasks}
              importantReminders={importantReminders}
              bikeRecord={bikeRecord}
              expenses={expenses}
              healthLog={healthLog}
              reminders={reminders}
              onToggleHabit={handleToggleHabit}
              onToggleTask={handleToggleTask}
              onUpdateHabitTime={handleUpdateHabitTime}
              onOpenQuickAdd={() => setIsQuickAddOpen(true)}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onTriggerFullReminderAlert={triggerFullReminderAlert}
              onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
            />
          )}

          {activeTab === 'habits' && (
            <HabitsView
              habits={habits}
              onToggleHabit={handleToggleHabit}
              onAddHabit={handleAddHabit}
              onDeleteHabit={handleDeleteHabit}
              onUpdateHabitTime={handleUpdateHabitTime}
              accentColor={profile.accentColor}
            />
          )}

          {activeTab === 'planner' && (
            <WeeklyPlannerView
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {activeTab === 'favorites' && (
            <FavoritesView
              favorites={favorites}
              onAddFavorite={handleAddFavorite}
              onDeleteFavorite={handleDeleteFavorite}
            />
          )}

          {activeTab === 'important' && (
            <ImportantView
              reminders={importantReminders}
              onAddImportant={handleAddImportant}
              onToggleImportant={handleToggleImportant}
              onDeleteImportant={handleDeleteImportant}
            />
          )}

          {activeTab === 'bike' && (
            <BikeTrackerView
              bikeRecord={bikeRecord}
              onUpdateBikeRecord={setBikeRecord}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseTrackerView
              expenses={expenses}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activeTab === 'health' && (
            <HealthView
              healthLog={healthLog}
              onUpdateHealthLog={setHealthLog}
            />
          )}

          {activeTab === 'notes' && (
            <NotesView
              notes={notes}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
            />
          )}

          {activeTab === 'goals' && (
            <GoalsView
              goals={goals}
              onAddGoal={handleAddGoal}
              onUpdateGoalProgress={(id, prog) => {
                setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, progress: prog } : g)));
              }}
              onDeleteGoal={handleDeleteGoal}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView badges={badges} streakDays={18} />
          )}

          {activeTab === 'calendar' && (
            <CalendarView
              habits={habits}
              tasks={tasks}
              importantReminders={importantReminders}
              onOpenQuickAdd={() => setIsQuickAddOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <ReminderAlertModal
        alert={activeReminderAlert}
        onClose={() => setActiveReminderAlert(null)}
        onAction={(act) => {
          if (act === 'done') {
            handleToggleHabit('h1');
          }
          setActiveReminderAlert(null);
        }}
      />

      <FocusModeModal
        isOpen={isFocusModeOpen}
        onClose={() => setIsFocusModeOpen(false)}
      />

      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        onAddTask={handleAddTask}
        onAddHabit={handleAddHabit}
        onAddExpense={handleAddExpense}
        onAddGoal={handleAddGoal}
        onAddNote={handleAddNote}
        onAddImportant={handleAddImportant}
      />

      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        habits={habits}
        tasks={tasks}
        streakDays={18}
      />

      <VoiceAssistantModal
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        habits={habits}
        tasks={tasks}
        expenses={expenses}
        notes={notes}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        profile={profile}
        onUpdateProfile={handleUpdateProfile}
      />
    </div>
  );
}
