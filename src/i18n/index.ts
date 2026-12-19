import { useCallback } from 'react';
import { useSettingsStore } from '@/store';
import type { Locale } from '@/types';
import { de } from './locales/de';
import { en, type TranslationDict, type TranslationKey } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';

export const LOCALE_OPTIONS: Array<{ code: Locale; label: string; short: string }> = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
];

export const DICTIONARIES: Record<Locale, TranslationDict> = {
  en,
  es,
  fr,
  de,
};

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const dict = DICTIONARIES[locale] ?? en;
  let template = dict[key] ?? en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replaceAll(`{${k}}`, String(v));
    }
  }
  return template;
}

export function useTranslation() {
  const locale = useSettingsStore((s) => s.locale);
  const setLocale = useSettingsStore((s) => s.setLocale);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => translate(locale, key, params),
    [locale],
  );

  return { t, locale, setLocale };
}

export { getLocalizedIconLabel } from './iconLabels';
export type { TranslationKey, TranslationDict };
