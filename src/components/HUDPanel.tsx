import React from 'react';
import { HUDConfig } from '../types';
import { soundManager } from '../utils/audio';
import { Layout, Smartphone, Move, Check } from 'lucide-react';

interface HUDPanelProps {
  config: HUDConfig;
  onChange: (cfg: HUDConfig) => void;
  soundEnabled: boolean;
}

export const HUDPanel: React.FC<HUDPanelProps> = ({ config, onChange, soundEnabled }) => {
  const layouts = [
    { type: '2-finger' as const, name: '2-Finger Thumb Layout', desc: 'Standard beginner layout for thumbs' },
    { type: '3-finger' as const, name: '3-Finger Claw Layout', desc: 'Balanced claw layout for fast gloo walls' },
    { type: '4-finger' as const, name: '4-Finger Pro Claw', desc: 'Maximum speed & simultaneous action' },
  ];

  const handleSelectLayout = (type: HUDConfig['layoutType']) => {
    soundManager.playSuccess(soundEnabled);
    onChange({ ...config, layoutType: type });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Layout className="w-4 h-4" /> Custom Layout Designer
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide">
              HUD Finger Layouts
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Choose and preview multi-finger claw layouts for responsive combat positioning.
            </p>
          </div>
        </div>
      </div>

      {/* Layout Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {layouts.map((l) => {
          const isSelected = config.layoutType === l.type;
          return (
            <div
              key={l.type}
              onClick={() => handleSelectLayout(l.type)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold text-sm">{l.name}</span>
                  {isSelected && <Check className="w-4 h-4 text-cyan-400" />}
                </div>
                <p className="text-slate-400 text-xs">{l.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-cyan-400 font-mono">
                <span>LAYOUT: {l.type.toUpperCase()}</span>
                <span>ACTIVE</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* HUD Preview Sandbox */}
      <div className="bg-[#030712] rounded-2xl border border-cyan-500/30 p-6 relative h-[360px] overflow-hidden shadow-2xl flex items-center justify-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f0ff06_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff06_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Simulated Phone Screen Container */}
        <div className="relative w-full max-w-xl h-full border border-cyan-500/30 rounded-xl bg-slate-950/40 p-4 flex flex-col justify-between select-none">
          {/* Top HUD Bar */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
            <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">HUD: {config.layoutType.toUpperCase()}</span>
            <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">OPACITY: {config.buttonOpacity}%</span>
          </div>

          {/* Interactive Button Elements Preview */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Fire Button (Right) */}
            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-cyan-400 bg-cyan-500/20 flex flex-col items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.4)] pointer-events-auto cursor-move">
              <span className="text-[10px] font-black text-cyan-300">FIRE</span>
            </div>

            {/* Gloo Wall (Bottom Right) */}
            <div className="absolute right-36 bottom-16 w-12 h-12 rounded-xl border border-cyan-400 bg-cyan-950/40 flex items-center justify-center pointer-events-auto cursor-move">
              <span className="text-[9px] font-bold text-cyan-300">GLOO</span>
            </div>

            {/* Jump Button (Bottom Right) */}
            <div className="absolute right-20 bottom-32 w-12 h-12 rounded-full border border-cyan-400 bg-cyan-950/40 flex items-center justify-center pointer-events-auto cursor-move">
              <span className="text-[9px] font-bold text-cyan-300">JUMP</span>
            </div>

            {/* Crouch / Prone (Bottom Left) */}
            <div className="absolute left-24 bottom-16 w-12 h-12 rounded-full border border-slate-600 bg-slate-900/60 flex items-center justify-center pointer-events-auto cursor-move">
              <span className="text-[9px] font-bold text-slate-300">CROUCH</span>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400 relative z-10 pb-2">
            Drag and customize controls in your device settings. Current preset: <strong className="text-cyan-400">{config.layoutType}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
