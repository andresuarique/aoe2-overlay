import { useState } from 'react';
import { BuildEditor } from '@/features/editor';
import { OverlayView } from '@/features/overlay';
import { SettingsPanel } from '@/features/settings';
import { LOCALE_OPTIONS, useTranslation, type TranslationKey } from '@/i18n';
import type { Locale } from '@/types';
import { BuildLibrary } from './BuildLibrary';

type Mode = 'studio' | 'overlay';
type Tab = 'editor' | 'preview' | 'settings';

const TABS: { id: Tab; labelKey: TranslationKey }[] = [
  { id: 'editor', labelKey: 'nav.editor' },
  { id: 'preview', labelKey: 'nav.overlay' },
  { id: 'settings', labelKey: 'nav.settings' },
];

export function StudioShell() {
  const { t, locale, setLocale } = useTranslation();
  const [mode, setMode] = useState<Mode>('studio');
  const [tab, setTab] = useState<Tab>('editor');

  if (mode === 'overlay') {
    return (
      <div className="flex h-full items-start justify-center overflow-auto bg-zinc-950 p-3 text-zinc-100">
        <OverlayView onOpenStudio={() => setMode('studio')} />
      </div>
    );
  }

  const launch = () => setMode('overlay');

  return (
    <div className="flex h-full flex-col bg-[#0c0e12] text-zinc-100">
      <header className="flex items-center gap-5 border-b border-white/8 px-4 py-2">
        <h1 className="text-sm font-semibold tracking-wide text-amber-400">AoE2 Overlay</h1>
        <nav
          className="flex gap-0.5 rounded-full bg-white/5 p-0.5 ring-1 ring-white/8"
          aria-label="Studio tabs"
        >
          {TABS.map(({ id, labelKey }) => (
            <button
              key={id}
              type="button"
              onClick={() => (id === 'preview' ? launch() : setTab(id))}
              aria-current={tab === id ? 'page' : undefined}
              className={`rounded-full px-4 py-1 text-xs font-medium transition-colors duration-200 ${
                tab === id
                  ? 'bg-amber-400 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {t(labelKey)}
            </button>
          ))}
        </nav>
        <select
          aria-label="Language"
          title={t('nav.language')}
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="ml-auto rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 ring-1 ring-white/8 focus:outline-none focus:ring-amber-400/60"
        >
          {LOCALE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.short}
            </option>
          ))}
        </select>
      </header>
      <div className="flex min-h-0 flex-1">
        <BuildLibrary onLaunchOverlay={launch} />
        {tab === 'settings' ? <SettingsPanel /> : <BuildEditor onLaunchOverlay={launch} />}
      </div>
    </div>
  );
}
