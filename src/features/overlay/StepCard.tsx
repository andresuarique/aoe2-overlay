import { Check } from 'lucide-react';
import { GameIcon } from '@/components/GameIcon';
import { AGE_ICON_SRC } from '@/data/icons';
import { formatGameTime, type TeleprompterItem } from '@/engine';
import { useTranslation } from '@/i18n';
import { StepInstruction } from './StepInstruction';

interface StepCardProps {
  item: TeleprompterItem;
  /** Progress through the current step, 0..1 */
  progress?: number;
  locked?: boolean;
  compactMode?: boolean;
  onSelectStep?: (index: number) => void;
  className?: string;
}

const MOTION = 'transition-all duration-300 ease-out animate-step-enter';

export function StepCard({
  item,
  progress = 0,
  locked = false,
  compactMode = false,
  onSelectStep,
  className = '',
}: StepCardProps) {
  const { t } = useTranslation();
  const { computed, role, secondsUntilStart } = item;
  const { step, index, startGameSeconds } = computed;
  const clickable = !locked && !!onSelectStep;
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  const base = clickable ? 'cursor-pointer' : '';
  const rootProps = {
    'data-role': role,
    onClick: () => {
      if (clickable) onSelectStep(index);
    },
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
        className={`${MOTION} flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] opacity-45 hover:opacity-75 ${base} ${className}`}
      >
        <Check size={11} className="shrink-0 text-emerald-400" aria-hidden="true" />
        <span className="num text-zinc-500">{formatGameTime(startGameSeconds)}</span>
        <StepInstruction
          step={step}
          iconSize="xs"
          iconsOnly={compactMode}
          className="min-w-0 flex-nowrap truncate text-zinc-300"
        />
      </div>
    );
  }

  if (role === 'current') {
    return (
      <div
        {...rootProps}
        className={`${MOTION} rounded-lg bg-zinc-900/95 ${
          compactMode ? 'px-2 py-1.5' : 'px-2.5 py-2'
        } ring-1 ring-amber-400/55 shadow-md shadow-black/40 ${base} ${className}`}
      >
        <div className="mb-1 flex items-center gap-1.5 text-[11px] text-zinc-400">
          <GameIcon src={AGE_ICON_SRC[step.age]} alt={step.age} size="xs" />
          <span className="num font-semibold text-amber-300">#{index + 1}</span>
          <span className="num ml-auto">{formatGameTime(startGameSeconds)}</span>
        </div>
        <StepInstruction
          step={step}
          iconSize={compactMode ? 'sm' : 'xs'}
          iconsOnly={compactMode}
          className={compactMode ? 'text-xs leading-snug text-zinc-50' : 'text-[13px] leading-snug text-zinc-50'}
        />
        {!compactMode && step.note && <p className="mt-1 text-[11px] leading-snug text-zinc-400">{step.note}</p>}
        <div
          className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-800"
          role="progressbar"
          aria-label="Step progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-[width] duration-150 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      {...rootProps}
      className={`${MOTION} rounded-lg bg-zinc-900/55 px-2.5 py-1.5 text-xs opacity-85 ring-1 ring-white/5 hover:opacity-100 ${base} ${className}`}
    >
      <div className="mb-0.5 flex items-center gap-1.5 text-[10px] text-zinc-400">
        <GameIcon src={AGE_ICON_SRC[step.age]} alt={step.age} size="xs" />
        <span className="num font-semibold">#{index + 1}</span>
        <span className="num rounded-full bg-sky-400/10 px-1.5 py-0.25 text-sky-300">
          {t('overlay.nextIn', { time: formatGameTime(secondsUntilStart) })}
        </span>
      </div>
      <StepInstruction step={step} iconSize="xs" iconsOnly={compactMode} className="text-zinc-200" />
    </div>
  );
}
