import type { Age, CivilizationProfile, ComputedStep, TcEvent } from '@/types';

export const BASE_VILLAGER_SECONDS = 25;
export const BASE_LOOM_SECONDS = 25;
export const AGE_UP_BASE_SECONDS: Record<'feudal_age' | 'castle_age' | 'imperial_age', number> = {
  feudal_age: 130,
  castle_age: 160,
  imperial_age: 190,
};

/** Converts real elapsed seconds into game seconds (never negative). */
export function realToGameSeconds(
  realElapsedSeconds: number,
  gameSpeed: number,
  manualOffsetSeconds?: number,
): number {
  return Math.max(0, realElapsedSeconds * gameSpeed + (manualOffsetSeconds ?? 0));
}

/** Formats game seconds as MM:SS. */
export function formatGameTime(gameSeconds: number): string {
  const total = Math.max(0, Math.floor(gameSeconds));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getVillagerDuration(civ: CivilizationProfile, age: Age): number {
  return BASE_VILLAGER_SECONDS / (civ.tcWorkRate[age] || 1);
}

export function getTcEventDuration(event: TcEvent, civ: CivilizationProfile, age: Age): number {
  const ageUpMult = civ.ageUpSpeedMultiplier || 1;
  switch (event) {
    case 'loom':
      return civ.instantLoom ? 0 : BASE_LOOM_SECONDS / (civ.tcWorkRate[age] || 1);
    case 'feudal_age':
      return AGE_UP_BASE_SECONDS.feudal_age / ((civ.tcWorkRate.dark || 1) * ageUpMult);
    case 'castle_age':
      return AGE_UP_BASE_SECONDS.castle_age / ((civ.tcWorkRate.feudal || 1) * ageUpMult);
    case 'imperial_age':
      return AGE_UP_BASE_SECONDS.imperial_age / ((civ.tcWorkRate.castle || 1) * ageUpMult);
  }
}

/**
 * Estimates the villager count at a given game time, interpolating linearly
 * across each step (from the previous step's count to this step's count).
 */
export function estimateVillagersAtTime(
  gameSeconds: number,
  computedSteps: ComputedStep[],
  civ: CivilizationProfile,
): number {
  let prevCount = civ.startingVillagers;
  for (const computed of computedSteps) {
    const { startGameSeconds: start, endGameSeconds: end, estimatedVillagers: count } = computed;
    if (gameSeconds < start) return Math.max(civ.startingVillagers, prevCount);
    if (gameSeconds < end) {
      const span = end - start;
      const t = span > 0 ? (gameSeconds - start) / span : 1;
      return Math.max(civ.startingVillagers, prevCount + (count - prevCount) * t);
    }
    prevCount = count;
  }
  return Math.max(civ.startingVillagers, prevCount);
}
