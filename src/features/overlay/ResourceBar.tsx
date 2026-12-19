import type { ResourceDistribution } from '@/types';

interface ResourceBarProps {
  resources: ResourceDistribution;
  estimatedVillagers?: number;
  compact?: boolean;
}

const ITEMS: Array<{
  key: keyof ResourceDistribution;
  label: string;
  emoji: string;
  color: string;
}> = [
  { key: 'food', label: 'Food', emoji: '🥩', color: 'text-rose-400' },
  { key: 'wood', label: 'Wood', emoji: '🪵', color: 'text-emerald-400' },
  { key: 'gold', label: 'Gold', emoji: '🪙', color: 'text-amber-400' },
  { key: 'stone', label: 'Stone', emoji: '🪨', color: 'text-zinc-300' },
  { key: 'builders', label: 'Build', emoji: '🔨', color: 'text-sky-300' },
];

export function ResourceBar({ resources, estimatedVillagers, compact = false }: ResourceBarProps) {
  const activeItems = ITEMS.filter((item) => {
    const val = resources[item.key];
    return val !== undefined && val > 0;
  });

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 rounded border border-zinc-800/90 bg-zinc-950/85 ${
        compact ? 'px-2 py-1 text-xs' : 'px-2.5 py-1.5 text-xs'
      }`}
      aria-label="Target resource distribution"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {activeItems.length === 0 ? (
          <span className="text-zinc-500">No resource targets</span>
        ) : (
          activeItems.map((item) => (
            <span
              key={item.key}
              className={`num inline-flex items-center gap-1 font-semibold ${item.color}`}
              title={item.label}
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{resources[item.key]}</span>
            </span>
          ))
        )}
      </div>
      {estimatedVillagers !== undefined && (
        <span
          className="num inline-flex items-center gap-1 rounded bg-zinc-900 px-1.5 py-0.5 text-[11px] font-medium text-sky-300"
          title="Estimated villager count"
        >
          <span aria-hidden="true">👷</span>
          <span>~{estimatedVillagers} vils</span>
        </span>
      )}
    </div>
  );
}
