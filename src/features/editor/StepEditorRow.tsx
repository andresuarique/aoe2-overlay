import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Smile, Trash2 } from 'lucide-react';
import { GameIcon } from '@/components/GameIcon';
import { AGE_ICON_SRC, ICON_TOKENS } from '@/data/icons';
import { formatGameTime } from '@/engine';
import { AppSelect } from '@/components/AppSelect';
import { StepInstruction } from '@/features/overlay/StepInstruction';
import { useTranslation, type TranslationKey } from '@/i18n';
import type { Age, BuildStep, ComputedStep, ResourceDistribution, TcEvent } from '@/types';
import { ActionBuilderList } from './ActionBuilderList';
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
const AGE_KEYS: Record<Age, TranslationKey> = {
  dark: 'age.dark',
  feudal: 'age.feudal',
  castle: 'age.castle',
  imperial: 'age.imperial',
};
const TC_EVENTS: { value: TcEvent; label: string }[] = [
  { value: 'loom', label: 'Loom' },
  { value: 'feudal_age', label: 'Feudal' },
  { value: 'castle_age', label: 'Castle' },
  { value: 'imperial_age', label: 'Imperial' },
];
const RESOURCE_FIELDS: { key: 'food' | 'wood' | 'gold' | 'stone'; label: string }[] = [
  { key: 'food', label: 'Food' },
  { key: 'wood', label: 'Wood' },
  { key: 'gold', label: 'Gold' },
  { key: 'stone', label: 'Stone' },
];

const inputCls =
  'rounded-md border border-white/8 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 focus:border-amber-400/60 focus:outline-none';
