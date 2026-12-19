import { GameIcon } from '@/components/GameIcon';
import { useTranslation } from '@/i18n';
import type { ResourceDistribution } from '@/types';

interface ResourceBarProps {
  resources: ResourceDistribution;
  estimatedVillagers?: number;
  compact?: boolean;
}

const ITEMS: Array<{
  key: keyof ResourceDistribution;
  label: string;
  src: string;
  color: string;
}> = [
  { key: 'food', label: 'Food', src: '/icons/aoe2/food.webp', color: 'text-rose-200' },
  { key: 'wood', label: 'Wood', src: '/icons/aoe2/wood.webp', color: 'text-emerald-200' },
  { key: 'gold', label: 'Gold', src: '/icons/aoe2/gold.webp', color: 'text-amber-200' },
  { key: 'stone', label: 'Stone', src: '/icons/aoe2/stone.webp', color: 'text-zinc-200' },
  { key: 'builders', label: 'Builders', src: '/icons/aoe2/builder.webp', color: 'text-sky-200' },
];

export function ResourceBar({ resources, estimatedVillagers, compact = false }: ResourceBarProps) {
  const { t } = useTranslation();
  const activeItems =ITEMS.filter((item) => {
    const val = resources[item.key];
    return val !== undefined && val > 0;
  });

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 rounded-lg bg-zinc-950/75 ring-1 ring-white/10 ${
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs'
      }`}
      aria-label="Target resource distribution"
    >
      <div className="flex flex-wrap items-center gap-3">
        {activeItems.length === 0 ? (
          <span className="text-zinc-500">{t('overlay.noTargets')}</span>
        ) : (
          activeItems.map((item) => (
            <span
              key={item.key}
              className={`num inline-flex items-center gap-1.5 font-semibold transition-all duration-300 ${item.color}`}
              title={item.label}
            >
              <GameIcon src={item.src} alt={item.label} size={compact ? 'xs' : 'sm'} />
              <span className="text-sm">{resources[item.key]}</span>
            </span>
          ))
        )}
      </div>

      {estimatedVillagers !== undefined && (
        <span
          className="num inline-flex items-center gap-1.5 rounded-md bg-white/[0.06] px-2 py-0.5 text-xs font-medium text-sky-200 ring-1 ring-white/10"
          title="Estimated villager count"
        >
          <GameIcon src="/icons/aoe2/villager.webp" alt="Villagers" size="xs" />
          <span>~{Math.floor(estimatedVillagers)}</span>
        </span>
      )}
    </div>
  );
}
