import { useMemo, useState } from 'react';
import { GameIcon } from '@/components/GameIcon';
import { ICON_TOKEN_LIST, type IconCategory } from '@/data/icons';

interface IconTokenPickerProps {
  onInsertToken: (token: string) => void;
}

type Filter = 'all' | IconCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'resources', label: 'Resources' },
  { id: 'eco', label: 'Eco' },
  { id: 'buildings', label: 'Buildings' },
  { id: 'units', label: 'Units' },
  { id: 'techs', label: 'Techs' },
  { id: 'ages', label: 'Ages' },
];

export function IconTokenPicker({ onInsertToken }: IconTokenPickerProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_TOKEN_LIST.filter(
      (meta) =>
        (filter === 'all' || meta.category === filter) &&
        (!q || meta.label.toLowerCase().includes(q) || meta.token.includes(q)),
    );
  }, [query, filter]);

  return (
    <div
      className="rounded-xl border border-white/8 bg-zinc-950/80 p-3"
      role="group"
      aria-label="Icon token picker"
    >
      <div className="mb-2 flex flex-wrap items-center gap-1">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-full px-2.5 py-0.5 text-[11px] transition-colors ${
              filter === id
                ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
            }`}
          >
            {label}
          </button>
        ))}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          aria-label="Filter icons"
          className="ml-auto w-28 rounded-md border border-white/8 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] gap-1">
        {items.length === 0 && <span className="col-span-full text-[11px] text-zinc-500">No icons match.</span>}
        {items.map((meta) => (
          <button
            key={meta.token}
            type="button"
            onClick={() => onInsertToken(meta.token)}
            title={`${meta.label} (${meta.token})`}
            aria-label={`Insert ${meta.token}`}
            className="flex h-9 items-center justify-center rounded-lg bg-white/[0.03] transition hover:scale-105 hover:bg-white/10 hover:ring-1 hover:ring-amber-400/50"
          >
            <GameIcon src={meta.src} alt={meta.label} size="lg" />
          </button>
        ))}
      </div>
    </div>
  );
}
