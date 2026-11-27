/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SensitivitySettings, ESPConfig, AimLockConfig, AimbotConfig, HUDConfig, AppSettings } from './types';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ESPModal } from './components/ESPModal';
import { AimLockModal } from './components/AimLockModal';
import { AimbotModal } from './components/AimbotModal';
import { SensitivityPanel } from './components/SensitivityPanel';
import { HUDPanel } from './components/HUDPanel';
import { PracticeArena } from './components/PracticeArena';
import { SettingsPanel } from './components/SettingsPanel';
import { AndroidProjectExport } from './components/AndroidProjectExport';
import { FloatingOverlay } from './components/FloatingOverlay';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Load from localStorage or defaults
  const [sensitivity, setSensitivity] = useState<SensitivitySettings>(() => {
    const saved = localStorage.getItem('ff_sensitivity');
    return saved ? JSON.parse(saved) : {
      general: 98,
      redDot: 95,
      scope2x: 92,
      scope4x: 90,
      sniperScope: 60,
      freeLook: 80,
      dpi: 500,
      smoothness: 85,
    };
  });

  const [espConfig, setEspConfig] = useState<ESPConfig>(() => {
    const saved = localStorage.getItem('ff_esp');
    return saved ? JSON.parse(saved) : {
      box: true,
      skeleton: true,
      distance: true,
      health: true,
      name: true,
      line: true,
      maxDistance: 150,
      teamCheck: false,
    };
  });

  const [aimLockConfig, setAimLockConfig] = useState<AimLockConfig>(() => {
    const saved = localStorage.getItem('ff_aimlock');
    return saved ? JSON.parse(saved) : {
      enabled: true,
      fovSize: 60,
      smoothSpeed: 75,
      targetBone: 'Head',
      recoilControl: true,
      autoFire: false,
    };
  });

  const [aimbotConfig, setAimbotConfig] = useState<AimbotConfig>(() => {
    const saved = localStorage.getItem('ff_aimbot');
    return saved ? JSON.parse(saved) : {
      enabled: false,
      prediction: true,
      fov: 45,
      maxRange: 120,
      targetPriority: 'Closest',
    };
  });

  const [hudConfig, setHudConfig] = useState<HUDConfig>(() => {
    const saved = localStorage.getItem('ff_hud');
    return saved ? JSON.parse(saved) : {
      layoutType: '3-finger',
      buttonOpacity: 85,
      buttonSize: 90,
      fireButtonPos: { x: 80, y: 50 },
      glooWallPos: { x: 70, y: 70 },
      jumpPos: { x: 85, y: 80 },
      crouchPos: { x: 20, y: 70 },
    };
  });

  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('ff_settings');
    return saved ? JSON.parse(saved) : {
      soundEnabled: true,
      themeAccent: 'cyan',
      floatingOpacity: 90,
      hapticFeedback: true,
      fpsDisplay: true,
      deviceFrame: true,
    };
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('ff_sensitivity', JSON.stringify(sensitivity));
  }, [sensitivity]);

  useEffect(() => {
    localStorage.setItem('ff_esp', JSON.stringify(espConfig));
  }, [espConfig]);

  useEffect(() => {
    localStorage.setItem('ff_aimlock', JSON.stringify(aimLockConfig));
  }, [aimLockConfig]);

  useEffect(() => {
    localStorage.setItem('ff_aimbot', JSON.stringify(aimbotConfig));
  }, [aimbotConfig]);

  useEffect(() => {
    localStorage.setItem('ff_hud', JSON.stringify(hudConfig));
  }, [hudConfig]);

  useEffect(() => {
    localStorage.setItem('ff_settings', JSON.stringify(appSettings));
  }, [appSettings]);

  const handleResetDefaults = () => {
    setSensitivity({ general: 98, redDot: 95, scope2x: 92, scope4x: 90, sniperScope: 60, freeLook: 80, dpi: 500, smoothness: 85 });
    setEspConfig({ box: true, skeleton: true, distance: true, health: true, name: true, line: true, maxDistance: 150, teamCheck: false });
    setAimLockConfig({ enabled: true, fovSize: 60, smoothSpeed: 75, targetBone: 'Head', recoilControl: true, autoFire: false });
    setAimbotConfig({ enabled: false, prediction: true, fov: 45, maxRange: 120, targetPriority: 'Closest' });
    setHudConfig({ layoutType: '3-finger', buttonOpacity: 85, buttonSize: 90, fireButtonPos: { x: 80, y: 50 }, glooWallPos: { x: 70, y: 70 }, jumpPos: { x: 85, y: 80 }, crouchPos: { x: 20, y: 70 } });
    setAppSettings({ soundEnabled: true, themeAccent: 'cyan', floatingOpacity: 90, hapticFeedback: true, fpsDisplay: true, deviceFrame: true });
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        soundEnabled={appSettings.soundEnabled}
        onToggleSound={() => setAppSettings(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
        deviceFrame={appSettings.deviceFrame}
        onToggleFrame={() => setAppSettings(prev => ({ ...prev, deviceFrame: !prev.deviceFrame }))}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 flex flex-col justify-center">
        {appSettings.deviceFrame ? (
          /* Android Phone Frame Wrapper */
          <div className="mx-auto w-full max-w-4xl bg-slate-900/90 rounded-[40px] border-4 border-cyan-500/40 p-4 md:p-8 shadow-[0_0_50px_rgba(0,240,255,0.25)] relative overflow-hidden">
            {/* Phone Notch Speaker */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-950 rounded-full border border-cyan-500/30 flex items-center justify-center">
              <div className="w-12 h-1.5 bg-slate-800 rounded-full" />
            </div>

            <div className="pt-6 pb-2">
              {activeTab === 'dashboard' && <Dashboard onNavigate={setActiveTab} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'esp' && <ESPModal config={espConfig} onChange={setEspConfig} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'aimlock' && <AimLockModal config={aimLockConfig} onChange={setAimLockConfig} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'aimbot' && <AimbotModal config={aimbotConfig} onChange={setAimbotConfig} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'sensitivity' && <SensitivityPanel settings={sensitivity} onChange={setSensitivity} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'hud' && <HUDPanel config={hudConfig} onChange={setHudConfig} soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'practice' && <PracticeArena soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'android' && <AndroidProjectExport soundEnabled={appSettings.soundEnabled} />}
              {activeTab === 'settings' && <SettingsPanel settings={appSettings} onChange={setAppSettings} onReset={handleResetDefaults} />}
            </div>
          </div>
        ) : (
          /* Full Screen View */
          <div className="w-full">
            {activeTab === 'dashboard' && <Dashboard onNavigate={setActiveTab} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'esp' && <ESPModal config={espConfig} onChange={setEspConfig} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'aimlock' && <AimLockModal config={aimLockConfig} onChange={setAimLockConfig} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'aimbot' && <AimbotModal config={aimbotConfig} onChange={setAimbotConfig} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'sensitivity' && <SensitivityPanel settings={sensitivity} onChange={setSensitivity} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'hud' && <HUDPanel config={hudConfig} onChange={setHudConfig} soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'practice' && <PracticeArena soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'android' && <AndroidProjectExport soundEnabled={appSettings.soundEnabled} />}
            {activeTab === 'settings' && <SettingsPanel settings={appSettings} onChange={setAppSettings} onReset={handleResetDefaults} />}
          </div>
        )}
      </main>

      {/* Floating Mod Menu Overlay Widget */}
      <FloatingOverlay onNavigate={setActiveTab} soundEnabled={appSettings.soundEnabled} />

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-slate-500 font-mono border-t border-cyan-500/10">
        FF Gaming Panel • Standalone Android Control Center & Practice Simulator
      </footer>
    </div>
  );
}
