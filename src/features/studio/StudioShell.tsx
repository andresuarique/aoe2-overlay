import { useState } from 'react';
import { BuildEditor } from '@/features/editor';
import { OverlayView } from '@/features/overlay';
import { SettingsPanel } from '@/features/settings';
import { BuildLibrary } from './BuildLibrary';

type Mode = 'studio' | 'overlay';
type Tab = 'editor' | 'preview' | 'settings';

const TABS: { id: Tab; label: string }[] = [
  { id: 'editor', label: 'Editor' },
  { id: 'preview', label: 'Overlay' },
  { id: 'settings', label: 'Settings' },
];

export function StudioShell() {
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
          {TABS.map(({ id, label }) => (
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
              {label}
            </button>
          ))}
        </nav>
      </header>
      <div className="flex min-h-0 flex-1">
        <BuildLibrary onLaunchOverlay={launch} />
        {tab === 'settings' ? <SettingsPanel /> : <BuildEditor onLaunchOverlay={launch} />}
      </div>
    </div>
  );
}
