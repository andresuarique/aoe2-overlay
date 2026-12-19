import { Check } from 'lucide-react';
import { formatGameTime, type TeleprompterItem } from '@/engine';
import type { Age } from '@/types';
import { TokenText } from './TokenText';

interface StepCardProps {
  item: TeleprompterItem;
  /** Progress through the current step, 0..1 */
  progress?: number;
  locked?: boolean;
  onSelectStep?: (index: number) => void;
  className?: string;
}

const AGE_LABELS: Record<Age, string> = {
  dark: 'Dark',
  feudal: 'Feudal',
  castle: 'Castle',
  imperial: 'Imperial',
};

const AGE_COLORS: Record<Age, string> = {
  dark: 'bg-zinc-700 text-zinc-100',
  feudal: 'bg-emerald-800 text-emerald-100',
  castle: 'bg-sky-800 text-sky-100',
  imperial: 'bg-purple-800 text-purple-100',
};

export function StepCard({ item, progress = 0, locked = false, onSelectStep, className = '' }: StepCardProps) {
  const { computed, role, secondsUntilStart } = item;
  const { step, index, startGameSeconds } = computed;
  const clickable = !locked && !!onSelectStep;
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  const base = clickable ? 'cursor-pointer hover:border-zinc-500' : '';
  const handle = () => {
    if (clickable) onSelectStep(index);
  };
  const rootProps = {
    'data-role': role,
    onClick: handle,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (clickable && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onSelectStep(index);
      }
    },
    role: clickable ? 'button' : undefined,
    tabIndex: clickable ? 0 : undefined,
  } as const;

  if (role === 'past') {
    return (
      <div
        {...rootProps}
        className={`flex items-center gap-2 rounded border border-zinc-800 bg-zinc-950/70 px-2 py-1 text-xs opacity-55 ${base} ${className}`}
      >
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-emerald-300">
          <Check size={11} aria-hidden="true" />
        </span>
        <span className="num text-zinc-400">{formatGameTime(startGameSeconds)}</span>
        <TokenText text={step.instruction} className="truncate text-zinc-300" />
      </div>
    );
  }

  if (role === 'current') {
    return (
      <div
        {...rootProps}
        className={`rounded-md border border-amber-500/80 bg-zinc-900 px-3 py-2.5 shadow-lg shadow-black/40 ${base} ${className}`}
      >
        <div className="mb-1.5 flex items-center gap-2">
          <span className="num inline-flex h-6 min-w-6 items-center justify-center rounded bg-amber-500 px-1 text-xs font-bold text-zinc-950">
            {index + 1}
          </span>
          <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase ${AGE_COLORS[step.age]}`}>
            {AGE_LABELS[step.age]}
          </span>
          <span className="num ml-auto text-xs text-zinc-400">{formatGameTime(startGameSeconds)}</span>
        </div>
        <TokenText text={step.instruction} className="block text-base font-semibold leading-snug text-zinc-50" />
        {step.note && <p className="mt-1 text-xs text-zinc-400">{step.note}</p>}
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800"
          role="progressbar"
          aria-label="Step progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div
            className="h-full bg-amber-500 transition-[width] duration-150 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      {...rootProps}
      className={`rounded border border-zinc-700 bg-zinc-900/80 px-2.5 py-1.5 text-sm ${base} ${className}`}
    >
      <div className="mb-0.5 flex items-center gap-2 text-[11px] text-zinc-400">
        <span className="num font-semibold">#{index + 1}</span>
        <span className="num text-sky-300">in {formatGameTime(secondsUntilStart)}</span>
      </div>
      <TokenText text={step.instruction} className="block text-zinc-200" />
    </div>
  );
}
