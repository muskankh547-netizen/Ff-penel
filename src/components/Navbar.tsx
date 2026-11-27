import React from 'react';
import { soundManager } from '../utils/audio';
import { Shield, Volume2, VolumeX, Smartphone, Wifi, Battery, Terminal, Home, Eye, Crosshair, Flame, Sliders, Layout, Target, Settings as SettingsIcon } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  deviceFrame: boolean;
  onToggleFrame: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  soundEnabled,
  onToggleSound,
  deviceFrame,
  onToggleFrame,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'esp', label: 'ESP Demo', icon: Eye },
    { id: 'aimlock', label: 'Aim Lock', icon: Crosshair },
    { id: 'aimbot', label: 'Aimbot', icon: Flame },
    { id: 'sensitivity', label: 'Sensitivity', icon: Sliders },
    { id: 'hud', label: 'HUD Layout', icon: Layout },
    { id: 'practice', label: 'Practice Arena', icon: Target },
    { id: 'android', label: 'Kotlin Project', icon: Terminal },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#030712]/90 backdrop-blur-xl border-b border-cyan-500/20 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => { soundManager.playClick(soundEnabled); onTabChange('dashboard'); }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-[0_0_20px_rgba(0,240,255,0.4)] group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-white font-black tracking-wider text-base block group-hover:text-cyan-400 transition-colors">
              FF GAMING PANEL
            </span>
            <span className="text-[10px] text-cyan-400 font-mono tracking-widest block">
              ANDROID v2.5 PRO
            </span>
          </div>
        </div>

        {/* Desktop Nav Tabs */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-cyan-500/20">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { soundManager.playClick(soundEnabled); onTabChange(item.id); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Status & Quick Controls */}
        <div className="flex items-center gap-3">
          {/* Simulated Android Status */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-cyan-500/20 text-[10px] text-cyan-300 font-mono">
            <span className="flex items-center gap-1"><Wifi className="w-3 h-3 text-cyan-400" /> 24ms</span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1"><Battery className="w-3 h-3 text-emerald-400" /> 98%</span>
            <span className="text-slate-600">|</span>
            <span className="text-cyan-400 font-bold">60 FPS</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className="w-9 h-9 rounded-xl bg-slate-900 border border-cyan-500/30 flex items-center justify-center text-cyan-400 hover:bg-slate-800 transition-all"
            title="Toggle Sound Effects"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Device Frame Toggle */}
          <button
            onClick={onToggleFrame}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              deviceFrame ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'bg-slate-900 border-cyan-500/30 text-cyan-400 hover:bg-slate-800'
            }`}
            title="Toggle Android Device Frame"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Tabs Bar */}
      <div className="flex xl:hidden items-center gap-1 overflow-x-auto pt-3 mt-2 border-t border-slate-800 scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => { soundManager.playClick(soundEnabled); onTabChange(item.id); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-slate-300 hover:text-white bg-slate-900/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
