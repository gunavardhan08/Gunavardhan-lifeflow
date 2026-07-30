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
} from '../types';

const TODAY_STR = new Date().toISOString().split('T')[0];

const initialProfile: UserProfile = {
  name: 'Gunavardhan',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  email: 'gunavardhan888@gmail.com',
  theme: 'dark',
  accentColor: '#10B981', // Emerald
  encryptionEnabled: true,
  bikeName: 'Royal Enfield Hunter 350',
  bikeOdometerKm: 8420,
};

const initialHabits: Habit[] = [
  {
    id: 'h1',
    title: 'Morning Jogging',
    category: 'fitness',
    frequency: 'daily',
    time: '07:00',
    priority: 'high',
    icon: 'Activity',
    color: '#10B981',
    streak: 18,
    bestStreak: 24,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h2',
    title: 'Drink 3L Water',
    category: 'health',
    frequency: 'daily',
    time: '08:00',
    priority: 'high',
    icon: 'Droplets',
    color: '#3B82F6',
    streak: 12,
    bestStreak: 15,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h3',
    title: 'Read 20 Pages',
    category: 'mind',
    frequency: 'daily',
    time: '09:30',
    priority: 'medium',
    icon: 'BookOpen',
    color: '#F59E0B',
    streak: 9,
    bestStreak: 14,
    completedDates: [],
    reminderEnabled: true,
  },
  {
    id: 'h4',
    title: 'Gym Workout',
    category: 'fitness',
    frequency: 'weekdays',
    time: '18:00',
    priority: 'high',
    icon: 'Dumbbell',
    color: '#EF4444',
    streak: 14,
    bestStreak: 20,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h5',
    title: 'Daily Coding Session',
    category: 'productivity',
    frequency: 'daily',
    time: '20:00',
    priority: 'high',
    icon: 'Code',
    color: '#8B5CF6',
    streak: 21,
    bestStreak: 30,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h6',
    title: 'Take Daily Vitamins',
    category: 'health',
    frequency: 'daily',
    time: '08:30',
    priority: 'high',
    icon: 'Pill',
    color: '#EC4899',
    streak: 25,
    bestStreak: 28,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h7',
    title: '10 min Meditation',
    category: 'mind',
    frequency: 'daily',
    time: '06:45',
    priority: 'medium',
    icon: 'Sparkles',
    color: '#14B8A6',
    streak: 7,
    bestStreak: 12,
    completedDates: [TODAY_STR],
    reminderEnabled: true,
  },
  {
    id: 'h8',
    title: 'Sleep Before 11 PM',
    category: 'routine',
    frequency: 'daily',
    time: '23:00',
    priority: 'high',
    icon: 'Moon',
    color: '#6366F1',
    streak: 11,
    bestStreak: 18,
    completedDates: [],
    reminderEnabled: true,
  },
];

const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Review Quarter 3 Product Roadmap',
    category: 'Work',
    date: TODAY_STR,
    time: '10:00',
    priority: 'high',
    completed: true,
    isImportant: true,
    isFavorite: false,
    tags: ['Work', 'Roadmap'],
  },
  {
    id: 't2',
    title: 'Pay Motorcycle Insurance Premium',
    category: 'Finance',
    date: TODAY_STR,
    time: '14:00',
    priority: 'high',
    completed: false,
    isImportant: true,
    isFavorite: true,
    tags: ['Bike', 'Bills'],
  },
  {
    id: 't3',
    title: 'Doctor Appointment & Health Checkup',
    category: 'Health',
    date: TODAY_STR,
    time: '17:30',
    priority: 'high',
    completed: false,
    isImportant: true,
    isFavorite: false,
    tags: ['Health', 'Doctor'],
  },
  {
    id: 't4',
    title: 'Order Engine Oil & Lube Spray for Hunter 350',
    category: 'Bike',
    date: TODAY_STR,
    time: '19:00',
    priority: 'medium',
    completed: false,
    isImportant: false,
    isFavorite: true,
    tags: ['Bike'],
  },
];

const initialFavorites: FavoriteItem[] = [
  {
    id: 'f1',
    title: 'Daily Fitness & Workout Routine',
    type: 'note',
    content: '5x5 Heavy Squats, Bench Press, Pull-ups, Core Planks',
    icon: 'Dumbbell',
    pinned: true,
  },
  {
    id: 'f2',
    title: 'Aura Life Dashboard Repo',
    type: 'link',
    url: 'https://github.com/gunavardhan/aura-life',
    icon: 'Code',
    pinned: true,
  },
  {
    id: 'f3',
    title: 'Royal Enfield Authorized Service Hub',
    type: 'place',
    content: 'Indiranagar 100ft Road, Bangalore',
    icon: 'Bike',
    pinned: true,
  },
];

