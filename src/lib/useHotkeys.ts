import { useEffect, useRef } from 'react';
import { getCivilizationById } from '@/data';
import { getTeleprompterState, realToGameSeconds } from '@/engine';
import { useOverlayStore, useSettingsStore } from '@/store';
import type { ComputedStep, HotkeyBindings } from '@/types';
import { isTauriRuntime, setNativeClickThrough } from './nativeBridge';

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

function dispatchHotkeyAction(action: keyof HotkeyBindings, steps: ComputedStep[]): boolean {
  const { gameSpeed } = useSettingsStore.getState();
  const overlay = useOverlayStore.getState();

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
      return true;
    case 'nextStep':
      overlay.jumpToStep(activeIndex() + 1, steps, gameSpeed);
      return true;
    case 'prevStep':
      overlay.jumpToStep(activeIndex() - 1, steps, gameSpeed);
      return true;
    case 'nudgeForward':
      overlay.nudgeGameSeconds(5);
      return true;
    case 'nudgeBackward':
      overlay.nudgeGameSeconds(-5);
      return true;
    case 'toggleLock': {
      const nextLocked = !overlay.isLocked;
      overlay.toggleLocked();
      void setNativeClickThrough(nextLocked);
      return true;
    }
    case 'toggleVisibility':
      overlay.toggleVisible();
      return true;
    default:
      return false;
  }
}

export function useOverlayHotkeys(computedSteps: ComputedStep[]): void {
  const stepsRef = useRef(computedSteps);
  stepsRef.current = computedSteps;

  useEffect(() => {
    // In native Tauri runtime, OS-wide global shortcuts emit 'overlay-hotkey' events
    if (isTauriRuntime()) {
      let unlisten: (() => void) | undefined;
      let disposed = false;

      void import('@tauri-apps/api/event')
        .then(({ listen }) =>
          listen<string>('overlay-hotkey', (event) => {
            dispatchHotkeyAction(event.payload as keyof HotkeyBindings, stepsRef.current);
          }),
        )
        .then((fn) => {
          if (disposed) fn();
          else unlisten = fn;
        })
        .catch(() => {});

      return () => {
        disposed = true;
        unlisten?.();
      };
    }

    // Browser fallback when running outside Tauri
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && IGNORED_TAGS.has(target.tagName)) return;

      const { hotkeys } = useSettingsStore.getState();
      const shortcut = normalizeShortcut(event);
      const action = (Object.keys(hotkeys) as (keyof HotkeyBindings)[]).find(
        (key) => hotkeys[key] === shortcut,
      );
      if (!action) return;

      if (dispatchHotkeyAction(action, stepsRef.current)) {
        event.preventDefault();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
