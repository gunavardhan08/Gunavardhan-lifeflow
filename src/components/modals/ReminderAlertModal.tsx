import React, { useEffect } from 'react';
import { Clock, CheckCircle2, RotateCcw, XCircle, ExternalLink, Activity, Bike, Pill, Bell } from 'lucide-react';
import { ReminderAlert } from '../../types';
import { AudioService } from '../../lib/audio';

interface ReminderAlertModalProps {
  alert: ReminderAlert | null;
  onClose: () => void;
  onAction: (action: 'done' | 'snooze' | 'skip' | 'open') => void;
}

export const ReminderAlertModal: React.FC<ReminderAlertModalProps> = ({
  alert,
  onClose,
  onAction,
}) => {
  useEffect(() => {
    if (alert) {
      AudioService.playAlertAlarm();
      AudioService.speakText(`Alert: ${alert.title}`);
    }
  }, [alert]);

  if (!alert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-lg p-8 rounded-3xl bg-gradient-to-b from-emerald-950/80 via-zinc-900 to-black border-2 border-emerald-500/50 shadow-2xl text-center space-y-6 relative overflow-hidden">
        {/* Glowing Background FX */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />

        {/* Priority Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Bell className="w-3.5 h-3.5 animate-bounce" />
          <span>Full-Screen Live Reminder</span>
        </div>

        {/* Rich Illustration Canvas */}
        <div className="mx-auto w-28 h-28 rounded-3xl bg-emerald-500/20 border-2 border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-500/20">
          {alert.illustration === 'jogging' && <Activity className="w-14 h-14 animate-pulse" />}
          {alert.illustration === 'bike' && <Bike className="w-14 h-14 animate-pulse" />}
          {alert.illustration === 'medicine' && <Pill className="w-14 h-14 animate-pulse" />}
          {alert.illustration === 'generic' && <Clock className="w-14 h-14 animate-pulse" />}
        </div>

        <div>
          <div className="text-xs font-mono text-emerald-400 font-bold uppercase">{alert.datetime}</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">{alert.title}</h2>
          <p className="text-xs text-white/70 mt-2">
            Time for your scheduled activity! Tap Done to record streak or Snooze for 10 minutes.
          </p>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          <button
            onClick={() => onAction('done')}
            className="py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-xs shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-transform hover:scale-105"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark Completed</span>
          </button>

          <button
            onClick={() => onAction('snooze')}
            className="py-3.5 px-4 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Snooze 10 Min</span>
          </button>

          <button
            onClick={() => onAction('skip')}
            className="py-3.5 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white/70 font-semibold text-xs flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            <span>Skip Session</span>
          </button>

          <button
            onClick={() => onAction('open')}
            className="py-3.5 px-4 rounded-2xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 text-blue-300 font-bold text-xs flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Activity</span>
          </button>
        </div>
      </div>
    </div>
  );
};