const iconBtn =
  'rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-zinc-100 disabled:opacity-30';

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
  const { t } = useTranslation();
  const { step, index } = computedStep;
  const [pickerOpen, setPickerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const n = index + 1;

  const patch = (changes: Partial<BuildStep>) => onChange({ ...step, ...changes });
  const setResource = (key: keyof ResourceDistribution, value: string) =>
    patch({ resources: { ...step.resources, [key]: parseNum(value) } });
  const toggleEvent = (event: TcEvent) => {
    const current = step.tcEvents ?? [];
    const next = current.includes(event) ? current.filter((e) => e !== event) : [...current, event];
    patch({ tcEvents: next.length > 0 ? next : undefined });
  };

  const eventCount = step.tcEvents?.length ?? 0;
  const hasManual = step.manualGameSeconds !== undefined;

  return (
    <div
      className="rounded-xl border border-white/8 bg-zinc-900/50 p-3.5 transition-colors hover:border-white/15"
      data-testid="step-row"
      aria-label={`Step ${n}`}
    >
      <div className="flex items-center gap-2.5">
        <span className="w-6 text-center text-xs font-bold tabular-nums text-amber-400">{n}</span>
        <GameIcon src={AGE_ICON_SRC[step.age]} alt={step.age} size="sm" />
        <span
          className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-xs tabular-nums text-zinc-300"
          aria-label={`Step ${n} time`}
          data-testid="step-time"
        >
          {formatGameTime(computedStep.startGameSeconds)}
        </span>
        <div
          className="min-w-0 flex-1 text-sm text-zinc-100"
          aria-label={`Step ${n} preview`}
          data-testid="step-preview"
        >
          <StepInstruction step={step} />
        </div>
        <div className="flex items-center">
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

      <div className="mt-2.5 space-y-2 pl-9">
        <ActionBuilderList
          actions={step.actions ?? []}
          stepNumber={n}
          onChange={(actions) => patch({ actions: actions.length > 0 ? actions : undefined })}
        />
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={step.instruction}
            onChange={(e) => patch({ instruction: e.target.value })}
            placeholder={t('editor.customText')}
            aria-label={`Step ${n} instruction`}
            className={`${inputCls} min-w-0 flex-1 py-1.5 text-sm`}
          />
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            aria-label={`Toggle icon picker for step ${n}`}
            aria-expanded={pickerOpen}
            className={`${iconBtn} flex items-center gap-1 border border-white/8 px-2 text-[11px] ${pickerOpen ? 'text-amber-300' : ''}`}
          >
            <Smile className="h-3.5 w-3.5" />
            {t('editor.icons')}
          </button>
        </div>
        {pickerOpen && (
          <IconTokenPicker
            onInsertToken={(token) => {
              const base = step.instruction;
              const sep = base === '' || base.endsWith(' ') ? '' : ' ';
              patch({ instruction: `${base}${sep}${token} ` });
            }}
          />
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-3 pl-9 text-[11px] text-zinc-400">
        <label className="flex items-center gap-1" title={t('editor.targetVils')}>
          <GameIcon src={ICON_TOKENS.villager.src} alt="Villagers" size="xs" />
          <input
            type="number"
            min={0}
            value={step.targetVillagers ?? ''}
            onChange={(e) => patch({ targetVillagers: parseNum(e.target.value) })}
            aria-label={`Step ${n} target villagers`}
            className={`${inputCls} w-14 tabular-nums`}
          />
        </label>
        {RESOURCE_FIELDS.map(({ key, label }) => (
          <label key={key} className="flex items-center gap-1" title={label}>
            <GameIcon src={ICON_TOKENS[key].src} alt={label} size="xs" />
            <input
              type="number"
              min={0}
              value={step.resources[key] ?? ''}
              onChange={(e) => setResource(key, e.target.value)}
              aria-label={`Step ${n} ${label}`}
              className={`${inputCls} w-12 tabular-nums`}
            />
          </label>
        ))}
        <div className="ml-auto flex items-center gap-1.5">
          {eventCount > 0 && (
            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-amber-300">
              {eventCount} {t('editor.tcEvents')}
            </span>
          )}
          {hasManual && (
            <span className="rounded-full bg-sky-400/15 px-2 py-0.5 text-sky-300">Manual time</span>
          )}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            className="inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-zinc-400 hover:bg-white/10 hover:text-zinc-100"
          >
            {moreOpen ? t('editor.less') : t('editor.more')}
            <ChevronDown className={`h-3 w-3 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {moreOpen && (
        <div className="mt-3 space-y-2 border-t border-white/5 pt-3 pl-9 text-[11px] text-zinc-400">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1">
              {t('editor.age')}
              <AppSelect
                size="xs"
                className="w-32"
                value={step.age}
                onChange={(v) => patch({ age: v as Age })}
                ariaLabel={`Step ${n} age`}
                options={AGES.map((age) => ({
                  value: age,
                  label: t(AGE_KEYS[age]),
                  iconSrc: AGE_ICON_SRC[age],
                }))}
              />
            </label>
            <label className="flex items-center gap-1">
              {t('editor.manualSec')}
              <input
                type="number"
                min={0}
                value={step.manualGameSeconds ?? ''}
                onChange={(e) => patch({ manualGameSeconds: parseNum(e.target.value) })}
                aria-label={`Step ${n} manual seconds`}
                className={`${inputCls} w-16 tabular-nums`}
              />
            </label>
            <label className="flex items-center gap-1">
              {t('editor.builders')}
              <input
                type="number"
                min={0}
                value={step.resources.builders ?? ''}
                onChange={(e) => setResource('builders', e.target.value)}
                aria-label={`Step ${n} Build`}
                className={`${inputCls} w-14 tabular-nums`}
              />
            </label>
          </div>
          <input
            type="text"
            value={step.note ?? ''}
            onChange={(e) => patch({ note: e.target.value || undefined })}
            placeholder={t('editor.notePlaceholder')}
            aria-label={`Step ${n} note`}
            className={`${inputCls} w-full`}
          />
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1">{t('editor.tcEvents')}</span>
            {TC_EVENTS.map(({ value, label }) => {
              const on = step.tcEvents?.includes(value) ?? false;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleEvent(value)}
                  className={`rounded-full px-2.5 py-0.5 transition-colors ${
                    on
                      ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40'
                      : 'text-zinc-400 ring-1 ring-white/8 hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
