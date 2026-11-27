import React from 'react';
import { soundManager } from '../utils/audio';
import { Shield, Eye, Crosshair, Flame, Sliders, Layout, Target, Smartphone, Zap, ArrowRight, Activity, Terminal } from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: string) => void;
  soundEnabled: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate, soundEnabled }) => {
  const cards = [
    {
      id: 'esp',
      title: 'ESP Practice Demo',
      desc: 'Simulated 2D box, skeleton, distance & health overlays in an offline sandbox.',
      icon: Eye,
      color: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/40 text-cyan-400',
    },
    {
      id: 'aimlock',
      title: 'Aim Lock Demo',
      desc: 'FOV circle adjustment, smooth locking speed, and bone priority simulation.',
      icon: Crosshair,
      color: 'from-blue-500/20 to-indigo-600/20 border-blue-500/40 text-blue-400',
    },
    {
      id: 'aimbot',
      title: 'Aimbot Demo',
      desc: 'Ballistic stabilization and trajectory prediction training arena.',
      icon: Flame,
      color: 'from-cyan-600/20 to-teal-600/20 border-cyan-400/40 text-cyan-300',
    },
    {
      id: 'sensitivity',
      title: 'Sensitivity Tuner',
      desc: 'Adjust General, Red Dot, 2x, 4x, Sniper scopes with pro presets.',
      icon: Sliders,
      color: 'from-indigo-500/20 to-purple-600/20 border-indigo-500/40 text-indigo-400',
    },
    {
      id: 'hud',
      title: 'HUD Finger Layouts',
      desc: 'Two-finger, three-finger, and four-finger claw layout customization.',
      icon: Layout,
      color: 'from-teal-500/20 to-emerald-600/20 border-teal-500/40 text-emerald-400',
    },
    {
      id: 'practice',
      title: 'Practice Arena',
      desc: 'Standalone 30-second target tapping drill to test reaction speed.',
      icon: Target,
      color: 'from-amber-500/20 to-orange-600/20 border-amber-500/40 text-amber-400',
    },
    {
      id: 'android',
      title: 'Kotlin Android Project',
      desc: 'View native Jetpack Compose source code and APK compilation instructions.',
      icon: Terminal,
      color: 'from-purple-500/20 to-pink-600/20 border-purple-500/40 text-purple-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-8 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-wider uppercase mb-4">
            <Zap className="w-3.5 h-3.5" /> Professional Android Gaming Panel
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
            FF GAMING PANEL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">v2.5</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            A professional standalone gaming control center for sensitivity tuning, HUD layouts, ESP/Aim simulations, and reaction drills. Safe, offline, and optimized for Android.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => { soundManager.playClick(soundEnabled); onNavigate('esp'); }}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all text-xs uppercase tracking-wider"
            >
              Launch ESP Demo <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => { soundManager.playClick(soundEnabled); onNavigate('practice'); }}
              className="flex items-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl border border-cyan-500/30 transition-all text-xs"
            >
              Practice Arena
            </button>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              onClick={() => { soundManager.playClick(soundEnabled); onNavigate(c.id); }}
              className={`group relative overflow-hidden rounded-2xl bg-slate-900/60 backdrop-blur-md border p-6 cursor-pointer transition-all hover:scale-[1.02] hover:border-cyan-400 shadow-lg hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] flex flex-col justify-between`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all" />
              <div>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.color} border flex items-center justify-center mb-4 shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold text-base mb-1.5 group-hover:text-cyan-300 transition-colors">
                  {c.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {c.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-cyan-400 font-bold">
                <span>OPEN MODULE</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
