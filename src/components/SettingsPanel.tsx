import React from 'react';
import { AppSettings } from '../types';
import { soundManager } from '../utils/audio';
import { Settings, Volume2, VolumeX, Smartphone, Monitor, Palette, Shield } from 'lucide-react';

interface SettingsPanelProps {
  settings: AppSettings;
  onChange: (s: AppSettings) => void;
  onReset: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onChange, onReset }) => {
  const handleToggle = (key: keyof AppSettings) => {
    if (typeof settings[key] === 'boolean') {
      const nextVal = !settings[key];
      soundManager.playToggle(nextVal, settings.soundEnabled);
      onChange({ ...settings, [key]: nextVal });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Settings className="w-4 h-4" /> System Control Center
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide">
              Panel Preferences & Config
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Customize audio feedback, device frame simulation, and interface display options.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Audio Toggle */}
        <div
          onClick={() => handleToggle('soundEnabled')}
          className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              {settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-white font-bold text-sm">Panel Sound Effects</div>
              <div className="text-slate-400 text-xs">Audio feedback for toggles & clicks</div>
            </div>
          </div>
          <div className={`w-11 h-6 rounded-full transition-colors relative p-1 ${settings.soundEnabled ? 'bg-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'bg-slate-800'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
          </div>
        </div>

        {/* Device Frame View */}
        <div
          onClick={() => handleToggle('deviceFrame')}
          className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">Android Device Frame View</div>
              <div className="text-slate-400 text-xs">Simulate phone bezel wrapper</div>
            </div>
          </div>
          <div className={`w-11 h-6 rounded-full transition-colors relative p-1 ${settings.deviceFrame ? 'bg-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'bg-slate-800'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${settings.deviceFrame ? 'translate-x-5' : 'translate-x-0'}`} />
          </div>
        </div>

        {/* FPS Counter */}
        <div
          onClick={() => handleToggle('fpsDisplay')}
          className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">FPS / Ping Monitor</div>
              <div className="text-slate-400 text-xs">Display status overlay in header</div>
            </div>
          </div>
          <div className={`w-11 h-6 rounded-full transition-colors relative p-1 ${settings.fpsDisplay ? 'bg-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'bg-slate-800'}`}>
            <div className={`w-4 h-4 rounded-full bg-white transition-transform ${settings.fpsDisplay ? 'translate-x-5' : 'translate-x-0'}`} />
          </div>
        </div>
      </div>

      {/* Reset Section */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-red-500/20 p-5 flex items-center justify-between">
        <div>
          <div className="text-white font-bold text-sm">Reset All Configurations</div>
          <div className="text-slate-400 text-xs">Restore default sensitivity, HUD, and ESP settings</div>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/40 rounded-xl font-bold text-xs hover:bg-red-500/30 transition-all"
        >
          Reset Defaults
        </button>
      </div>
    </div>
  );
};
