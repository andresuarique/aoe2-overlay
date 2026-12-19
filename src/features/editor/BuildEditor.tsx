import { useMemo, useState } from 'react';
import { Download, Play, Plus } from 'lucide-react';
import { CIVILIZATIONS, getCivilizationById } from '@/data';
import { computeBuildTimeline } from '@/engine';
import { useBuildStore, useOverlayStore } from '@/store';
import type { BuildOrder, BuildStep } from '@/types';
import { StepEditorRow } from './StepEditorRow';

interface BuildEditorProps {
  onLaunchOverlay?: () => void;
}

const inputCls =
  'rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none';

export function BuildEditor({ onLaunchOverlay }: BuildEditorProps) {
  const builds = useBuildStore((s) => s.builds);
  const selectedBuildId = useBuildStore((s) => s.selectedBuildId);
  const updateBuild = useBuildStore((s) => s.updateBuild);
  const { setSelectedCivId, resetTimer } = useOverlayStore();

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
    return <div className="p-6 text-sm text-zinc-500">No build order selected.</div>;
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
    save({ tags: text.split(',').map((t) => t.trim()).filter(Boolean) });
  };

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col" aria-label="Build editor">
      <div className="flex flex-wrap items-end gap-3 border-b border-zinc-800 bg-zinc-950/90 p-3">
        <label className="flex min-w-48 flex-1 flex-col gap-1 text-[11px] text-zinc-400">
          Build name
          <input
            type="text"
            value={build.name}
            onChange={(e) => save({ name: e.target.value })}
            aria-label="Build name"
            className={inputCls}
          />
        </label>
        <label className="flex flex-col gap-1 text-[11px] text-zinc-400">
          Recommended Civ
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
        <label className="flex min-w-40 flex-col gap-1 text-[11px] text-zinc-400">
          Tags
          <input
            type="text"
            value={tagsText}
            onChange={(e) => commitTags(e.target.value)}
            placeholder="fast-castle, archers"
            aria-label="Tags"
            className={inputCls}
          />
        </label>
        <label className="flex flex-col gap-1 text-[11px] text-zinc-400">
          Preview Civ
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
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1 rounded border border-zinc-700 px-2.5 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800"
        >
          <Download className="h-3.5 w-3.5" />
          {copied ? 'Copied!' : 'Export JSON'}
        </button>
        <button
          type="button"
          onClick={handleLaunch}
          className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          <Play className="h-3.5 w-3.5" />
          Launch Overlay
        </button>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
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
          className="inline-flex w-full items-center justify-center gap-1 rounded border border-dashed border-zinc-700 py-2 text-xs text-zinc-300 hover:border-amber-500 hover:text-amber-300"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Step
        </button>
      </div>
    </section>
  );
}
