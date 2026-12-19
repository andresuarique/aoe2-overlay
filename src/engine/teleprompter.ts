import type { CivilizationProfile, ComputedStep } from '@/types';
import { estimateVillagersAtTime } from './timerEngine';

export type StepRole = 'past' | 'current' | 'upcoming';

export interface TeleprompterItem {
  computed: ComputedStep;
  role: StepRole;
  secondsUntilStart: number;
}

export interface TeleprompterState {
  activeIndex: number;
  progress: number;
  items: TeleprompterItem[];
  estimatedVillagers: number;
}

export function getActiveStepIndex(computedSteps: ComputedStep[], gameSeconds: number): number {
  let active = 0;
  for (let i = 0; i < computedSteps.length; i++) {
    if (computedSteps[i].startGameSeconds <= gameSeconds) active = i;
    else break;
  }
  return Math.min(Math.max(0, active), Math.max(0, computedSteps.length - 1));
}

export function getTeleprompterState(
  computedSteps: ComputedStep[],
  gameSeconds: number,
  prevStepsCount: number,
  nextStepsCount: number,
  civ: CivilizationProfile,
): TeleprompterState {
  const estimatedVillagers = estimateVillagersAtTime(gameSeconds, computedSteps, civ);
  if (computedSteps.length === 0) {
    return { activeIndex: 0, progress: 0, items: [], estimatedVillagers };
  }

  const prev = Math.max(0, prevStepsCount);
  const next = Math.max(0, nextStepsCount);
  const len = computedSteps.length;
  const activeIndex = getActiveStepIndex(computedSteps, gameSeconds);
  const active = computedSteps[activeIndex];
  const span = active.endGameSeconds - active.startGameSeconds;
  const progress =
    span > 0 ? Math.min(1, Math.max(0, (gameSeconds - active.startGameSeconds) / span)) : 0;

  const from = Math.max(0, activeIndex - prev);
  const to = Math.min(len - 1, activeIndex + next);
  const items: TeleprompterItem[] = [];
  for (let i = from; i <= to; i++) {
    const computed = computedSteps[i];
    items.push({
      computed,
      role: i < activeIndex ? 'past' : i === activeIndex ? 'current' : 'upcoming',
      secondsUntilStart: Math.max(0, computed.startGameSeconds - gameSeconds),
    });
  }

  return { activeIndex, progress, items, estimatedVillagers };
}

/** Returns the manual offset so the clock lands exactly on the target step's start. */
export function computeJumpOffset(
  targetStepIndex: number,
  computedSteps: ComputedStep[],
  realElapsedSeconds: number,
  gameSpeed: number,
): number {
  if (computedSteps.length === 0) return 0;
  const idx = Math.min(Math.max(0, targetStepIndex), computedSteps.length - 1);
  return computedSteps[idx].startGameSeconds - realElapsedSeconds * gameSpeed;
}
