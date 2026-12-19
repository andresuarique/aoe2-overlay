import { useEffect, useRef } from 'react';
import { getCivilizationById } from '@/data';
import { getTeleprompterState, realToGameSeconds } from '@/engine';
import { useOverlayStore, useSettingsStore } from '@/store';
import type { ComputedStep } from '@/types';
import { setNativeClickThrough } from './nativeBridge';

const IGNORED_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function normalizeShortcut(event: KeyboardEvent): string {
  const parts: string[] = [];
  if (event.ctrlKey) parts.push('Ctrl');
  if (event.altKey) parts.push('Alt');
  if (event.shiftKey) parts.push('Shift');
  if (event.metaKey) parts.push('Meta');
  const key = event.key === ' ' ? 'Space' : event.key.length === 1 ? event.key.toUpperCase() : event.key;
  if (!['Control', 'Alt', 'Shift', 'Meta'].includes(key)) parts.push(key);
  return parts.join('+');
}

export function useOverlayHotkeys(computedSteps: ComputedStep[]): void {
  const stepsRef = useRef(computedSteps);
  stepsRef.current = computedSteps;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && IGNORED_TAGS.has(target.tagName)) return;

      const { hotkeys, gameSpeed } = useSettingsStore.getState();
      const shortcut = normalizeShortcut(event);
      const action = (Object.keys(hotkeys) as (keyof typeof hotkeys)[]).find(
        (key) => hotkeys[key] === shortcut,
      );
      if (!action) return;

      const overlay = useOverlayStore.getState();
      const steps = stepsRef.current;
      const activeIndex = () =>
        getTeleprompterState(
          steps,
          realToGameSeconds(overlay.realElapsedSeconds, gameSpeed, overlay.manualOffsetSeconds),
          0,
          0,
          getCivilizationById(overlay.selectedCivId),
        ).activeIndex;

      switch (action) {
        case 'toggleTimer':
          overlay.toggleRunning();
          break;
        case 'nextStep':
          overlay.jumpToStep(activeIndex() + 1, steps, gameSpeed);
          break;
        case 'prevStep':
          overlay.jumpToStep(activeIndex() - 1, steps, gameSpeed);
          break;
        case 'nudgeForward':
          overlay.nudgeGameSeconds(5);
          break;
        case 'nudgeBackward':
          overlay.nudgeGameSeconds(-5);
          break;
        case 'toggleLock': {
          const nextLocked = !overlay.isLocked;
          overlay.toggleLocked();
          void setNativeClickThrough(nextLocked);
          break;
        }
        case 'toggleVisibility':
          overlay.toggleVisible();
          break;
        default:
          return;
      }
      event.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
