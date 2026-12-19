import { useMemo, useState } from 'react';
import { ICON_TOKEN_LIST } from '@/data';

interface IconTokenPickerProps {
  onInsertToken: (token: string) => void;
}

export function IconTokenPicker({ onInsertToken }: IconTokenPickerProps) {
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ICON_TOKEN_LIST;
    return ICON_TOKEN_LIST.filter(
      (meta) => meta.label.toLowerCase().includes(q) || meta.token.includes(q),
    );
  }, [query]);

  return (
    <div
      className="rounded border border-zinc-700 bg-zinc-900 p-2"
      role="group"
      aria-label="Icon token picker"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter icons..."
        aria-label="Filter icons"
        className="mb-2 w-full rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
      />
      <div className="flex flex-wrap gap-1">
        {items.length === 0 && <span className="text-[11px] text-zinc-500">No icons match.</span>}
        {items.map((meta) => (
          <button
            key={meta.token}
            type="button"
            onClick={() => onInsertToken(meta.token)}
            title={`${meta.label} (${meta.token})`}
            aria-label={`Insert ${meta.token}`}
            className={`inline-flex items-center gap-1 rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[11px] hover:border-amber-500 ${meta.colorClass}`}
          >
            <span aria-hidden="true">{meta.emoji}</span>
            <span>{meta.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
