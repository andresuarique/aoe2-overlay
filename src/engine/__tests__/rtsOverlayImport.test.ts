import { describe, expect, it } from 'vitest';
import { importBuildOrderJson, importMultipleBuildOrderJson } from '../rtsOverlayImport';

describe('importBuildOrderJson', () => {
  it('imports buildorderguide / RTS_Overlay JSON into structured multi-language actions', () => {
    const sample = JSON.stringify({
      name: 'Franks Scouts',
      civilization: 'Persians',
      author: 'Crafty',
      build_order: [
        {
          villager_count: 6,
          age: 1,
          resources: { food: 6, wood: 0, gold: 0, stone: 0 },
          notes: [
            'Create 6 @resource/MaleVillDE.jpg@ on @animal/Sheep_aoe2DE.png@',
            '@resource/Aoe2de_hammer.png@ 2 @other/House_aoe2DE.png@',
          ],
        },
        {
          villager_count: 19,
          age: 2,
          time: '09:15',
          resources: { food: 9, wood: 10 },
          notes: ['Research doubleBitAxe', 'Train 3 scoutCavalry'],
        },
      ],
    });

    const result = importBuildOrderJson(sample);
    expect(result.name).toBe('Franks Scouts');
    expect(result.recommendedCivId).toBe('persians');
    expect(result.steps).toHaveLength(2);
    expect(result.steps[0].actions).toEqual([
      expect.objectContaining({ verb: 'send', count: 6, target: 'sheep' }),
      expect.objectContaining({ verb: 'build', count: 2, target: 'house' }),
    ]);
    expect(result.steps[0].targetVillagers).toBe(6);
    expect(result.steps[1].age).toBe('feudal');
    expect(result.steps[1].tcEvents).toContain('feudal_age');
    expect(result.steps[1].manualGameSeconds).toBe(555);
    expect(result.steps[1].actions).toEqual([
      expect.objectContaining({ verb: 'research', target: 'double_bit_axe' }),
      expect.objectContaining({ verb: 'train', count: 3, target: 'scout' }),
    ]);
  });

  it('imports concatenated multi-JSON files and array civilizations', () => {
    const multi =
      JSON.stringify({
        name: 'Build One',
        civilization: ['Inca', 'Mapuche'],
        build_order: [{ villager_count: 6, age: 1, resources: { food: 6 }, notes: ['Create 6 @resource/MaleVillDE.jpg@ on @animal/Sheep_aoe2DE.png@'] }],
      }) +
      '\n' +
      JSON.stringify({
        name: 'Build Two',
        civilization: 'Franks',
        build_order: [{ villager_count: 10, age: 1, resources: { wood: 4 }, notes: ['Create 4 @resource/MaleVillDE.jpg@ on @resource/Aoe2de_wood.png@'] }],
      });

    const results = importMultipleBuildOrderJson(multi);
    expect(results).toHaveLength(2);
    expect(results[0].recommendedCivId).toBe('incas');
    expect(results[1].recommendedCivId).toBe('franks');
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