const initialImportantReminders: ImportantReminder[] = [
  {
    id: 'ir1',
    title: 'Bike Insurance Renewal',
    category: 'insurance',
    dueDate: '2026-08-15',
    amount: 3450,
    priority: 'critical',
    completed: false,
    notes: 'HDFC ERGO Two Wheeler Policy #RE-984321',
  },
  {
    id: 'ir2',
    title: 'Annual Tax Filing Deadline',
    category: 'tax',
    dueDate: '2026-08-10',
    amount: 12000,
    priority: 'critical',
    completed: false,
    notes: 'Submit Form 16 and investment proofs',
  },
  {
    id: 'ir3',
    title: 'Passport Renewal Verification',
    category: 'passport',
    dueDate: '2026-09-01',
    priority: 'high',
    completed: false,
    notes: 'Keep address proof & old passport ready',
  },
  {
    id: 'ir4',
    title: 'Doctor Full Body Checkup',
    category: 'doctor',
    dueDate: '2026-08-05',
    amount: 2500,
    priority: 'high',
    completed: false,
    notes: 'Fasting 10 hours required before blood test',
  },
];

const initialBikeRecord: BikeRecord = {
  bikeName: 'Royal Enfield Hunter 350',
  odometerKm: 8420,
  fuelHistory: [
    { id: 'fl1', date: '2026-07-28', liters: 10.5, cost: 1080, odometerKm: 8420, calculatedMileageKmL: 36.2 },
    { id: 'fl2', date: '2026-07-15', liters: 11.0, cost: 1120, odometerKm: 8040, calculatedMileageKmL: 35.8 },
    { id: 'fl3', date: '2026-07-02', liters: 10.0, cost: 1030, odometerKm: 7646, calculatedMileageKmL: 37.0 },
  ],
  engineOilHistory: [
    { id: 'eo1', date: '2026-06-10', km: 7000, cost: 1450, nextKm: 12000 },
  ],
  serviceHistory: [
    { id: 'sh1', date: '2026-06-10', title: '2nd Free General Service + Synthetic Oil', cost: 1850, odometerKm: 7000, notes: 'Chain lube, brake pad check, ECU update', invoiceUrl: '#' },
    { id: 'sh2', date: '2026-01-15', title: '1st Service (500 KM)', cost: 950, odometerKm: 520, notes: 'Oil filter change and tappet adjustment', invoiceUrl: '#' },
  ],
  insuranceExpiryDate: '2026-08-15',
  pollutionCertExpiryDate: '2026-11-20',
  tyreReplacementKm: 20000,
  batteryStatus: 'Good (12.8V)',
  chainLubeLastDate: '2026-07-25',
  accessories: [
    { id: 'acc1', name: 'Zana Engine Guard Crash Bar', cost: 3800, date: '2025-11-10' },
    { id: 'acc2', name: 'Tripper Navigation Module', cost: 5200, date: '2025-11-12' },
  ],
  serviceReminders: [
    { id: 'sr1', date: '2026-08-12', title: 'Chain Cleaning & Lube (300 km interval)', done: false },
    { id: 'sr2', date: '2026-09-01', title: '3rd Service Due at 10,000 KM', done: false },
  ],
};

const initialExpenses: Expense[] = [
  { id: 'exp1', title: 'Petrol Refill Hunter 350', amount: 1080, category: 'Fuel', date: TODAY_STR, paymentMethod: 'UPI', notes: 'HPCL Station Indiranagar' },
  { id: 'exp2', title: 'Organic Grocery & Milk', amount: 850, category: 'Food', date: TODAY_STR, paymentMethod: 'UPI' },
  { id: 'exp3', title: 'Protein Whey Powder', amount: 2800, category: 'Medical', date: '2026-07-29', paymentMethod: 'Card' },
  { id: 'exp4', title: 'Weekend Dining out', amount: 1450, category: 'Food', date: '2026-07-27', paymentMethod: 'Card' },
  { id: 'exp5', title: 'High Speed Wifi Bill', amount: 1180, category: 'Bills', date: '2026-07-20', paymentMethod: 'UPI' },
];

const initialHealthLog: HealthLog = {
  date: TODAY_STR,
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
  medicines: [
    { id: 'm1', name: 'Multivitamin Complex', time: '08:30', taken: true },
    { id: 'm2', name: 'Omega 3 Fish Oil', time: '13:00', taken: true },
    { id: 'm3', name: 'Magnesium Glycinate', time: '22:00', taken: false },
  ],
  doctorReminders: [
    { id: 'dr1', doctorName: 'Dr. Sharma (Cardiologist)', dateTime: '2026-08-05 10:00 AM', notes: 'Annual heart & BP routine test' },
  ],
};

const initialNotes: Note[] = [
  {
    id: 'n1',
    title: 'Emergency Medical & Document Vault',
    content: 'Blood Group: O+ Positive\nEmergency Contact: +91 98765 43210 (Brother)\nHealth Insurance Policy: Star Health #SH-8849302\nAllergies: Penicillin',
    tags: ['Emergency', 'Health', 'Vault'],
    pinned: true,
    isEmergency: true,
    updatedAt: TODAY_STR,
  },
  {
    id: 'n2',
    title: 'Q3 Personal Goals & Career Milestones',
    content: '1. Master React Server Components & Native Motion\n2. Ride Hunter 350 on Western Ghats Coastal Circuit (800km)\n3. Maintain 90%+ Life Score for 30 consecutive days',
    tags: ['Goals', 'Career'],
    pinned: true,
    isEmergency: false,
    updatedAt: TODAY_STR,
  },
];

const initialGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Achieve 30-Day Unbroken Habit Streak',
    type: 'short-term',
    category: 'Productivity',
    targetDate: '2026-08-20',
    progress: 75,
    milestones: [
      { id: 'm1', title: 'Reach 7-day streak', done: true },
      { id: 'm2', title: 'Reach 14-day streak', done: true },
      { id: 'm3', title: 'Reach 21-day streak', done: false },
      { id: 'm4', title: 'Reach 30-day streak', done: false },
    ],
  },
  {
    id: 'g2',
    title: 'Monsoon Solo Ride (Bangalore to Goa 600KM)',
    type: 'long-term',
    category: 'Travel & Bike',
    targetDate: '2026-09-15',
    progress: 50,
    milestones: [
      { id: 'm1', title: 'General Service & New Oils', done: true },
      { id: 'm2', title: 'Buy Waterproof Saddle Bags', done: true },
      { id: 'm3', title: 'Book Stay at Agonda Beach', done: false },
      { id: 'm4', title: 'Full Tank & Route Map Print', done: false },
    ],
  },
];

const initialReminders: ReminderAlert[] = [
  {
    id: 'r1',
    title: 'Time for Morning Jogging!',
    datetime: `${TODAY_STR} 07:00`,
    type: 'habit',
    priority: 'high',
    icon: 'Activity',
    illustration: 'jogging',
    status: 'active',
  },
  {
    id: 'r2',
    title: 'Take Evening Multivitamin',
    datetime: `${TODAY_STR} 20:00`,
    type: 'medicine',
    priority: 'high',
    icon: 'Pill',
    illustration: 'medicine',
    status: 'active',
  },
  {
    id: 'r3',
    title: 'Bike Chain Lubrication Alert',
    datetime: `${TODAY_STR} 18:30`,
    type: 'bike',
    priority: 'normal',
    icon: 'Bike',
    illustration: 'bike',
    status: 'active',
  },
];

const initialBadges: AchievementBadge[] = [
  { id: 'b1', title: 'Early Riser', description: 'Completed morning jogging for 10 consecutive days', icon: 'Sun', unlocked: true, unlockedAt: '2026-07-20' },
  { id: 'b2', title: 'Iron Rider', description: 'Logged over 5,000 km with pristine bike maintenance logs', icon: 'Bike', unlocked: true, unlockedAt: '2026-07-01' },
  { id: 'b3', title: 'Hydration Master', description: 'Met 3L water goal for 14 straight days', icon: 'Droplets', unlocked: true, unlockedAt: '2026-07-25' },
  { id: 'b4', title: 'Wealth Saver', description: 'Kept monthly expenses below budget target', icon: 'TrendingUp', unlocked: false },
  { id: 'b5', title: 'Zen Master', description: 'Log 30 meditation sessions', icon: 'Sparkles', unlocked: false },
];

export class StorageService {
  private static getKey(key: string): string {
    return `aura_${key}`;
  }

  public static get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(this.getKey(key));
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  public static set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.getKey(key), JSON.stringify(value));
    } catch (e) {
      console.error('Storage set error:', e);
    }
  }

  public static loadInitialData() {
    if (!localStorage.getItem(this.getKey('profile'))) {
      this.set('profile', initialProfile);
      this.set('habits', initialHabits);
      this.set('tasks', initialTasks);
      this.set('favorites', initialFavorites);
      this.set('important', initialImportantReminders);
      this.set('bike', initialBikeRecord);
      this.set('expenses', initialExpenses);
      this.set('health', initialHealthLog);
      this.set('notes', initialNotes);
      this.set('goals', initialGoals);
      this.set('reminders', initialReminders);
      this.set('badges', initialBadges);
    }
  }

  public static exportJSONData(): string {
    const data = {
      profile: this.get('profile', initialProfile),
      habits: this.get('habits', initialHabits),
      tasks: this.get('tasks', initialTasks),
      bike: this.get('bike', initialBikeRecord),
      expenses: this.get('expenses', initialExpenses),
      health: this.get('health', initialHealthLog),
      notes: this.get('notes', initialNotes),
      goals: this.get('goals', initialGoals),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  }

  public static importJSONData(jsonStr: string): boolean {
    try {
      const data = JSON.parse(jsonStr);
      if (data.profile) this.set('profile', data.profile);
      if (data.habits) this.set('habits', data.habits);
      if (data.tasks) this.set('tasks', data.tasks);
      if (data.bike) this.set('bike', data.bike);
      if (data.expenses) this.set('expenses', data.expenses);
      if (data.health) this.set('health', data.health);
      if (data.notes) this.set('notes', data.notes);
      if (data.goals) this.set('goals', data.goals);
      return true;
    } catch {
      return false;
    }
  }
}
