import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  DEFAULT_SETTINGS,
  type HotkeyBindings,
  type Locale,
  type OverlayLayout,
  type OverlaySettings,
} from '@/types';

interface SettingsState extends OverlaySettings {
  setLocale: (locale: Locale) => void;
  setPrevStepsCount: (count: number) => void;
  setNextStepsCount: (count: number) => void;
  setGameSpeed: (speed: number) => void;
  setLayout: (layout: OverlayLayout) => void;
  setOpacity: (opacity: number) => void;
  setScale: (scale: number) => void;
  setShowResourceBar: (show: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setCompactMode: (compact: boolean) => void;
  setHotkey: (key: keyof HotkeyBindings, shortcut: string) => void;
  resetSettings: () => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setLocale: (locale) => set({ locale }),
      setPrevStepsCount: (count) => set({ prevStepsCount: clamp(Math.round(count), 0, 5) }),
      setNextStepsCount: (count) => set({ nextStepsCount: clamp(Math.round(count), 0, 5) }),
      setGameSpeed: (speed) =>
        set({ gameSpeed: clamp(Math.round((Number(speed) || DEFAULT_SETTINGS.gameSpeed) * 100) / 100, 0.5, 4.0) }),
      setLayout: (layout) => set({ layout }),
      setOpacity: (opacity) => set({ opacity: clamp(opacity, 0.25, 1.0) }),
      setScale: (scale) => set({ scale: clamp(Math.round(scale * 100) / 100, 0.7, 1.4) }),
      setShowResourceBar: (showResourceBar) => set({ showResourceBar }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setCompactMode: (compactMode) => set({ compactMode }),
      setHotkey: (key, shortcut) =>
        set((state) => ({
          hotkeys: { ...state.hotkeys, [key]: shortcut },
        })),
      resetSettings: () => set({ ...DEFAULT_SETTINGS }),
    }),
    {
      name: 'aoe2-overlay-settings-v1',
      version: 2,
      migrate: (persistedState, version) => {
        const state = persistedState as Partial<OverlaySettings> | undefined;
        if (!state) return state;
        if (version < 2 && state.gameSpeed === 1.7) {
          return { ...state, gameSpeed: DEFAULT_SETTINGS.gameSpeed };
        }
        return state;
      },
    },
  ),
);
