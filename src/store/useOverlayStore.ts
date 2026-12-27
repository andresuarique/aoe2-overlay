import { create } from 'zustand';
import { computeJumpOffset } from '@/engine';
import type { ComputedStep } from '@/types';

interface OverlayRuntimeState {
  isRunning: boolean;
  gameElapsedSeconds: number;
  manualOffsetSeconds: number;
  selectedCivId: string;
  isLocked: boolean;
  isVisible: boolean;
  setRunning: (running: boolean) => void;
  toggleRunning: () => void;
  tick: (deltaRealSeconds: number, gameSpeed: number) => void;
  resetTimer: () => void;
  nudgeGameSeconds: (deltaGameSeconds: number) => void;
  jumpToStep: (targetIndex: number, computedSteps: ComputedStep[]) => void;
  setSelectedCivId: (civId: string) => void;
  toggleLocked: () => void;
  setLocked: (locked: boolean) => void;
  toggleVisible: () => void;
}

export const useOverlayStore = create<OverlayRuntimeState>((set, get) => ({
  isRunning: false,
  gameElapsedSeconds: 0,
  manualOffsetSeconds: 0,
  selectedCivId: 'generic',
  isLocked: false,
  isVisible: true,
  setRunning: (isRunning) => set({ isRunning }),
  toggleRunning: () => set((state) => ({ isRunning: !state.isRunning })),
  tick: (deltaRealSeconds, gameSpeed) => {
    if (!get().isRunning || deltaRealSeconds <= 0) return;
    set((state) => ({
      gameElapsedSeconds: state.gameElapsedSeconds + deltaRealSeconds * gameSpeed,
    }));
  },
  resetTimer: () => set({ isRunning: false, gameElapsedSeconds: 0, manualOffsetSeconds: 0 }),
  nudgeGameSeconds: (deltaGameSeconds) =>
    set((state) => ({ manualOffsetSeconds: state.manualOffsetSeconds + deltaGameSeconds })),
  jumpToStep: (targetIndex, computedSteps) => {
    if (computedSteps.length === 0) return;
    const clampedIndex = Math.max(0, Math.min(computedSteps.length - 1, targetIndex));
    const offset = computeJumpOffset(clampedIndex, computedSteps, get().gameElapsedSeconds, 1);
    set({ manualOffsetSeconds: offset });
  },
  setSelectedCivId: (selectedCivId) => set({ selectedCivId }),
  toggleLocked: () => set((state) => ({ isLocked: !state.isLocked })),
  setLocked: (isLocked) => set({ isLocked }),
  toggleVisible: () => set((state) => ({ isVisible: !state.isVisible })),
}));
