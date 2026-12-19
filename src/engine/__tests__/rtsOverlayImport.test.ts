import { describe, expect, it } from 'vitest';
import { importBuildOrderJson } from '../rtsOverlayImport';

describe('importBuildOrderJson', () => {
  it('imports RTS_Overlay AoE2 JSON format', () => {
    const sample = JSON.stringify({
      name: 'Franks Scouts',
      civilization: 'Persians',
      author: 'Crafty',
      build_order: [
        {
          villager_count: 6,
          age: 1,
          resources: { food: 6, wood: 0, gold: 0, stone: 0 },
          notes: ['Send 6 to @resource/food.png@ sheep', 'Build 2 houses'],
        },
        {
          villager_count: 19,
          age: 2,
          time: '09:15',
          resources: { food: 9, wood: 10 },
          notes: ['Drop Stable'],
        },
      ],
    });

    const result = importBuildOrderJson(sample);
    expect(result.name).toBe('Franks Scouts');
    expect(result.recommendedCivId).toBe('persians');
    expect(result.steps).toHaveLength(2);
    expect(result.steps[0].instruction).toBe('Send 6 to @food sheep');
    expect(result.steps[0].note).toBe('Build 2 houses');
    expect(result.steps[0].targetVillagers).toBe(6);
    expect(result.steps[1].age).toBe('feudal');
    expect(result.steps[1].manualGameSeconds).toBe(555);
  });

  it('imports native BuildOrder JSON format', () => {
    const native = JSON.stringify({
      id: 'custom-1',
      name: 'My Custom Build',
      recommendedCivId: 'malay',
      tags: ['Arena'],
      steps: [{ id: 's1', age: 'dark', instruction: '6 to @food', resources: { food: 6 } }],
      updatedAt: '2026-01-01T00:00:00.000Z',
    });

    const result = importBuildOrderJson(native);
    expect(result.name).toBe('My Custom Build');
    expect(result.recommendedCivId).toBe('malay');
    expect(result.steps).toHaveLength(1);
  });

  it('throws on invalid or unsupported JSON', () => {
    expect(() => importBuildOrderJson('{bad json')).toThrow(/Invalid JSON/i);
    expect(() => importBuildOrderJson('{"foo":"bar"}')).toThrow(/Unsupported JSON/i);
  });
});
