import React, { useState } from 'react';
import { AimbotConfig } from '../types';
import { soundManager } from '../utils/audio';
import { Target, Shield, Flame, Activity, CheckCircle2 } from 'lucide-react';

interface AimbotModalProps {
  config: AimbotConfig;
  onChange: (cfg: AimbotConfig) => void;
  soundEnabled: boolean;
}

export const AimbotModal: React.FC<AimbotModalProps> = ({ config, onChange, soundEnabled }) => {
  const [recoilActive, setRecoilActive] = useState(false);
  const [shotsFired, setShotsFired] = useState(0);
  const [hitsLanded, setHitsLanded] = useState(0);

  const handleToggle = (key: keyof AimbotConfig) => {
    if (typeof config[key] === 'boolean') {
      const nextVal = !config[key];
      soundManager.playToggle(nextVal, soundEnabled);
      onChange({ ...config, [key]: nextVal });
    }
  };

  const fireTestShot = () => {
    soundManager.playClick(soundEnabled);
    setShotsFired(prev => prev + 1);
    if (config.enabled) {
      setHitsLanded(prev => prev + 1);
    } else if (Math.random() > 0.4) {
      setHitsLanded(prev => prev + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Activity className="w-4 h-4" /> Trajectory & Recoil Practice Simulator
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-2">
              <Flame className="w-7 h-7 text-cyan-400" /> Aimbot Demonstration Arena
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Simulated ballistic stabilization and recoil compensation in a standalone training sandbox.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-cyan-500/25">
            <span className="text-xs text-slate-400 font-mono">ACCURACY:</span>
            <span className="text-xs font-bold text-cyan-400 font-mono">
              {shotsFired === 0 ? '0%' : `${Math.round((hitsLanded / shotsFired) * 100)}%`}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Practice Range Box */}
        <div className="lg:col-span-2 bg-[#030712] rounded-2xl border border-cyan-500/30 p-6 relative flex flex-col items-center justify-center min-h-[380px] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/20 via-[#030712] to-[#030712]" />

          {/* Target Silhouette */}
          <div className="relative z-10 flex flex-col items-center mb-6">
            <div className={`w-24 h-36 rounded-2xl border flex flex-col items-center justify-center transition-all ${
              config.enabled ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.3)]' : 'bg-slate-900/60 border-slate-700'
            }`}>
              <div className="w-8 h-8 rounded-full bg-cyan-400/20 border border-cyan-400 mb-2 flex items-center justify-center">
                <Target className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-xs font-bold text-white">Dummy Target</span>
              <span className="text-[10px] text-cyan-300 font-mono mt-1">Range: 35m</span>
              {config.enabled && (
                <span className="mt-2 text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 px-2 py-0.5 rounded font-mono animate-pulse">
                  STABILIZED
                </span>
              )}
            </div>
          </div>

          <div className="relative z-10 flex gap-4">
            <button
              onClick={fireTestShot}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 transition-all"
            >
              Fire Test Shot ({shotsFired})
            </button>
            <button
              onClick={() => { setShotsFired(0); setHitsLanded(0); soundManager.playClick(soundEnabled); }}
              className="px-4 py-3 bg-slate-900 text-slate-300 border border-slate-700 font-bold text-xs rounded-xl hover:bg-slate-800 transition-all"
            >
              Reset Stats
            </button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Shots: {shotsFired}</span>
            <span>Hits: {hitsLanded}</span>
            <span>Stabilization: {config.enabled ? 'Enabled' : 'Disabled'}</span>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold text-sm">Aimbot Simulation Master</h3>
              <p className="text-slate-400 text-xs">Simulate stabilization & recoil assist</p>
            </div>
            <div
              onClick={() => handleToggle('enabled')}
              className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer ${
                config.enabled ? 'bg-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'bg-slate-800'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.enabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-slate-800">
            <div
              onClick={() => handleToggle('prediction')}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-slate-800 cursor-pointer"
            >
              <div>
                <div className="text-xs font-bold text-white">Bullet Prediction</div>
                <div className="text-[10px] text-slate-400">Compensate for target velocity</div>
              </div>
              <div className={`w-9 h-5 rounded-full transition-colors relative p-0.5 ${config.prediction ? 'bg-cyan-500' : 'bg-slate-800'}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.prediction ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Simulation FOV</span>
                <span className="text-cyan-400 font-mono font-bold">{config.fov}°</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={config.fov}
                onChange={(e) => onChange({ ...config, fov: Number(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-2">Target Priority Algorithm</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Closest', 'Low HP', 'Crosshair'] as const).map((priority) => (
                  <button
                    key={priority}
                    onClick={() => { soundManager.playClick(soundEnabled); onChange({ ...config, targetPriority: priority }); }}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all border ${
                      config.targetPriority === priority
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                        : 'bg-slate-950/60 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
