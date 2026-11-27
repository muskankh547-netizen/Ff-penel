import React, { useState } from 'react';
import { soundManager } from '../utils/audio';
import { Shield, Eye, Crosshair, Flame, X, Maximize2, Minimize2 } from 'lucide-react';

interface FloatingOverlayProps {
  onNavigate: (tab: string) => void;
  soundEnabled: boolean;
}

export const FloatingOverlay: React.FC<FloatingOverlayProps> = ({ onNavigate, soundEnabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => { soundManager.playClick(soundEnabled); setIsOpen(true); }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-black shadow-[0_0_25px_rgba(0,240,255,0.6)] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer animate-bounce"
          title="Open Floating Gaming Panel"
        >
          <Shield className="w-7 h-7 fill-current" />
        </button>
      ) : (
        <div className="w-72 bg-slate-950/90 backdrop-blur-2xl border-2 border-cyan-500/50 rounded-2xl shadow-[0_0_35px_rgba(0,240,255,0.3)] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-950 to-cyan-950 px-4 py-3 border-b border-cyan-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400 fill-current" />
              <span className="text-white font-black text-xs tracking-wider">FF PANEL OVERLAY</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsOpen(false)}
                className="w-6 h-6 rounded-lg bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Menu Options */}
          <div className="p-3 space-y-2">
            {[
              { id: 'esp', label: 'ESP Demo Sandbox', icon: Eye },
              { id: 'aimlock', label: 'Aim Lock Demo', icon: Crosshair },
              { id: 'aimbot', label: 'Aimbot Demo', icon: Flame },
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundManager.playClick(soundEnabled);
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-900/80 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/40 text-left transition-all group"
                >
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="px-3 pb-3 pt-1 text-[10px] text-center text-slate-500 font-mono">
            Standalone Floating Widget
          </div>
        </div>
      )}
    </div>
  );
};
