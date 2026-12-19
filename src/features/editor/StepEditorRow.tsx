import { useState } from 'react';
import { ArrowDown, ArrowUp, Smile, Trash2 } from 'lucide-react';
import { formatGameTime } from '@/engine';
import { TokenText } from '@/features/overlay/TokenText';
import type { Age, BuildStep, ComputedStep, ResourceDistribution, TcEvent } from '@/types';
import { IconTokenPicker } from './IconTokenPicker';

interface StepEditorRowProps {
  computedStep: ComputedStep;
  isFirst: boolean;
  isLast: boolean;
  onChange: (step: BuildStep) => void;
  onMove: (direction: -1 | 1) => void;
  onDelete: () => void;
}

const AGES: Age[] = ['dark', 'feudal', 'castle', 'imperial'];
const TC_EVENTS: { value: TcEvent; label: string }[] = [
  { value: 'loom', label: 'Loom' },
  { value: 'feudal_age', label: 'Feudal' },
  { value: 'castle_age', label: 'Castle' },
  { value: 'imperial_age', label: 'Imperial' },
];
const RESOURCE_FIELDS: { key: keyof ResourceDistribution; label: string }[] = [
  { key: 'food', label: 'Food' },
  { key: 'wood', label: 'Wood' },
  { key: 'gold', label: 'Gold' },
  { key: 'stone', label: 'Stone' },
  { key: 'builders', label: 'Build' },
];

const inputCls =
  'rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 focus:border-amber-500 focus:outline-none';

function parseNum(value: string): number | undefined {
  if (value.trim() === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export function StepEditorRow({
  computedStep,
  isFirst,
  isLast,
  onChange,
  onMove,
  onDelete,
}: StepEditorRowProps) {
  const { step, index } = computedStep;
  const [pickerOpen, setPickerOpen] = useState(false);
  const n = index + 1;

  const patch = (changes: Partial<BuildStep>) => onChange({ ...step, ...changes });
  const setResource = (key: keyof ResourceDistribution, value: string) =>
    patch({ resources: { ...step.resources, [key]: parseNum(value) } });
  const toggleEvent = (event: TcEvent) => {
    const current = step.tcEvents ?? [];
    const next = current.includes(event) ? current.filter((e) => e !== event) : [...current, event];
    patch({ tcEvents: next.length > 0 ? next : undefined });
  };

  const iconBtn = 'rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-30';

  return (
    <div
      className="rounded border border-zinc-800 bg-zinc-900/60 p-3"
      data-testid="step-row"
      aria-label={`Step ${n}`}
    >
      <div className="flex items-center gap-2">
        <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs font-bold tabular-nums text-amber-400">
          {n}
        </span>
        <span
          className="rounded border border-zinc-700 px-1.5 py-0.5 font-mono text-xs tabular-nums text-zinc-200"
          aria-label={`Step ${n} time`}
          data-testid="step-time"
        >
          {formatGameTime(computedStep.startGameSeconds)}
        </span>
        <select
          value={step.age}
          onChange={(e) => patch({ age: e.target.value as Age })}
          aria-label={`Step ${n} age`}
          className={inputCls}
        >
          {AGES.map((age) => (
            <option key={age} value={age}>
              {age[0].toUpperCase() + age.slice(1)}
            </option>
          ))}
        </select>
        <div className="ml-auto flex items-center gap-0.5">
          <button type="button" className={iconBtn} disabled={isFirst} onClick={() => onMove(-1)} aria-label={`Move step ${n} up`}>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" className={iconBtn} disabled={isLast} onClick={() => onMove(1)} aria-label={`Move step ${n} down`}>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button type="button" className={`${iconBtn} hover:!text-rose-300`} onClick={onDelete} aria-label={`Delete step ${n}`}>
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <input
          type="text"
          value={step.instruction}
          onChange={(e) => patch({ instruction: e.target.value })}
          placeholder="Instruction, e.g. Send 4 @villager to @wood"
          aria-label={`Step ${n} instruction`}
          className={`${inputCls} flex-1`}
        />
        <button
          type="button"
          onClick={() => setPickerOpen((v) => !v)}
          aria-label={`Toggle icon picker for step ${n}`}
          aria-expanded={pickerOpen}
          className={`${iconBtn} border border-zinc-800`}
        >
          <Smile className="h-3.5 w-3.5" />
        </button>
      </div>
      {pickerOpen && (
        <div className="mt-1.5">
          <IconTokenPicker
            onInsertToken={(token) => {
              const base = step.instruction;
              const sep = base === '' || base.endsWith(' ') ? '' : ' ';
              patch({ instruction: `${base}${sep}${token} ` });
            }}
          />
        </div>
      )}
      <div className="mt-1.5 min-h-5 text-xs text-zinc-300" aria-label={`Step ${n} preview`}>
        <TokenText text={step.instruction} />
      </div>

      <input
        type="text"
        value={step.note ?? ''}
        onChange={(e) => patch({ note: e.target.value || undefined })}
        placeholder="Optional note"
        aria-label={`Step ${n} note`}
        className={`${inputCls} mt-1.5 w-full`}
      />

      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
        <label className="flex items-center gap-1">
          Target Vils
          <input
            type="number"
            min={0}
            value={step.targetVillagers ?? ''}
            onChange={(e) => patch({ targetVillagers: parseNum(e.target.value) })}
            aria-label={`Step ${n} target villagers`}
            className={`${inputCls} w-16 tabular-nums`}
          />
        </label>
        <label className="flex items-center gap-1">
          Manual sec
          <input
            type="number"
            min={0}
            value={step.manualGameSeconds ?? ''}
            onChange={(e) => patch({ manualGameSeconds: parseNum(e.target.value) })}
            aria-label={`Step ${n} manual seconds`}
            className={`${inputCls} w-16 tabular-nums`}
          />
        </label>
        <div className="flex gap-1">
          {TC_EVENTS.map(({ value, label }) => {
            const on = step.tcEvents?.includes(value) ?? false;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={on}
                onClick={() => toggleEvent(value)}
                className={`rounded border px-1.5 py-0.5 ${
                  on
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-zinc-400">
        {RESOURCE_FIELDS.map(({ key, label }) => (
          <label key={key} className="flex items-center gap-1">
            {label}
            <input
              type="number"
              min={0}
              value={step.resources[key] ?? ''}
              onChange={(e) => setResource(key, e.target.value)}
              aria-label={`Step ${n} ${label}`}
              className={`${inputCls} w-14 tabular-nums`}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
