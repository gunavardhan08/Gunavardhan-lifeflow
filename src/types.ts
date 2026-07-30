export type ThemeMode = 'light' | 'dark' | 'amoled';

export interface UserProfile {
  name: string;
  avatar: string;
  email: string;
  theme: ThemeMode;
  accentColor: string;
  encryptionEnabled: boolean;
  bikeName: string;
  bikeOdometerKm: number;
}

export type HabitCategory = 'health' | 'fitness' | 'mind' | 'productivity' | 'routine';
export type HabitFrequency = 'daily' | 'weekdays' | 'weekends' | 'custom';

export interface Habit {
  id: string;
  title: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  customDays?: number[]; // 0 = Sun, 1 = Mon...
  time: string; // e.g. "07:00"
  priority: 'high' | 'medium' | 'low';
  icon: string;
  color: string;
  streak: number;
  bestStreak: number;
  completedDates: string[]; // YYYY-MM-DD
  reminderEnabled: boolean;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  time?: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  isImportant: boolean;
  isFavorite: boolean;
  recurring?: 'none' | 'daily' | 'weekly' | 'monthly';
  notes?: string;
  tags?: string[];
  suggestedDay?: string;
}

export interface FavoriteItem {
  id: string;
  title: string;
  type: 'task' | 'note' | 'link' | 'place';
  url?: string;
  content?: string;
  icon: string;
  pinned: boolean;
}

export interface ImportantReminder {
  id: string;
  title: string;
  category: 'bill' | 'insurance' | 'doctor' | 'passport' | 'license' | 'interview' | 'tax' | 'deadline';
  dueDate: string; // YYYY-MM-DD
  amount?: number;
  priority: 'high' | 'critical';
  completed: boolean;
  notes?: string;
}

export interface FuelLog {
  id: string;
  date: string;
  liters: number;
  cost: number;
  odometerKm: number;
  calculatedMileageKmL: number;
}

export interface BikeServiceLog {
  id: string;
  date: string;
  title: string;
  cost: number;
  odometerKm: number;
  notes?: string;
  invoiceUrl?: string;
}

export interface BikeRecord {
  bikeName: string;
  odometerKm: number;
  fuelHistory: FuelLog[];
  engineOilHistory: { id: string; date: string; km: number; cost: number; nextKm: number }[];
  serviceHistory: BikeServiceLog[];
  insuranceExpiryDate: string;
  pollutionCertExpiryDate: string;
  tyreReplacementKm: number;
  batteryStatus: string;
  chainLubeLastDate: string;
  accessories: { id: string; name: string; cost: number; date: string }[];
  serviceReminders: { id: string; date: string; title: string; done: boolean }[];
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: 'Food' | 'Fuel' | 'Shopping' | 'Travel' | 'Bills' | 'Medical' | 'Other';
  date: string;
  paymentMethod: 'UPI' | 'Card' | 'Cash' | 'NetBanking';
  notes?: string;
  receiptUrl?: string;
}

export interface HealthLog {
  date: string; // YYYY-MM-DD
  weightKg: number;
  heightCm: number;
  waterIntakeMl: number;
  waterGoalMl: number;
  sleepHours: number;
  bloodPressureSys: number;
  bloodPressureDia: number;
  steps: number;
  stepsGoal: number;
  workoutMinutes: number;
  caloriesBurned: number;
  medicines: { id: string; name: string; time: string; taken: boolean }[];
  doctorReminders: { id: string; doctorName: string; dateTime: string; notes?: string }[];
}

export interface NoteCheckitem {
  id: string;
  text: string;
  done: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  isEmergency: boolean;
  images?: string[];
  audioUrl?: string;
  checklists?: NoteCheckitem[];
  updatedAt: string;
}

export interface GoalMilestone {
  id: string;
  title: string;
  done: boolean;
}

export interface Goal {
  id: string;
  title: string;
  type: 'short-term' | 'long-term';
  category: string;
  targetDate: string;
  progress: number; // 0-100
  milestones: GoalMilestone[];
}

export interface ReminderAlert {
  id: string;
  title: string;
  datetime: string; // YYYY-MM-DD HH:mm
  type: 'habit' | 'task' | 'bike' | 'health' | 'medicine' | 'birthday' | 'custom';
  priority: 'normal' | 'high' | 'critical';
  icon: string;
  illustration: 'jogging' | 'bike' | 'gym' | 'medicine' | 'bill' | 'generic';
  status: 'active' | 'done' | 'snoozed' | 'skipped';
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}
