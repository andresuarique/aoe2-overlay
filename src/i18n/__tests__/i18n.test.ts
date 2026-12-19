import { describe, expect, it } from 'vitest';
import { DICTIONARIES, translate } from '../index';

describe('i18n dictionaries', () => {
  it('has 100% key parity across en, es, fr, de', () => {
    const baseKeys = Object.keys(DICTIONARIES.en).sort();
    for (const locale of ['es', 'fr', 'de'] as const) {
      expect(Object.keys(DICTIONARIES[locale]).sort()).toEqual(baseKeys);
    }
  });

  it('interpolates parameters cleanly', () => {
    expect(translate('en', 'overlay.nextIn', { time: '00:14' })).toBe('Next in 00:14');
    expect(translate('es', 'overlay.nextIn', { time: '00:14' })).toBe('Siguiente en 00:14');
    expect(translate('fr', 'overlay.nextIn', { time: '00:14' })).toBe('Suivant dans 00:14');
    expect(translate('de', 'overlay.nextIn', { time: '00:14' })).toBe('Nächster in 00:14');
  });
});
