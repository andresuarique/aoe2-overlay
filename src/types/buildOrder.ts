export type Age = 'dark' | 'feudal' | 'castle' | 'imperial';

export type TcEvent = 'loom' | 'feudal_age' | 'castle_age' | 'imperial_age';

export interface ResourceDistribution {
  food?: number;
  wood?: number;
  gold?: number;
  stone?: number;
  builders?: number;
}

export interface BuildStep {
  id: string;
  age: Age;
  /** Short instruction supporting icon tokens like @food, @wood, @villager */
  instruction: string;
  /** Optional secondary tip */
  note?: string;
  /** Target villager distribution when this step completes */
  resources: ResourceDistribution;
  /** Target cumulative villager count (engine derives game timestamp) */
  targetVillagers?: number;
  /** Extra Town Center researches/events occurring before this step starts */
  tcEvents?: TcEvent[];
  /** Explicit override in game seconds */
  manualGameSeconds?: number;
}

export interface BuildOrder {
  id: string;
  name: string;
  description?: string;
  author?: string;
  recommendedCivId: string;
  tags: string[];
  steps: BuildStep[];
  updatedAt: string;
}

export interface ComputedStep {
  step: BuildStep;
  index: number;
  startGameSeconds: number;
  endGameSeconds: number;
  estimatedVillagers: number;
}
