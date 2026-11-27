import React, { useState } from 'react';
import { SensitivitySettings } from '../types';
import { soundManager } from '../utils/audio';
import { Sliders, Copy, Check, Sparkles, RefreshCw } from 'lucide-react';

interface SensitivityPanelProps {
  settings: SensitivitySettings;
  onChange: (s: SensitivitySettings) => void;
  soundEnabled: boolean;
}

export const SensitivityPanel: React.FC<SensitivityPanelProps> = ({ settings, onChange, soundEnabled }) => {
  const [copied, setCopied] = useState(false);

  const presets = {
    balanced: { general: 95, redDot: 90, scope2x: 88, scope4x: 85, sniperScope: 50, freeLook: 75, dpi: 500, smoothness: 80 },
    proTourney: { general: 100, redDot: 98, scope2x: 95, scope4x: 92, sniperScope: 65, freeLook: 85, dpi: 600, smoothness: 90 },
    headshotKing: { general: 105, redDot: 100, scope2x: 96, scope4x: 94, sniperScope: 70, freeLook: 90, dpi: 700, smoothness: 95 },
  };

  const applyPreset = (key: keyof typeof presets) => {
    soundManager.playSuccess(soundEnabled);
    onChange(presets[key]);
  };

  const handleCopyCode = () => {
    soundManager.playSuccess(soundEnabled);
    const code = `FF-SENS-${settings.general}-${settings.redDot}-${settings.scope2x}-${settings.scope4x}-${settings.sniperScope}`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sliders = [
    { key: 'general' as const, label: 'General Sensitivity', desc: 'Overall camera movement speed' },
    { key: 'redDot' as const, label: 'Red Dot Sight', desc: 'Sensitivity with 1x Red Dot optic' },
    { key: 'scope2x' as const, label: '2x Scope', desc: 'Aim sensitivity when using 2x optic' },
    { key: 'scope4x' as const, label: '4x Scope', desc: 'Aim sensitivity when using 4x optic' },
    { key: 'sniperScope' as const, label: 'Sniper Scope', desc: 'AWM / Kar98k scope sensitivity' },
    { key: 'freeLook' as const, label: 'Free Look (Parachute)', desc: 'Camera look speed while running or dropping' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Sliders className="w-4 h-4" /> Precision Optimization Suite
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-2">
              Sensitivity & DPI Tuner
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Fine-tune your touch response, scope smoothness, and DPI profiles for optimal responsiveness.
            </p>
          </div>
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Config Code Copied!' : 'Copy Config Code'}
          </button>
        </div>
      </div>

      {/* Presets Bar */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5">
        <div className="flex items-center gap-2 text-white font-bold text-sm mb-3">
          <Sparkles className="w-4 h-4 text-cyan-400" /> Pro Sensitivity Presets
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { key: 'balanced' as const, name: 'Balanced Standard', desc: 'Smooth recoil & reliable tracking' },
            { key: 'proTourney' as const, name: 'Pro Tournament', desc: 'High responsiveness for fast flicks' },
            { key: 'headshotKing' as const, name: 'Headshot Special', desc: 'Maximum drag headshot calibration' },
          ].map(p => (
            <button
              key={p.key}
              onClick={() => applyPreset(p.key)}
              className="text-left p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 transition-all group"
            >
              <div className="text-white font-bold text-xs group-hover:text-cyan-400 transition-colors">{p.name}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{p.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sliders.map(s => {
          const val = settings[s.key];
          return (
            <div key={s.key} className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-bold text-sm">{s.label}</div>
                  <div className="text-[10px] text-slate-400">{s.desc}</div>
                </div>
                <span className="text-cyan-400 font-mono font-bold bg-cyan-950/60 border border-cyan-500/40 px-2.5 py-1 rounded-lg text-xs">
                  {val}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="200"
                value={val}
                onChange={(e) => {
                  onChange({ ...settings, [s.key]: Number(e.target.value) });
                }}
                className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
