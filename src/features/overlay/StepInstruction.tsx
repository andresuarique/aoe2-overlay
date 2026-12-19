import { GameIcon } from '@/components/GameIcon';
import { ICON_TOKENS } from '@/data';
import { getLocalizedIconLabel, useTranslation, type TranslationKey } from '@/i18n';
import type { ActionVerb, BuildStep, StepAction } from '@/types';
import { TokenText } from './TokenText';

interface StepInstructionProps {
  step: Pick<BuildStep, 'actions' | 'instruction'>;
  className?: string;
  iconSize?: 'xs' | 'sm' | 'md';
  iconsOnly?: boolean;
}

const VERBS_WITH_TO: Set<ActionVerb> = new Set(['send', 'move']);

function ActionChip({
  action,
  iconSize,
  iconsOnly,
}: {
  action: StepAction;
  iconSize: 'xs' | 'sm' | 'md';
  iconsOnly: boolean;
}) {
  const { t, locale } = useTranslation();
  const verbLabel = t(`action.${action.verb}` as TranslationKey);
  const targetMeta = action.target ? ICON_TOKENS[action.target] : undefined;
  const withMeta = action.withTarget ? ICON_TOKENS[action.withTarget] : undefined;
  const targetLabel = targetMeta
    ? getLocalizedIconLabel(locale, action.target!, targetMeta.label)
    : undefined;
  const withLabel = withMeta
    ? getLocalizedIconLabel(locale, action.withTarget!, withMeta.label)
    : undefined;

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <span className="font-medium text-zinc-200">{verbLabel}</span>
      {action.count !== undefined && action.count > 0 && (
        <span className="num rounded bg-amber-500/15 px-1.5 py-0.25 text-[0.92em] font-semibold text-amber-300">
          {action.count}
        </span>
      )}
      {!iconsOnly && VERBS_WITH_TO.has(action.verb) && targetMeta && (
        <span className="text-zinc-400">{t('action.to')}</span>
      )}
      {targetMeta && targetLabel && (
        <span
          className={`inline-flex items-center gap-1 rounded-md bg-white/[0.06] ${
            iconsOnly ? 'p-0.5' : 'px-1.5 py-0.5'
          } text-[0.92em] font-medium ring-1 ring-white/10 ${targetMeta.colorClass}`}
          title={targetLabel}
        >
          <GameIcon src={targetMeta.src} alt={targetLabel} size={iconSize} />
          {!iconsOnly && <span>{targetLabel}</span>}
        </span>
      )}
      {withMeta && withLabel && (
        <>
          {!iconsOnly && <span className="text-zinc-400">{t('action.with')}</span>}
          <span
            className={`inline-flex items-center gap-1 rounded-md bg-white/[0.06] ${
              iconsOnly ? 'p-0.5' : 'px-1.5 py-0.5'
            } text-[0.92em] font-medium ring-1 ring-white/10 ${withMeta.colorClass}`}
            title={withLabel}
          >
            <GameIcon src={withMeta.src} alt={withLabel} size={iconSize} />
            {!iconsOnly && <span>{withLabel}</span>}
          </span>
        </>
      )}
    </span>
  );
}

export function StepInstruction({
  step,
  className = '',
  iconSize = 'sm',
  iconsOnly = false,
}: StepInstructionProps) {
  const hasActions = Array.isArray(step.actions) && step.actions.length > 0;
  const hasText = step.instruction.trim().length > 0;

  if (!hasActions) {
    return (
      <TokenText
        text={step.instruction}
        className={className}
        iconSize={iconSize}
        iconsOnly={iconsOnly}
      />
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 ${className}`}>
      {step.actions!.map((action, idx) => (
        <span key={action.id} className="inline-flex items-center gap-1.5">
          {idx > 0 && <span className="text-zinc-600">•</span>}
          <ActionChip action={action} iconSize={iconSize} iconsOnly={iconsOnly} />
        </span>
      ))}
      {hasText && (
        <span className="inline-flex items-center gap-1.5 text-zinc-300">
          <span className="text-zinc-600">•</span>
          <TokenText text={step.instruction} iconSize={iconSize} iconsOnly={iconsOnly} />
        </span>
      )}
    </div>
  );
}
