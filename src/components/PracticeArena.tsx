import React, { useState, useEffect } from 'react';
import { soundManager } from '../utils/audio';
import { Target, Trophy, Play, RotateCcw, Timer, Award } from 'lucide-react';

interface PracticeArenaProps {
  soundEnabled: boolean;
}

interface TargetItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({ soundEnabled }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [targets, setTargets] = useState<TargetItem[]>([]);
  const [highScore, setHighScore] = useState(18);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      soundManager.playSuccess(soundEnabled);
      if (score > highScore) {
        setHighScore(score);
      }
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score, highScore, soundEnabled]);

  // Spawn targets periodically when playing
  useEffect(() => {
    let spawnInterval: NodeJS.Timeout;
    if (isPlaying) {
      spawnInterval = setInterval(() => {
        if (targets.length < 4) {
          const newTarget: TargetItem = {
            id: Date.now() + Math.random(),
            x: Math.floor(Math.random() * 80) + 10,
            y: Math.floor(Math.random() * 70) + 15,
            size: Math.floor(Math.random() * 20) + 40,
          };
          setTargets(prev => [...prev, newTarget]);
        }
      }, 800);
    }
    return () => clearInterval(spawnInterval);
  }, [isPlaying, targets.length]);

  const startGame = () => {
    soundManager.playClick(soundEnabled);
    setScore(0);
    setTimeLeft(30);
    setTargets([
      { id: 1, x: 30, y: 40, size: 50 },
      { id: 2, x: 70, y: 60, size: 45 },
    ]);
    setIsPlaying(true);
  };

  const hitTarget = (id: number) => {
    soundManager.playClick(soundEnabled);
    setScore(prev => prev + 1);
    setTargets(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 p-6 border border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <Trophy className="w-4 h-4" /> Standalone Reflex Training Game
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide">
              Target Practice Arena
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Tap or click appearing dummy targets as fast as possible to test your reaction speed and aim precision.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-slate-900/80 px-4 py-2.5 rounded-xl border border-cyan-500/20">
            <div className="text-center">
              <span className="text-[10px] text-slate-400 block font-mono">HIGH SCORE</span>
              <span className="text-cyan-400 font-bold text-base font-mono">{highScore}</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-800" />
            <div className="text-center">
              <span className="text-[10px] text-slate-400 block font-mono">CURRENT</span>
              <span className="text-white font-bold text-base font-mono">{score}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Arena Canvas */}
      <div className="bg-[#030712] rounded-2xl border border-cyan-500/30 p-6 relative h-[420px] overflow-hidden shadow-2xl flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/20 via-[#030712] to-[#030712]" />

        {!isPlaying && timeLeft === 30 && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/25 border border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]">
              <Target className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-black text-white tracking-wide">Ready for Target Practice?</h3>
            <p className="text-slate-400 text-xs text-center max-w-sm">
              You will have 30 seconds to tap as many glowing dummy targets as possible.
            </p>
            <button
              onClick={startGame}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all"
            >
              <Play className="w-4 h-4 fill-current" /> START 30S DRILL
            </button>
          </div>
        )}

        {!isPlaying && timeLeft === 0 && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm z-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/25 border border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]">
              <Award className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-black text-white tracking-wide">Drill Complete!</h3>
            <div className="text-center">
              <span className="text-xs text-slate-400 block font-mono">YOUR SCORE</span>
              <span className="text-4xl font-black text-cyan-400 font-mono">{score}</span>
            </div>
            <button
              onClick={startGame}
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all"
            >
              <RotateCcw className="w-4 h-4" /> TRY AGAIN
            </button>
          </div>
        )}

        {/* Timer Bar */}
        <div className="absolute top-4 left-6 right-6 flex items-center justify-between text-xs text-slate-300 font-mono z-10">
          <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Timer className="w-4 h-4 text-cyan-400 animate-spin-slow" /> TIME LEFT: {timeLeft}s
          </div>
          <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            SCORE: <span className="text-cyan-400 font-bold">{score}</span>
          </div>
        </div>

        {/* Active Targets */}
        {isPlaying && targets.map(t => (
          <button
            key={t.id}
            onClick={() => hitTarget(t.id)}
            style={{ left: `${t.x}%`, top: `${t.y}%`, width: `${t.size}px`, height: `${t.size}px` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.6)] flex items-center justify-center hover:scale-110 transition-transform active:scale-90 cursor-pointer animate-pulse"
          >
            <div className="w-3 h-3 rounded-full bg-cyan-400" />
          </button>
        ))}
      </div>
    </div>
  );
};
