import React from 'react';
import { Sliders, X, ShieldCheck, Download, Upload, Palette, Check } from 'lucide-react';
import { UserProfile, ThemeMode } from '../../types';
import { StorageService } from '../../lib/storage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

const ACCENT_COLORS = [
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Electric Violet', hex: '#8B5CF6' },
  { name: 'Royal Blue', hex: '#3B82F6' },
  { name: 'Amber Gold', hex: '#F59E0B' },
  { name: 'Crimson Rose', hex: '#EF4444' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
}) => {
  if (!isOpen) return null;

  const handleDownloadJSON = () => {
    const dataStr = StorageService.exportJSONData();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Aura_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg p-6 rounded-3xl bg-zinc-950 border border-white/10 text-white space-y-6 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Sliders className="w-5 h-5 text-emerald-400" />
            <span>Settings & Personalization</span>
          </h3>
          <button onClick={onClose} className="p-1 rounded-xl bg-white/10 hover:bg-white/20">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
          <img src={profile.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500" />
          <div>
            <div className="font-bold text-base">{profile.name}</div>
            <div className="text-xs opacity-60">{profile.email}</div>
          </div>
        </div>

        {/* Theme Mode */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-70">Theme Mode</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'dark', label: 'Dark Glass' },
              { id: 'amoled', label: 'AMOLED Black' },
              { id: 'light', label: 'Light Theme' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => onUpdateProfile({ theme: t.id as ThemeMode })}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
                  profile.theme === t.id
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'bg-white/5 border-white/10 opacity-70'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accent Color Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase opacity-70">Custom Accent Color</label>
          <div className="flex gap-3">
            {ACCENT_COLORS.map((c) => (
              <button
                key={c.hex}
                onClick={() => onUpdateProfile({ accentColor: c.hex })}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                style={{ backgroundColor: c.hex }}
              >
                {profile.accentColor === c.hex && <Check className="w-4 h-4 text-black font-bold" />}
              </button>
            ))}
          </div>
        </div>

        {/* E2E Encryption Toggle */}
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <div className="font-bold text-white">End-to-End Local Encryption</div>
              <div className="text-[10px] opacity-70">All data stored locally using client keys</div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={profile.encryptionEnabled}
            onChange={(e) => onUpdateProfile({ encryptionEnabled: e.target.checked })}
            className="w-5 h-5 rounded accent-emerald-500"
          />
        </div>

        {/* Data Backup & Export */}
        <div className="pt-2 border-t border-white/10 flex justify-between gap-2">
          <button
            onClick={handleDownloadJSON}
            className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Backup JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
