import React, { useState, useEffect } from 'react';
import { ESPConfig } from '../types';
import { soundManager } from '../utils/audio';
import { Eye, Shield, Crosshair, Users, Sliders, Radio, AlertTriangle } from 'lucide-react';

interface ESPModalProps {
  config: ESPConfig;
  onChange: (cfg: ESPConfig) => void;
  soundEnabled: boolean;
}

interface DummyEnemy {
  id: number;
  name: string;
  char: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  distance: number;
  isTeam: boolean;
}

export const ESPModal: React.FC<ESPModalProps> = ({ config, onChange, soundEnabled }) => {
  const [enemies, setEnemies] = useState<DummyEnemy[]>([
    { id: 1, name: 'ViperX', char: 'Alok', x: 25, y: 35, hp: 180, maxHp: 200, distance: 34, isTeam: false },
    { id: 2, name: 'Shadow99', char: 'Chrono', x: 70, y: 25, hp: 75, maxHp: 200, distance: 68, isTeam: false },
    { id: 3, name: 'GhostRider', char: 'Kelly', x: 50, y: 65, hp: 200, maxHp: 200, distance: 15, isTeam: false },
    { id: 4, name: 'TeammatePro', char: 'Wukong', x: 20, y: 70, hp: 200, maxHp: 200, distance: 12, isTeam: true },
  ]);

  const [activeTab, setActiveTab] = useState<'controls' | 'demo'>('demo');

  // Simulate slight movement
  useEffect(() => {
    const timer = setInterval(() => {
      setEnemies(prev =>
        prev.map(e => ({
          ...e,
          x: Math.max(10, Math.min(90, e.x + (Math.random() - 0.5) * 4)),
          y: Math.max(15, Math.min(85, e.y + (Math.random() - 0.5) * 4)),
          distance: Math.max(5, Math.round(e.distance + (Math.random() - 0.5) * 2))
        }))
      );
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  const handleToggle = (key: keyof ESPConfig) => {
    soundManager.playToggle(!Boolean(config[key]), soundEnabled);
    onChange({ ...config, [key]: !config[key] });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Radio className="w-4 h-4 animate-pulse" /> Standalone Visual Practice Module
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide flex items-center gap-2">
              <Eye className="w-7 h-7 text-cyan-400" /> ESP Simulation & Practice Arena
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Visualize spatial awareness and target tracking in a controlled offline simulation environment. Safe, standalone, and educational.
            </p>
          </div>
          <div className="flex bg-slate-900/80 p-1.5 rounded-xl border border-cyan-500/20">
            <button
              onClick={() => { soundManager.playClick(soundEnabled); setActiveTab('demo'); }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'demo' ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              Live ESP Demo
            </button>
            <button
              onClick={() => { soundManager.playClick(soundEnabled); setActiveTab('controls'); }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'controls' ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'text-slate-300 hover:text-white'
              }`}
            >
              ESP Feature Toggles
            </button>
          </div>
        </div>
      </div>

      {/* Safety Notice Banner */}
      <div className="flex items-start gap-3 bg-cyan-950/30 border border-cyan-500/30 p-4 rounded-xl text-cyan-200 text-xs">
        <AlertTriangle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-cyan-300">Standalone Safe Environment:</span> This ESP module runs entirely inside an isolated React simulation with dummy coordinates. It never hooks into, modifies, or reads memory from any game executable.
        </div>
      </div>

      {activeTab === 'demo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Simulation Viewport */}
          <div className="lg:col-span-2 relative h-[420px] bg-[#030712] rounded-2xl border border-cyan-500/30 overflow-hidden shadow-2xl flex items-center justify-center">
            {/* Radar Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f0ff08_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff08_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="absolute inset-0 bg-radial from-transparent via-[#050b14]/80 to-[#030712]" />

            {/* Center Crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
              <div className="w-8 h-8 border border-cyan-400 rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              </div>
              <div className="absolute w-12 h-[1px] bg-cyan-400" />
              <div className="absolute h-12 w-[1px] bg-cyan-400" />
            </div>

            {/* Player Indicator (Center Bottom) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-cyan-950/80 border border-cyan-500/50 px-3 py-1 rounded-full text-[10px] text-cyan-300 font-mono tracking-widest flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" /> YOU (LOCAL SIMULATION)
            </div>

            {/* Render Dummy Enemies with ESP Overlays */}
            {enemies.map((enemy) => {
              if (enemy.isTeam && !config.teamCheck) return null;
              if (enemy.distance > config.maxDistance) return null;

              return (
                <div
                  key={enemy.id}
                  className="absolute transition-all duration-1000 ease-linear pointer-events-none"
                  style={{ left: `${enemy.x}%`, top: `${enemy.y}%` }}
                >
                  {/* ESP Box */}
                  {config.box && (
                    <div className={`absolute -translate-x-1/2 -translate-y-1/2 w-16 h-28 border ${enemy.isTeam ? 'border-emerald-400/80 bg-emerald-950/10' : 'border-cyan-400/85 bg-cyan-950/15'} rounded transition-all shadow-[0_0_10px_rgba(0,240,255,0.2)]`} />
                  )}

                  {/* ESP Skeleton Lines */}
                  {config.skeleton && (
                    <svg className="absolute -translate-x-1/2 -translate-y-1/2 w-16 h-28 overflow-visible">
                      <line x1="32" y1="4" x2="32" y2="24" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="16" y1="12" x2="48" y2="12" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="32" y1="24" x2="20" y2="52" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="32" y1="24" x2="44" y2="52" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="32" y1="24" x2="32" y2="70" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="32" y1="70" x2="22" y2="105" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                      <line x1="32" y1="70" x2="42" y2="105" stroke={enemy.isTeam ? '#34d399' : '#00f0ff'} strokeWidth="1.5" />
                    </svg>
                  )}

                  {/* Snap Line */}
                  {config.line && (
                    <svg className="fixed inset-0 w-full h-full pointer-events-none z-0">
                      <line
                        x1="50%"
                        y1="100%"
                        x2={`${(enemy.x / 100) * 100}%`}
                        y2={`${(enemy.y / 100) * 100}%`}
                        stroke={enemy.isTeam ? 'rgba(52, 211, 153, 0.25)' : 'rgba(0, 240, 255, 0.3)'}
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  )}

                  {/* Info Tag */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center whitespace-nowrap z-10">
                    {config.name && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${enemy.isTeam ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40' : 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/40'}`}>
                        {enemy.name} [{enemy.char}]
                      </span>
                    )}
                    {config.distance && (
                      <span className="text-[9px] font-mono text-slate-300 bg-slate-900/80 px-1 rounded mt-0.5">
                        {enemy.distance}m
                      </span>
                    )}
                  </div>

                  {/* Health Bar */}
                  {config.health && (
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className={`h-full transition-all duration-300 ${
                          (enemy.hp / enemy.maxHp) > 0.5 ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                        style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Quick Status Overlay */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/30 text-[11px] text-cyan-300 font-mono">
              ACTIVE TARGETS: {enemies.length} | SIMULATION: 60 FPS
            </div>
          </div>

          {/* Quick ESP Preset Toggles */}
          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 p-5 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-white font-bold text-base mb-1 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" /> Quick ESP Overlays
              </h3>
              <p className="text-slate-400 text-xs mb-4">Tap to toggle visual layers on the simulation canvas.</p>

              <div className="space-y-3">
                {[
                  { key: 'box', label: 'ESP Box 2D', desc: 'Bounding box around targets' },
                  { key: 'skeleton', label: 'Skeleton Rig', desc: 'Joint & bone wireframe' },
                  { key: 'name', label: 'Name & Character', desc: 'Displays username and hero' },
                  { key: 'health', label: 'Health Bar', desc: 'Live HP status indicator' },
                  { key: 'line', label: 'Snap Lines', desc: 'Directional line to target' },
                  { key: 'teamCheck', label: 'Team Check', desc: 'Include teammates in green' },
                ].map(item => {
                  const active = Boolean(config[item.key as keyof ESPConfig]);
                  return (
                    <div
                      key={item.key}
                      onClick={() => handleToggle(item.key as keyof ESPConfig)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        active ? 'bg-cyan-950/30 border-cyan-500/50 shadow-[0_0_10px_rgba(0,240,255,0.1)]' : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-white">{item.label}</div>
                        <div className="text-[10px] text-slate-400">{item.desc}</div>
                      </div>
                      <div className={`w-9 h-5 rounded-full transition-colors relative p-0.5 ${active ? 'bg-cyan-500 shadow-[0_0_8px_rgba(0,240,255,0.5)]' : 'bg-slate-800'}`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-4' : 'translate-x-0'}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Max Distance Range</span>
                <span className="text-cyan-400 font-mono font-bold">{config.maxDistance}m</span>
              </div>
              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={config.maxDistance}
                onChange={(e) => onChange({ ...config, maxDistance: Number(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      ) : (
        /* Detailed Controls Tab */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'box', title: 'ESP Box 2D', desc: 'Renders precise bounding box frames around dummy entities.' },
            { key: 'skeleton', title: 'Skeleton Wireframe', desc: 'Displays simulated bone structure for precision training.' },
            { key: 'distance', title: 'Distance Meter', desc: 'Calculates live distance in meters from player position.' },
            { key: 'health', title: 'Health Percentage', desc: 'Dynamic health status bar ranging from 0 to 200 HP.' },
            { key: 'name', title: 'Entity Name & Character', desc: 'Shows player tags and chosen character abilities.' },
            { key: 'line', title: 'Snap Distance Lines', desc: 'Traces trajectories from screen bottom to target coordinates.' },
          ].map((item) => {
            const active = Boolean(config[item.key as keyof ESPConfig]);
            return (
              <div
                key={item.key}
                onClick={() => handleToggle(item.key as keyof ESPConfig)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  active ? 'bg-cyan-950/30 border-cyan-500/50 shadow-[0_0_15px_rgba(0,240,255,0.15)]' : 'bg-slate-900/40 border-slate-800'
                }`}
              >
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-xs">{item.desc}</p>
                </div>
                <div className={`w-11 h-6 rounded-full transition-colors relative p-1 ${active ? 'bg-cyan-500 shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'bg-slate-800'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
