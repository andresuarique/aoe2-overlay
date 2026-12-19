import { useMemo, useState } from 'react';
import { Download, Play, Plus } from 'lucide-react';
import { GameIcon } from '@/components/GameIcon';
import { CIVILIZATIONS, getCivilizationById } from '@/data';
import { computeBuildTimeline } from '@/engine';
import { useTranslation } from '@/i18n';
import { useBuildStore, useOverlayStore } from '@/store';
import type { BuildOrder, BuildStep } from '@/types';
import { StepEditorRow } from './StepEditorRow';

interface BuildEditorProps {
  onLaunchOverlay?: () => void;
}

const inputCls =
  'rounded-md border border-white/8 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 focus:border-amber-400/60 focus:outline-none';

export function BuildEditor({ onLaunchOverlay }: BuildEditorProps) {
  const builds = useBuildStore((s) => s.builds);
  const selectedBuildId = useBuildStore((s) => s.selectedBuildId);
  const updateBuild = useBuildStore((s) => s.updateBuild);
  const { setSelectedCivId, resetTimer } = useOverlayStore();
  const { t } = useTranslation();

  const build = builds.find((b) => b.id === selectedBuildId) ?? builds[0];
  const [previewByBuild, setPreviewByBuild] = useState<Record<string, string>>({});
  const [tagsDraft, setTagsDraft] = useState<{ id: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const previewCivId = build ? (previewByBuild[build.id] ?? build.recommendedCivId) : 'generic';
  const previewCiv = getCivilizationById(previewCivId);
  const computed = useMemo(
    () => computeBuildTimeline(build?.steps ?? [], previewCiv),
    [build, previewCiv],
  );

  if (!build) {
    return <div className="p-6 text-sm text-zinc-500">{t('editor.empty')}</div>;
  }

  const save = (changes: Partial<BuildOrder>) => updateBuild({ ...build, ...changes });
  const setSteps = (steps: BuildStep[]) => save({ steps });

  const changeStep = (idx: number, step: BuildStep) =>
    setSteps(build.steps.map((s, i) => (i === idx ? step : s)));
  const moveStep = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= build.steps.length) return;
    const next = [...build.steps];
    [next[idx], next[target]] = [next[target], next[idx]];
    setSteps(next);
  };
  const addStep = () => {
    const last = build.steps[build.steps.length - 1];
    setSteps([
      ...build.steps,
      {
        id: `step-${Date.now()}-${build.steps.length + 1}`,
        age: last?.age ?? 'dark',
        instruction: '',
        resources: { ...(last?.resources ?? {}) },
        targetVillagers: last?.targetVillagers,
      },
    ]);
  };

  const handleExport = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(build, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const handleLaunch = () => {
    setSelectedCivId(previewCivId);
    resetTimer();
    onLaunchOverlay?.();
  };

  const tagsText = tagsDraft?.id === build.id ? tagsDraft.text : build.tags.join(', ');
  const commitTags = (text: string) => {
    setTagsDraft({ id: build.id, text });
    save({ tags: text.split(',').map((tag) => tag.trim()).filter(Boolean) });
  };

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col bg-[#0c0e12]" aria-label="Build editor">
      <div className="border-b border-white/8 px-4 py-4">
        <div className="mx-auto max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={build.name}
              onChange={(e) => save({ name: e.target.value })}
              aria-label="Build name"
              placeholder="Untitled build"
              className="min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1 text-xl font-semibold text-zinc-50 placeholder:text-zinc-600 hover:bg-white/5 focus:border-amber-400/50 focus:bg-zinc-950 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/5"
            >
              <Download className="h-3.5 w-3.5" />
              {copied ? t('editor.copied') : t('editor.exportJson')}
            </button>
            <button
              type="button"
              onClick={handleLaunch}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
            >
              <Play className="h-3.5 w-3.5" />
              {t('editor.launchOverlay')}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-2 text-[11px] text-zinc-500">
            <label className="flex items-center gap-1.5">
              {t('editor.recommendedCiv')}
              <select
                value={build.recommendedCivId}
                onChange={(e) => save({ recommendedCivId: e.target.value })}
                aria-label="Recommended civilization"
                className={inputCls}
              >
                {CIVILIZATIONS.map((civ) => (
                  <option key={civ.id} value={civ.id}>
                    {civ.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-1.5">
              {t('editor.previewCiv')}
              {previewCiv.iconSrc && <GameIcon src={previewCiv.iconSrc} alt={previewCiv.name} size="md" />}
              <select
                value={previewCivId}
                onChange={(e) => setPreviewByBuild((p) => ({ ...p, [build.id]: e.target.value }))}
                aria-label="Preview civilization"
                className={inputCls}
              >
                {CIVILIZATIONS.map((civ) => (
                  <option key={civ.id} value={civ.id}>
                    {civ.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-w-40 flex-1 items-center gap-1.5">
              {t('editor.tagsPlaceholder').split(' ')[0]}
              <input
                type="text"
                value={tagsText}
                onChange={(e) => commitTags(e.target.value)}
                placeholder="fast-castle, archers"
                aria-label="Tags"
                className={`${inputCls} flex-1`}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mx-auto max-w-3xl space-y-3">
        {computed.map((item, idx) => (
          <StepEditorRow
            key={item.step.id}
            computedStep={item}
            isFirst={idx === 0}
            isLast={idx === computed.length - 1}
            onChange={(step) => changeStep(idx, step)}
            onMove={(dir) => moveStep(idx, dir)}
            onDelete={() => setSteps(build.steps.filter((_, i) => i !== idx))}
          />
        ))}
        <button
          type="button"
          onClick={addStep}
          className="inline-flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-white/15 py-3 text-xs text-zinc-400 transition-colors hover:border-amber-400/60 hover:text-amber-300"
        >
          <Plus className="h-3.5 w-3.5" />
          {t('editor.addStep')}
        </button>
        </div>
      </div>
    </section>
  );
}
