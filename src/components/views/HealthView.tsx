import React, { useState } from 'react';
import {
  HeartPulse,
  Droplets,
  Moon,
  Footprints,
  Activity,
  Pill,
  Calculator,
  Plus,
  CheckCircle2,
  Clock,
  UserCheck,
  X,
  Trash2,
  Edit2,
  Flame,
  Scale,
  Bed,
  Stethoscope,
  Sparkles,
} from 'lucide-react';
import { HealthLog } from '../../types';
import { AudioService } from '../../lib/audio';

interface HealthViewProps {
  healthLog: HealthLog;
  onUpdateHealthLog: (updated: HealthLog) => void;
}

export const HealthView: React.FC<HealthViewProps> = ({
  healthLog,
  onUpdateHealthLog,
}) => {
  // Modal states
  const [activeModal, setActiveModal] = useState<
    'weight' | 'sleep' | 'bp' | 'medicine' | 'doctor' | null
  >(null);

  // Form states
  const [weightKg, setWeightKg] = useState<number>(healthLog.weightKg);
  const [heightCm, setHeightCm] = useState<number>(healthLog.heightCm);

  const [sleepHours, setSleepHours] = useState<number>(healthLog.sleepHours);

  const [bpSys, setBpSys] = useState<number>(healthLog.bloodPressureSys);
  const [bpDia, setBpDia] = useState<number>(healthLog.bloodPressureDia);
  const [stepsInput, setStepsInput] = useState<number>(healthLog.steps);
  const [workoutMin, setWorkoutMin] = useState<number>(healthLog.workoutMinutes);
  const [calories, setCalories] = useState<number>(healthLog.caloriesBurned);

  const [medName, setMedName] = useState<string>('');
  const [medTime, setMedTime] = useState<string>('08:00 AM');

  const [docName, setDocName] = useState<string>('');
  const [docDateTime, setDocDateTime] = useState<string>('');
  const [docNotes, setDocNotes] = useState<string>('');

  // BMI Calculation
  const heightMeters = (healthLog.heightCm || 175) / 100;
  const bmi = (healthLog.weightKg / (heightMeters * heightMeters)).toFixed(1);

  let bmiCategory = 'Normal';
  let bmiColor = 'text-emerald-400';
  if (Number(bmi) < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-amber-400';
  } else if (Number(bmi) > 24.9) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-rose-400';
  }

  // Hydration handlers
  const handleAddWater = (amountMl: number) => {
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      waterIntakeMl: Math.max(0, healthLog.waterIntakeMl + amountMl),
    });
  };

  // Weight & Height Update
  const handleSaveWeightHeight = (e: React.FormEvent) => {
    e.preventDefault();
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      weightKg,
      heightCm,
    });
    setActiveModal(null);
  };

  // Sleep Update
  const handleSaveSleep = (e: React.FormEvent) => {
    e.preventDefault();
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      sleepHours,
    });
    setActiveModal(null);
  };

  const handleQuickAddSleep = (hours: number) => {
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      sleepHours: Math.max(0, parseFloat((healthLog.sleepHours + hours).toFixed(1))),
    });
  };

  // Steps & BP & Workout Update
  const handleQuickAddSteps = (count: number) => {
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      steps: healthLog.steps + count,
      caloriesBurned: healthLog.caloriesBurned + Math.round(count * 0.04),
    });
  };

  const handleSaveBpCardio = (e: React.FormEvent) => {
    e.preventDefault();
    AudioService.playCompletionSound();
    onUpdateHealthLog({
      ...healthLog,
      bloodPressureSys: bpSys,
      bloodPressureDia: bpDia,
      steps: stepsInput,
      workoutMinutes: workoutMin,
      caloriesBurned: calories,
    });
    setActiveModal(null);
  };

  // Medicine Handlers
  const handleToggleMedicine = (id: string) => {
    AudioService.playCompletionSound();
    const updatedMeds = healthLog.medicines.map((m) =>
      m.id === id ? { ...m, taken: !m.taken } : m
    );
    onUpdateHealthLog({
      ...healthLog,
      medicines: updatedMeds,
    });
  };

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName.trim()) return;
    AudioService.playCompletionSound();
    const newMed = {
      id: Date.now().toString(),
      name: medName.trim(),
      time: medTime || '08:00 AM',
      taken: false,
    };
    onUpdateHealthLog({
      ...healthLog,
      medicines: [...healthLog.medicines, newMed],
    });
    setMedName('');
    setActiveModal(null);
  };

  const handleDeleteMedicine = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateHealthLog({
      ...healthLog,
      medicines: healthLog.medicines.filter((m) => m.id !== id),
    });
  };

  // Doctor Appointment Handlers
  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    AudioService.playCompletionSound();
    const newDoc = {
      id: Date.now().toString(),
      doctorName: docName.trim(),
      dateTime: docDateTime || new Date().toISOString().slice(0, 10) + ' 10:00 AM',
      notes: docNotes.trim(),
    };
    onUpdateHealthLog({
      ...healthLog,
      doctorReminders: [...healthLog.doctorReminders, newDoc],
    });
    setDocName('');
    setDocDateTime('');
    setDocNotes('');
    setActiveModal(null);
  };

  const handleDeleteDoctor = (id: string) => {
    onUpdateHealthLog({
      ...healthLog,
      doctorReminders: healthLog.doctorReminders.filter((d) => d.id !== id),
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <HeartPulse className="w-7 h-7 text-rose-500 animate-pulse" />
            <span>Health & Physical Wellness</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Comprehensive logging for hydration, weight, sleep, blood pressure, steps, medicines, and appointments.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => {
              setWeightKg(healthLog.weightKg);
              setHeightCm(healthLog.heightCm);
              setActiveModal('weight');
            }}
            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Log Weight</span>
          </button>
          <button
            onClick={() => {
              setSleepHours(healthLog.sleepHours);
              setActiveModal('sleep');
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Bed className="w-3.5 h-3.5" />
            <span>Log Sleep</span>
          </button>
          <button
            onClick={() => {
              setBpSys(healthLog.bloodPressureSys);
              setBpDia(healthLog.bloodPressureDia);
              setStepsInput(healthLog.steps);
              setWorkoutMin(healthLog.workoutMinutes);
              setCalories(healthLog.caloriesBurned);
              setActiveModal('bp');
            }}
            className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Log BP & Cardio</span>
          </button>
        </div>
      </div>

      {/* Main Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Hydration Widget */}
        <div className="p-6 rounded-3xl glass border border-blue-500/30 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Hydration</span>
              <Droplets className="w-5 h-5 text-blue-400" />
            </div>

            <div className="text-2xl font-black text-white mt-1">
              {healthLog.waterIntakeMl} <span className="text-xs text-slate-400 font-normal">/ {healthLog.waterGoalMl} ml</span>
            </div>

            {/* Animated Wave bar */}
            <div className="w-full bg-black/40 h-3 rounded-full mt-3 overflow-hidden p-0.5 border border-blue-500/30">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, (healthLog.waterIntakeMl / healthLog.waterGoalMl) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => handleAddWater(250)}
              className="flex-1 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-bold border border-blue-500/40 transition-all hover:scale-105"
            >
              +250 ml
            </button>
            <button
              onClick={() => handleAddWater(500)}
              className="flex-1 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs font-bold border border-blue-500/40 transition-all hover:scale-105"
            >
              +500 ml
            </button>
            <button
              onClick={() => handleAddWater(-250)}
              className="px-2.5 py-2 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 text-xs font-bold border border-white/10 transition-all"
              title="Reduce 250ml"
            >
              -250
            </button>
          </div>
        </div>

        {/* 2. BMI & Weight Card */}
        <div className="p-6 rounded-3xl glass border border-emerald-500/30 backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Weight & BMI</span>
              <button
                onClick={() => {
                  setWeightKg(healthLog.weightKg);
                  setHeightCm(healthLog.heightCm);
                  setActiveModal('weight');
                }}
                className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
                title="Update Weight"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="text-2xl font-black text-white mt-1">
              {healthLog.weightKg} <span className="text-xs text-slate-400 font-normal">kg</span>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">BMI Index:</span>
              <span className={`font-black text-sm ${bmiColor}`}>
                {bmi} ({bmiCategory})
              </span>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">Height: {healthLog.heightCm} cm</div>
          </div>

          <button
            onClick={() => {
              setWeightKg(healthLog.weightKg);
              setHeightCm(healthLog.heightCm);
              setActiveModal('weight');
            }}
            className="mt-4 w-full py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/40 transition-all flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log / Update Weight</span>
          </button>
        </div>

        {/* 3. Sleep Quality Card */}
        <div className="p-6 rounded-3xl glass border border-indigo-500/30 backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Sleep Quality</span>
              <Moon className="w-5 h-5 text-indigo-400" />
            </div>

            <div className="text-2xl font-black text-white mt-1">
              {healthLog.sleepHours} <span className="text-xs text-slate-400 font-normal">hours</span>
            </div>

            <div className="mt-2 text-xs text-slate-300">
              <span>Target: 8.0 hrs • Deep sleep 2.2 hrs</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-bold mt-1">
              {healthLog.sleepHours >= 7.5 ? '✨ Excellent Rest' : '⚡ Need more rest'}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => handleQuickAddSleep(0.5)}
              className="flex-1 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-bold border border-indigo-500/40 transition-all"
            >
              +0.5h
            </button>
            <button
              onClick={() => handleQuickAddSleep(1.0)}
              className="flex-1 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-bold border border-indigo-500/40 transition-all"
            >
              +1.0h
            </button>
            <button
              onClick={() => {
                setSleepHours(healthLog.sleepHours);
                setActiveModal('sleep');
              }}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10"
              title="Custom Sleep Entry"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4. Blood Pressure & Steps */}
        <div className="p-6 rounded-3xl glass border border-purple-500/30 backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Cardio & Steps</span>
              <Footprints className="w-5 h-5 text-purple-400" />
            </div>

            <div className="text-2xl font-black text-white mt-1">
              {healthLog.steps.toLocaleString()} <span className="text-xs text-slate-400 font-normal">steps</span>
            </div>

            <div className="mt-2 flex items-center justify-between text-xs text-purple-200">
              <span>Blood Pressure:</span>
              <strong className="text-white font-mono">{healthLog.bloodPressureSys}/{healthLog.bloodPressureDia} mmHg</strong>
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Burned: {healthLog.caloriesBurned} kcal • {healthLog.workoutMinutes}m workout
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => handleQuickAddSteps(1000)}
              className="flex-1 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs font-bold border border-purple-500/40 transition-all"
            >
              +1k Steps
            </button>
            <button
              onClick={() => {
                setBpSys(healthLog.bloodPressureSys);
                setBpDia(healthLog.bloodPressureDia);
                setStepsInput(healthLog.steps);
                setWorkoutMin(healthLog.workoutMinutes);
                setCalories(healthLog.caloriesBurned);
                setActiveModal('bp');
              }}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10"
              title="Log Detailed Cardio"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Medicines & Doctor Reminders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily Medicine Tracker */}
        <div className="p-6 rounded-3xl glass border border-white/10 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Pill className="w-4 h-4 text-pink-400" />
              <span>Daily Medicine Schedule</span>
            </h3>
            <button
              onClick={() => setActiveModal('medicine')}
              className="px-3 py-1.5 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 text-xs font-bold border border-pink-500/30 flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Medicine</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {healthLog.medicines.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-6">No medicines added for today.</p>
            ) : (
              healthLog.medicines.map((med) => (
                <div
                  key={med.id}
                  onClick={() => handleToggleMedicine(med.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    med.taken
                      ? 'bg-pink-500/15 border-pink-500/30 text-slate-300'
                      : 'bg-black/40 border-white/10 hover:bg-white/10 text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                        med.taken ? 'bg-pink-500 border-pink-500 text-black' : 'border-white/30'
                      }`}
                    >
                      {med.taken && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className={`font-bold text-sm ${med.taken ? 'line-through opacity-70' : 'text-white'}`}>
                        {med.name}
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-pink-400" />
                        <span>{med.time}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleDeleteMedicine(med.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 transition-all"
                    title="Delete Medicine"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Doctor Appointments */}
        <div className="p-6 rounded-3xl glass border border-white/10 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Doctor Appointments & Checkups</span>
            </h3>
            <button
              onClick={() => setActiveModal('doctor')}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Appointment</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {healthLog.doctorReminders.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-6">No doctor appointments scheduled.</p>
            ) : (
              healthLog.doctorReminders.map((dr) => (
                <div key={dr.id} className="p-3.5 rounded-2xl bg-black/40 border border-white/10 text-xs space-y-1 relative group">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white text-sm">{dr.doctorName}</div>
                    <button
                      onClick={() => handleDeleteDoctor(dr.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 transition-all"
                      title="Delete appointment"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-amber-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{dr.dateTime}</span>
                  </div>
                  {dr.notes && <div className="text-[11px] text-slate-300 mt-1 bg-white/[0.03] p-2 rounded-lg border border-white/5">{dr.notes}</div>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* --- MODALS FOR EDITING HEALTH LOG --- */}

      {/* 1. Weight & Height Modal */}
      {activeModal === 'weight' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 glass border border-emerald-500/30 rounded-3xl space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-400" />
                <span>Update Weight & Height</span>
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveWeightHeight} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Body Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Height (cm)</label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex justify-between">
                <span>Estimated BMI:</span>
                <span className="font-bold">{((weightKg / Math.pow((heightCm || 175) / 100, 2)) || 0).toFixed(1)}</span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold transition-all shadow-lg shadow-emerald-500/20"
                >
                  Save Metrics
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Sleep Hours Modal */}
      {activeModal === 'sleep' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 glass border border-indigo-500/30 rounded-3xl space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Bed className="w-5 h-5 text-indigo-400" />
                <span>Log Sleep Hours</span>
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSleep} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Sleep Duration (Hours)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="24"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-500/20"
                >
                  Save Sleep Duration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Blood Pressure, Steps & Workout Modal */}
      {activeModal === 'bp' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 glass border border-purple-500/30 rounded-3xl space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                <span>Log Cardio & Blood Pressure</span>
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBpCardio} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">BP Systolic (mmHg)</label>
                  <input
                    type="number"
                    value={bpSys}
                    onChange={(e) => setBpSys(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">BP Diastolic (mmHg)</label>
                  <input
                    type="number"
                    value={bpDia}
                    onChange={(e) => setBpDia(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Daily Steps Count</label>
                <input
                  type="number"
                  value={stepsInput}
                  onChange={(e) => setStepsInput(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Workout (Minutes)</label>
                  <input
                    type="number"
                    value={workoutMin}
                    onChange={(e) => setWorkoutMin(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Calories Burned (kcal)</label>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-2xl bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
                >
                  Save Cardio Logs
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Add Medicine Modal */}
      {activeModal === 'medicine' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 glass border border-pink-500/30 rounded-3xl space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Pill className="w-5 h-5 text-pink-400" />
                <span>Add Daily Medicine</span>
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMedicine} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Medicine / Supplement Name</label>
                <input
                  type="text"
                  placeholder="e.g. Vitamin D3, Omega 3, Paracetamol"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white text-xs focus:outline-none focus:border-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Scheduled Time</label>
                <input
                  type="text"
                  placeholder="e.g. 08:30 AM or After Lunch"
                  value={medTime}
                  onChange={(e) => setMedTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white text-xs focus:outline-none focus:border-pink-500"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold transition-all shadow-lg shadow-pink-500/20"
                >
                  Add Medicine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Add Doctor Appointment Modal */}
      {activeModal === 'doctor' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 glass border border-emerald-500/30 rounded-3xl space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-white text-base flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-emerald-400" />
                <span>Add Doctor Appointment</span>
              </h3>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDoctor} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Doctor / Clinic Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Sarah Jenkins (Cardiologist)"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Date & Time</label>
                <input
                  type="text"
                  placeholder="e.g. 15 Aug 2026, 10:30 AM"
                  value={docDateTime}
                  onChange={(e) => setDocDateTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notes / Instructions</label>
                <textarea
                  placeholder="e.g. Bring blood test reports and fast for 8 hours."
                  value={docNotes}
                  onChange={(e) => setDocNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-white text-xs focus:outline-none focus:border-emerald-500 h-20 resize-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold transition-all shadow-lg shadow-emerald-500/20"
                >
                  Schedule Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
