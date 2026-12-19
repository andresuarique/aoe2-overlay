import { describe, expect, it } from 'vitest';
import { getCivilizationById } from '@/data/civilizations';
import { SAMPLE_BUILDS } from '@/data/sampleBuilds';
import {
  computeBuildTimeline,
  computeJumpOffset,
  estimateVillagersAtTime,
  formatGameTime,
  getTcEventDuration,
  getTeleprompterState,
  realToGameSeconds,
} from '../index';

const generic = getCivilizationById('generic');
const persians = getCivilizationById('persians');
const malay = getCivilizationById('malay');
const goths = getCivilizationById('goths');
const mayans = getCivilizationById('mayans');
const chinese = getCivilizationById('chinese');

describe('realToGameSeconds', () => {
  it.each([1.0, 1.5, 1.7, 2.0])('scales by %sx', (speed) => {
    expect(realToGameSeconds(100, speed)).toBeCloseTo(100 * speed);
  });
  it('applies positive and negative offsets, clamped at 0', () => {
    expect(realToGameSeconds(10, 2, 5)).toBe(25);
    expect(realToGameSeconds(10, 2, -5)).toBe(15);
    expect(realToGameSeconds(1, 1, -50)).toBe(0);
  });
});

describe('formatGameTime', () => {
  it('formats MM:SS', () => {
    expect(formatGameTime(0)).toBe('00:00');
    expect(formatGameTime(65)).toBe('01:05');
    expect(formatGameTime(750)).toBe('12:30');
    expect(formatGameTime(585.9)).toBe('09:45');
  });
});

describe('civilization modifiers', () => {
  const build = SAMPLE_BUILDS[0];
  const base = computeBuildTimeline(build.steps, generic);

  it('Persians reach every later step strictly earlier than Generic', () => {
    const p = computeBuildTimeline(build.steps, persians);
    for (let i = 1; i < base.length; i++) {
      expect(p[i].startGameSeconds).toBeLessThan(base[i].startGameSeconds);
    }
  });

  it('Persians are faster on every sample build', () => {
    for (const b of SAMPLE_BUILDS) {
      const g = computeBuildTimeline(b.steps, generic);
      const p = computeBuildTimeline(b.steps, persians);
      expect(p[p.length - 1].startGameSeconds).toBeLessThan(g[g.length - 1].startGameSeconds);
    }
  });

  it('Malay reaches Feudal significantly faster', () => {
    const generic130 = getTcEventDuration('feudal_age', generic, 'dark');
    const malayFeudal = getTcEventDuration('feudal_age', malay, 'dark');
    expect(generic130).toBe(130);
    expect(malayFeudal).toBeCloseTo(130 / 1.66);
    expect(generic130 - malayFeudal).toBeGreaterThan(40);
  });

  it('Goths have instant Loom vs 25s', () => {
    expect(getTcEventDuration('loom', goths, 'dark')).toBe(0);
    expect(getTcEventDuration('loom', generic, 'dark')).toBe(25);
  });

  it('Mayans and Chinese produce fewer early villagers', () => {
    const steps = SAMPLE_BUILDS[0].steps.slice(0, 1); // target 6 villagers
    const g = computeBuildTimeline(steps, generic)[0];
    const m = computeBuildTimeline(steps, mayans)[0];
    const c = computeBuildTimeline(steps, chinese)[0];
    // end of the single step = time to produce villagers (min 30s floor applies)
    const gTime = (6 - 3) * 25;
    const mTime = (6 - 4) * 25;
    const cTime = (6 - 6) * 25;
    expect(g.endGameSeconds).toBe(Math.max(30, gTime));
    expect(m.endGameSeconds).toBe(Math.max(30, mTime));
    expect(c.endGameSeconds).toBe(Math.max(30, cTime));
    const two = SAMPLE_BUILDS[0].steps.slice(0, 2);
    const gs = computeBuildTimeline(two, generic)[1].startGameSeconds;
    const ms = computeBuildTimeline(two, mayans)[1].startGameSeconds;
    const cs = computeBuildTimeline(two, chinese)[1].startGameSeconds;
    expect(gs).toBe(75);
    expect(ms).toBe(50);
    expect(cs).toBe(0);
  });

  it('is monotonic and honors manualGameSeconds', () => {
    const steps = [
      { ...SAMPLE_BUILDS[0].steps[0], manualGameSeconds: 100 },
      { ...SAMPLE_BUILDS[0].steps[1], manualGameSeconds: 10 },
    ];
    const t = computeBuildTimeline(steps, generic);
    expect(t[0].startGameSeconds).toBe(100);
    expect(t[1].startGameSeconds).toBe(100);
  });
});

describe('getTeleprompterState', () => {
  const timeline = computeBuildTimeline(SAMPLE_BUILDS[0].steps, generic);
  const mid = timeline[3].startGameSeconds + 1;

  it('(1,1) yields past/current/upcoming', () => {
    const s = getTeleprompterState(timeline, mid, 1, 1, generic);
    expect(s.activeIndex).toBe(3);
    expect(s.items.map((i) => i.role)).toEqual(['past', 'current', 'upcoming']);
    expect(s.items[2].secondsUntilStart).toBeGreaterThan(0);
    expect(s.items[0].secondsUntilStart).toBe(0);
    expect(s.progress).toBeGreaterThan(0);
    expect(s.progress).toBeLessThanOrEqual(1);
  });

  it('(0,2) yields current + 2 upcoming', () => {
    const s = getTeleprompterState(timeline, mid, 0, 2, generic);
    expect(s.items.map((i) => i.role)).toEqual(['current', 'upcoming', 'upcoming']);
  });

  it('(2,1) yields 2 past, current, upcoming', () => {
    const s = getTeleprompterState(timeline, mid, 2, 1, generic);
    expect(s.items.map((i) => i.role)).toEqual(['past', 'past', 'current', 'upcoming']);
  });

  it('clamps at boundaries and negative counts', () => {
    const first = getTeleprompterState(timeline, 0, 2, 1, generic);
    expect(first.activeIndex).toBe(0);
    expect(first.items.map((i) => i.role)).toEqual(['current', 'upcoming']);
    const last = getTeleprompterState(timeline, 99999, 1, 3, generic);
    expect(last.activeIndex).toBe(timeline.length - 1);
    expect(last.items.map((i) => i.role)).toEqual(['past', 'current']);
    expect(last.progress).toBe(1);
    const neg = getTeleprompterState(timeline, mid, -3, -1, generic);
    expect(neg.items.map((i) => i.role)).toEqual(['current']);
  });

  it('estimates villagers with interpolation and minimum', () => {
    expect(estimateVillagersAtTime(0, timeline, generic)).toBe(3);
    const half = estimateVillagersAtTime(timeline[0].endGameSeconds / 2, timeline, generic);
    expect(half).toBeGreaterThan(3);
    expect(half).toBeLessThan(6);
    expect(estimateVillagersAtTime(99999, timeline, generic)).toBe(19);
  });
});

describe('computeJumpOffset', () => {
  const timeline = computeBuildTimeline(SAMPLE_BUILDS[2].steps, generic);
  it('lands exactly on any target step', () => {
    for (let i = 0; i < timeline.length; i++) {
      const offset = computeJumpOffset(i, timeline, 123.4, 1.7);
      expect(realToGameSeconds(123.4, 1.7, offset)).toBeCloseTo(timeline[i].startGameSeconds);
    }
  });
});
