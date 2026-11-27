import React, { useState } from 'react';
import { AimLockConfig } from '../types';
import { soundManager } from '../utils/audio';
import { Crosshair, Target, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface AimLockModalProps {
  config: AimLockConfig;
  onChange: (cfg: AimLockConfig) => void;
  soundEnabled: boolean;
}

export const AimLockModal: React.FC<AimLockModalProps> = ({ config, onChange, soundEnabled }) => {
  const [lockedTarget, setLockedTarget] = useState<string | null>('Target #2 (Head)');
  const [testHits, setTestHits] = useState(14);

  const handleToggle = (key: keyof AimLockConfig) => {
    if (typeof config[key] === 'boolean') {
      const nextVal = !config[key];
      soundManager.playToggle(nextVal, soundEnabled);
      onChange({ ...config, [key]: nextVal });
    }
  };

  const handleSimulateLock = () => {
    soundManager.playSuccess(soundEnabled);
    setTestHits(prev => prev + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Zap className="w-4 h-4" /> Aim Assistance & Target Selection Simulator
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-2">
              <Crosshair className="w-7 h-7 text-cyan-400 animate-spin-slow" /> Aim Lock Training Module
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Configure FOV radius, locking smoothness, and bone target priority in a sandbox practice environment.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-cyan-500/20">
            <span className="text-xs text-slate-400 font-mono">SIMULATION STATUS:</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${config.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'}`}>
              {config.enabled ? 'ACTIVE (SANDBOX)' : 'PAUSED'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Practice Arena */}
        <div className="lg:col-span-2 bg-[#030712] rounded-2xl border border-cyan-500/30 p-6 relative flex flex-col items-center justify-center min-h-[380px] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/20 via-[#030712] to-[#030712]" />

          {/* FOV Circle */}
          {config.enabled && (
            <div
              className="absolute rounded-full border border-cyan-400/40 bg-cyan-500/5 pointer-events-none transition-all duration-300 flex items-center justify-center"
              style={{ width: `${config.fovSize * 2.5}px`, height: `${config.fovSize * 2.5}px` }}
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400/80 animate-ping absolute" />
            </div>
          )}

          {/* Dummy Targets */}
          <div className="relative z-10 w-full h-64 flex items-center justify-around">
            {[
              { id: 'Target #1', name: 'Dummy Alpha', dist: '18m', headshot: true },
              { id: 'Target #2', name: 'Dummy Bravo', dist: '32m', headshot: true },
              { id: 'Target #3', name: 'Dummy Charlie', dist: '45m', headshot: false },
            ].map((t) => {
              const isLocked = lockedTarget === t.id && config.enabled;
              return (
                <div
                  key={t.id}
                  onClick={() => { setLockedTarget(t.id); handleSimulateLock(); }}
                  className={`cursor-pointer group flex flex-col items-center p-4 rounded-2xl transition-all border ${
                    isLocked
                      ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105'
                      : 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/40'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 font-bold transition-all ${
                    isLocked ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.6)]' : 'bg-slate-800 text-slate-300 group-hover:bg-cyan-950 group-hover:text-cyan-300'
                  }`}>
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-white">{t.name}</span>
                  <span className="text-[10px] text-cyan-400 font-mono mt-0.5">{t.dist} • {config.targetBone}</span>
                  {isLocked && (
                    <span className="mt-2 text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 px-2 py-0.5 rounded-full font-mono flex items-center gap-1 animate-pulse">
                      <CheckCircle2 className="w-3 h-3" /> LOCKED
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom simulation stats */}
          <div className="relative z-10 w-full flex items-center justify-between text-xs text-slate-400 px-4 pt-4 border-t border-slate-800/80">
            <span>Successful Lock Tests: <strong className="text-cyan-400 font-mono">{testHits}</strong></span>
            <span>Target Bone: <strong className="text-cyan-400">{config.targetBone}</strong></span>
            <span>Smoothness: <strong className="text-cyan-400">{config.smoothSpeed}%</strong></span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold text-sm">Aim Lock Master Switch</h3>
              <p className="text-slate-400 text-xs">Enable sandbox target assist</p>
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
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>FOV Circle Radius</span>
                <span className="text-cyan-400 font-mono font-bold">{config.fovSize}px</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                value={config.fovSize}
                onChange={(e) => onChange({ ...config, fovSize: Number(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Lock Smooth Speed</span>
                <span className="text-cyan-400 font-mono font-bold">{config.smoothSpeed}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={config.smoothSpeed}
                onChange={(e) => onChange({ ...config, smoothSpeed: Number(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 block mb-2">Target Bone Priority</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Head', 'Chest', 'Neck', 'Nearest'] as const).map((bone) => (
                  <button
                    key={bone}
                    onClick={() => { soundManager.playClick(soundEnabled); onChange({ ...config, targetBone: bone }); }}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border ${
                      config.targetBone === bone
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                        : 'bg-slate-950/60 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {bone}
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
