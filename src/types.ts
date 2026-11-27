export interface SensitivitySettings {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
  dpi: number;
  smoothness: number;
}

export interface ESPConfig {
  box: boolean;
  skeleton: boolean;
  distance: boolean;
  health: boolean;
  name: boolean;
  line: boolean;
  maxDistance: number;
  teamCheck: boolean;
}

export interface AimLockConfig {
  enabled: boolean;
  fovSize: number;
  smoothSpeed: number;
  targetBone: 'Head' | 'Chest' | 'Neck' | 'Nearest';
  recoilControl: boolean;
  autoFire: boolean;
}

export interface AimbotConfig {
  enabled: boolean;
  prediction: boolean;
  fov: number;
  maxRange: number;
  targetPriority: 'Closest' | 'Low HP' | 'Crosshair';
}

export interface HUDConfig {
  layoutType: '2-finger' | '3-finger' | '4-finger' | 'custom';
  buttonOpacity: number;
  buttonSize: number;
  fireButtonPos: { x: number; y: number };
  glooWallPos: { x: number; y: number };
  jumpPos: { x: number; y: number };
  crouchPos: { x: number; y: number };
}

export interface AppSettings {
  soundEnabled: boolean;
  themeAccent: 'cyan' | 'purple' | 'emerald' | 'orange';
  floatingOpacity: number;
  hapticFeedback: boolean;
  fpsDisplay: boolean;
  deviceFrame: boolean;
}
