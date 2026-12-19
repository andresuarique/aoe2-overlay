import { useMemo } from 'react';
import { Plus, X } from 'lucide-react';
import { AppSelect, type SelectOption } from '@/components/AppSelect';
import { ICON_TOKENS, ICON_TOKEN_LIST } from '@/data/icons';
import { getLocalizedIconLabel, useTranslation, type TranslationKey } from '@/i18n';
import type { ActionVerb, StepAction } from '@/types';

interface ActionBuilderListProps {
  actions: StepAction[];
  onChange: (actions: StepAction[]) => void;
  stepNumber: number;
}

const VERBS: ActionVerb[] = [
  'send',
  'build',
  'queue',
  'lure',
  'research',
  'advance',
  'train',
  'move',
  'seed',
];
const WITH_KEYS = [
  'lumber_camp',
  'mill',
  'mining_camp',
  'house',
  'tc',
  'barracks',
  'stable',
  'archery_range',
  'blacksmith',
  'market',
];
const NONE = '';

export function ActionBuilderList({ actions, onChange, stepNumber }: ActionBuilderListProps) {
  const { t, locale } = useTranslation();

  const verbOptions = useMemo<SelectOption[]>(
    () => VERBS.map((v) => ({ value: v, label: t(`action.${v}` as TranslationKey) })),
    [t],
  );
  const targetOptions = useMemo<SelectOption[]>(
    () =>
      ICON_TOKEN_LIST.map((meta) => {
        const key = meta.token.slice(1);
        return { value: key, label: getLocalizedIconLabel(locale, key, meta.label), iconSrc: meta.src };
      }),
    [locale],
  );
  const withOptions = useMemo<SelectOption[]>(
    () => [
      { value: NONE, label: '—' },
      ...WITH_KEYS.map((key) => ({
        value: key,
        label: getLocalizedIconLabel(locale, key, ICON_TOKENS[key].label),
        iconSrc: ICON_TOKENS[key].src,
      })),
    ],
    [locale],
  );

  const update = (id: string, changes: Partial<StepAction>) =>
    onChange(actions.map((a) => (a.id === id ? { ...a, ...changes } : a)));
  const remove = (id: string) => onChange(actions.filter((a) => a.id !== id));
  const add = () =>
    onChange([
      ...actions,
      { id: `act-${Date.now()}-${actions.length + 1}`, verb: 'send', count: 1, target: 'wood' },
    ]);

  return (
    <div className="space-y-1.5">
      {actions.map((action, i) => (
        <div key={action.id} className="flex flex-wrap items-center gap-1.5">
          <AppSelect
            size="xs"
            className="w-28"
            ariaLabel={`Step ${stepNumber} action ${i + 1} verb`}
            value={action.verb}
            options={verbOptions}
            onChange={(v) => update(action.id, { verb: v as ActionVerb })}
          />
          <input
            type="number"
            min={0}
            value={action.count ?? ''}
            placeholder="#"
            aria-label={`Step ${stepNumber} action ${i + 1} count`}
            onChange={(e) => {
              const n = e.target.value === '' ? undefined : Math.max(0, Number(e.target.value));
              update(action.id, { count: n });
            }}
            className="w-14 rounded-lg border border-white/10 bg-zinc-900/90 px-2 py-1 text-[11px] tabular-nums text-zinc-100 focus:border-amber-400/70 focus:outline-none"
          />
          <AppSelect
            size="xs"
            className="w-40"
            ariaLabel={`Step ${stepNumber} action ${i + 1} target`}
            value={action.target ?? ''}
            options={targetOptions}
            onChange={(v) => update(action.id, { target: v })}
          />
          <span className="text-[11px] text-zinc-500">{t('action.with')}</span>
          <AppSelect
            size="xs"
            className="w-36"
            ariaLabel={`Step ${stepNumber} action ${i + 1} with`}
            value={action.withTarget ?? NONE}
            options={withOptions}
            onChange={(v) => update(action.id, { withTarget: v === NONE ? undefined : v })}
          />
          <button
            type="button"
            onClick={() => remove(action.id)}
            aria-label={`Remove step ${stepNumber} action ${i + 1}`}
            className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-rose-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1 rounded-md border border-dashed border-white/15 px-2 py-1 text-[11px] text-zinc-400 transition-colors hover:border-amber-400/60 hover:text-amber-300"
      >
        <Plus className="h-3 w-3" />
        {t('editor.addAction')}
      </button>
    </div>
  );
}
