import type { Age } from './buildOrder';

export interface CivilizationUniqueUnit {
  name: string;
  role: string;
}

export interface CivilizationProfile {
  id: string;
  name: string;
  iconSrc?: string;
  /** Starting villager count (Standard: 3, Mayans: 4, Chinese: 6) */
  startingVillagers: number;
  /** Town Center work rate multiplier by age (Persians: 1.05 / 1.10 / 1.15 / 1.20) */
  tcWorkRate: Record<Age, number>;
  /** Multiplier for age-up research speed (Malay: 1.66) */
  ageUpSpeedMultiplier: number;
  /** Whether Loom completes instantaneously (Goths: true) */
  instantLoom?: boolean;
  /** Optional reference metadata for Phase 3 quick civ panel */
  specialty?: string;
  bonuses?: string[];
  uniqueUnits?: CivilizationUniqueUnit[];
  strongAgainst?: string[];
  counters?: string[];
}
