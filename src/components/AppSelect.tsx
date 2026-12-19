import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { GameIcon } from './GameIcon';

export interface SelectOption {
  value: string;
  label: string;
  iconSrc?: string;
}

interface AppSelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel?: string;
  placeholder?: string;
  size?: 'xs' | 'sm';
  className?: string;
}

export function AppSelect({
  value,
  options,
  onChange,
  ariaLabel,
  placeholder = 'Select...',
  size = 'sm',
  className = '',
}: AppSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const sizeClass =
    size === 'xs' ? 'px-2 py-1 text-[11px] gap-1.5' : 'px-2.5 py-1.5 text-xs gap-2';

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between rounded-lg border border-white/10 bg-zinc-900/90 text-left text-zinc-100 transition-colors hover:border-white/20 hover:bg-zinc-800/90 focus:border-amber-400/70 focus:outline-none ${sizeClass}`}
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          {selected?.iconSrc && (
            <GameIcon src={selected.iconSrc} alt={selected.label} size="xs" />
          )}
          <span className="truncate">{selected?.label ?? placeholder}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-150 ${
            open ? 'rotate-180 text-amber-300' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 z-50 mt-1 max-h-60 min-w-full overflow-y-auto rounded-lg border border-white/15 bg-zinc-900/98 p-1 shadow-xl shadow-black/60 backdrop-blur-md"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-amber-500/15 font-medium text-amber-200'
                      : 'text-zinc-200 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2 truncate">
                    {opt.iconSrc && <GameIcon src={opt.iconSrc} alt={opt.label} size="xs" />}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
