import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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

interface MenuCoords {
  top: number;
  left: number;
  minWidth: number;
  maxHeight: number;
}

const MENU_MAX_HEIGHT = 240;
const VIEWPORT_PADDING = 8;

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
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const selected = options.find((opt) => opt.value === value);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PADDING;
    const spaceAbove = rect.top - VIEWPORT_PADDING;
    const openUpward = spaceBelow < 160 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(
      100,
      Math.min(MENU_MAX_HEIGHT, openUpward ? spaceAbove - 4 : spaceBelow - 4),
    );
    const top = openUpward
      ? Math.max(VIEWPORT_PADDING, rect.top - Math.min(maxHeight, options.length * 34 + 10) - 4)
      : rect.bottom + 4;
    const minWidth = Math.max(rect.width, 140);
    const left = Math.min(
      Math.max(VIEWPORT_PADDING, rect.left),
      Math.max(VIEWPORT_PADDING, window.innerWidth - minWidth - VIEWPORT_PADDING),
    );
    setCoords({ top, left, minWidth, maxHeight });
  }, [options.length]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const handleScrollOrResize = (event: Event) => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return;
      updatePosition();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, updatePosition]);

  const sizeClass =
    size === 'xs' ? 'px-2 py-1 text-[11px] gap-1.5' : 'px-2.5 py-1.5 text-xs gap-2';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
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

      {open &&
        coords &&
        createPortal(
          <ul
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              minWidth: coords.minWidth,
              maxHeight: coords.maxHeight,
            }}
            className="z-[9999] overflow-y-auto rounded-lg border border-white/15 bg-zinc-900/98 p-1 shadow-2xl shadow-black/80 backdrop-blur-md"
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
          </ul>,
          document.body,
        )}
    </div>
  );
}
