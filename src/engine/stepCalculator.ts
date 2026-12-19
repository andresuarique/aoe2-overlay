import type { Age, BuildStep, CivilizationProfile, ComputedStep } from '@/types';
import { getTcEventDuration, getVillagerDuration } from './timerEngine';

const TC_EVENT_AGE: Partial<Record<string, Age>> = {
  feudal_age: 'feudal',
  castle_age: 'castle',
  imperial_age: 'imperial',
};

/** Walks the build sequentially and derives start/end game timestamps per step. */
export function computeBuildTimeline(
  steps: BuildStep[],
  civ: CivilizationProfile,
): ComputedStep[] {
  let currentGameSeconds = 0;
  let currentVillagers = civ.startingVillagers;
  let currentAge: Age = 'dark';
  let prevStart = 0;

  const computed: ComputedStep[] = [];

  steps.forEach((step, index) => {
    for (const event of step.tcEvents ?? []) {
      currentGameSeconds += getTcEventDuration(event, civ, currentAge);
      const nextAge = TC_EVENT_AGE[event];
      if (nextAge) currentAge = nextAge;
    }

    const startGameSeconds = Math.max(prevStart, step.manualGameSeconds ?? currentGameSeconds);
    prevStart = startGameSeconds;

    if (step.targetVillagers !== undefined && step.targetVillagers > currentVillagers) {
      currentGameSeconds +=
        (step.targetVillagers - currentVillagers) * getVillagerDuration(civ, step.age);
      currentVillagers = step.targetVillagers;
    }
    currentAge = step.age;

    computed.push({
      step,
      index,
      startGameSeconds,
      endGameSeconds: startGameSeconds,
      estimatedVillagers: step.targetVillagers ?? currentVillagers,
    });
  });

  for (let i = 0; i < computed.length; i++) {
    const current = computed[i];
    current.endGameSeconds =
      i < computed.length - 1
        ? computed[i + 1].startGameSeconds
        : Math.max(current.startGameSeconds + 30, currentGameSeconds);
  }

  return computed;
}
