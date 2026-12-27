export type OverlayLayout = 'vertical-teleprompter' | 'compact-bar' | 'minimal-card';

export type Locale = 'en' | 'es' | 'fr' | 'de';

export interface HotkeyBindings {
  toggleTimer: string;
  nextStep: string;
  prevStep: string;
  nudgeForward: string;
  nudgeBackward: string;
  toggleLock: string;
  toggleVisibility: string;
  toggleCivPanel: string;
}

export interface OverlaySettings {
  locale: Locale;
  prevStepsCount: number;
  nextStepsCount: number;
  gameSpeed: number;
  layout: OverlayLayout;
  opacity: number;
  scale: number;
  showResourceBar: boolean;
  soundEnabled: boolean;
  compactMode: boolean;
  hotkeys: HotkeyBindings;
}

export const GAME_SPEED_PRESETS = [
  { label: 'Slow (1.0x)', value: 1.0 },
  { label: 'Casual (1.5x)', value: 1.5 },
  { label: 'Normal / DE Real (1.66x)', value: 1.66 },
  { label: 'Normal / Nominal (1.7x)', value: 1.7 },
  { label: 'Fast (2.0x)', value: 2.0 },
] as const;

export function formatGameSpeed(speed: number): string {
  const rounded = Math.round(speed * 100) / 100;
  return `${Number.isInteger(rounded * 10) ? rounded.toFixed(1) : rounded.toFixed(2)}x`;
}

export const DEFAULT_SETTINGS: OverlaySettings = {
  locale: 'en',
  prevStepsCount: 1,
  nextStepsCount: 1,
  gameSpeed: 1.66,
  layout: 'vertical-teleprompter',
  opacity: 0.88,
  scale: 1.0,
  showResourceBar: true,
  soundEnabled: true,
  compactMode: false,
  hotkeys: {
    toggleTimer: 'Alt+Space',
    nextStep: 'Alt+ArrowRight',
    prevStep: 'Alt+ArrowLeft',
    nudgeForward: 'Alt+ArrowUp',
    nudgeBackward: 'Alt+ArrowDown',
    toggleLock: 'Alt+L',
    toggleVisibility: 'Alt+H',
    toggleCivPanel: 'Alt+C',
  },
};
