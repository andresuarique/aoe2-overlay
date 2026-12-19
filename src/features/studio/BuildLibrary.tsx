import { useMemo, useState } from 'react';
import { Copy, Play, Plus, Search, Trash2, Upload } from 'lucide-react';
import { CIVILIZATIONS, getCivilizationById } from '@/data';
import { importBuildOrderJson } from '@/engine';
import { useTranslation } from '@/i18n';
import { useBuildStore, useOverlayStore } from '@/store';
import type { BuildOrder } from '@/types';

interface BuildLibraryProps {
  onLaunchOverlay: () => void;
}

function createBlankBuild(): BuildOrder {
  const now = Date.now();
  return {
    id: `build-${now}`,
    name: 'New Build Order',
    description: '',
    author: 'Custom',
    recommendedCivId: 'generic',
    tags: ['Custom'],
    updatedAt: new Date().toISOString(),
    steps: [
      {
        id: `step-${now}-1`,
        age: 'dark',
        instruction: 'Build 2 @house and send 6 @villager to @sheep',
        resources: { food: 6 },
        targetVillagers: 6,
      },
    ],
  };
}

export function BuildLibrary({ onLaunchOverlay }: BuildLibraryProps) {
  const { builds, selectedBuildId, selectBuild, addBuild, duplicateBuild, deleteBuild } =
    useBuildStore();
  const { setSelectedCivId, resetTimer } = useOverlayStore();
  const { t } = useTranslation();

  const [query, setQuery] = useState('');
  const [civFilter, setCivFilter] = useState('all');
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);

  const filteredBuilds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return builds.filter((build) => {
      if (civFilter !== 'all' && build.recommendedCivId !== civFilter) return false;
      if (!q) return true;
      return (
        build.name.toLowerCase().includes(q) ||
        build.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (build.description ?? '').toLowerCase().includes(q)
      );
    });
  }, [builds, query, civFilter]);

  const handleImport = () => {
    try {
      const imported = importBuildOrderJson(importText);
      addBuild(imported);
      setImportText('');
      setImportError(null);
      setImportOpen(false);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Failed to import JSON.');
    }
  };

  const handleLaunch = (build: BuildOrder) => {
    selectBuild(build.id);
    setSelectedCivId(build.recommendedCivId);
    resetTimer();
    onLaunchOverlay();
  };

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-zinc-800 bg-zinc-950/90">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">{t('library.title')}</h2>
          <p className="text-[11px] text-zinc-500">{t('library.saved', { count: builds.length })}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setImportOpen((v) => !v);
              setImportError(null);
            }}
            className="rounded border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-300 hover:border-zinc-700 hover:text-white"
            title={t('library.importTitle')}
            aria-label="Import build order JSON"
          >
            <Upload className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => addBuild(createBlankBuild())}
            className="inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-1 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
            aria-label="Create new build order"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t('library.new')}</span>
          </button>
        </div>
      </div>

      {importOpen && (
        <div className="border-b border-zinc-800 bg-zinc-900/70 p-3">
          <label className="block text-[11px] font-medium text-zinc-300">
            {t('library.importTitle')}
          </label>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={4}
            placeholder='{"name": "...", "build_order": [...]}'
            className="mt-1.5 w-full rounded border border-zinc-700 bg-zinc-950 p-2 font-mono text-[11px] text-zinc-200 focus:border-amber-500 focus:outline-none"
          />
          {importError && <p className="mt-1 text-[11px] text-rose-400">{importError}</p>}
          <div className="mt-2 flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setImportOpen(false)}
              className="rounded border border-zinc-700 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-800"
            >
              {t('library.cancel')}
            </button>
            <button
              type="button"
              onClick={handleImport}
              className="rounded bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-zinc-950 hover:bg-amber-400"
            >
              {t('library.import')}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2 border-b border-zinc-800 p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('library.searchPlaceholder')}
            className="w-full rounded border border-zinc-800 bg-zinc-900 py-1.5 pl-8 pr-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <select
          value={civFilter}
          onChange={(e) => setCivFilter(e.target.value)}
          aria-label="Filter by civilization"
          className="w-full rounded border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none"
        >
          <option value="all">{t('library.allCivs')}</option>
          {CIVILIZATIONS.map((civ) => (
            <option key={civ.id} value={civ.id}>
              {civ.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
        {filteredBuilds.length === 0 ? (
          <p className="py-8 text-center text-xs text-zinc-500">{t('library.noMatch')}</p>
        ) : (
          filteredBuilds.map((build) => {
            const active = build.id === selectedBuildId;
            const civ = getCivilizationById(build.recommendedCivId);
            return (
              <div
                key={build.id}
                onClick={() => selectBuild(build.id)}
                className={`group cursor-pointer rounded border p-2.5 transition-colors ${
                  active
                    ? 'border-amber-500/70 bg-amber-500/10'
                    : 'border-zinc-800/80 bg-zinc-900/50 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-zinc-100">{build.name}</div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">
                      {civ.name} • {t('library.stepsCount', { count: build.steps.length })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLaunch(build);
                    }}
                    className="rounded bg-emerald-600/90 p-1 text-white hover:bg-emerald-500"
                    title={t('library.launchOverlay')}
                    aria-label={`Launch ${build.name} in Overlay`}
                  >
                    <Play className="h-3 w-3" />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between gap-1">
                  <div className="flex flex-wrap gap-1">
                    {build.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateBuild(build.id);
                      }}
                      className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                      title={t('library.duplicate')}
                      aria-label={`Duplicate ${build.name}`}
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    {builds.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteBuild(build.id);
                        }}
                        className="rounded p-1 text-zinc-400 hover:bg-rose-950 hover:text-rose-300"
                        title={t('library.delete')}
                        aria-label={`Delete ${build.name}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
