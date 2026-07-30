import React, { useState, useEffect } from 'react';
import { Focus, Play, Pause, RotateCcw, X, Volume2, Sparkles } from 'lucide-react';
import { AudioService } from '../../lib/audio';

interface FocusModeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FocusModeModal: React.FC<FocusModeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 min pomodoro
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer: any = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      AudioService.playCompletionSound();
      AudioService.speakText('Focus session completed! Take a 5 minute break.');
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl animate-fade-in">
      <div className="w-full max-w-lg p-8 rounded-3xl bg-zinc-950 border border-emerald-500/30 text-center space-y-6 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Focus className="w-3.5 h-3.5" />
          <span>Aura Deep Focus Mode</span>
        </div>

        <div className="py-6">
          <div className="text-6xl sm:text-7xl font-mono font-black text-white tracking-widest">
            {timeStr}
          </div>
          <p className="text-xs opacity-60 mt-2">Zero Distractions • Deep Flow State</p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-16 h-16 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold flex items-center justify-center shadow-xl shadow-emerald-500/20 transition-transform hover:scale-105"
          >
            {isRunning ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
          </button>

          <button
            onClick={() => {
              setIsRunning(false);
              setTimeLeft(25 * 60);
            }}
            className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
