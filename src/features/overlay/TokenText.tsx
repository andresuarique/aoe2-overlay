import { Fragment } from 'react';
import { GameIcon } from '@/components/GameIcon';
import { ICON_TOKENS } from '@/data';

interface TokenTextProps {
  text: string;
  className?: string;
  iconSize?: 'xs' | 'sm' | 'md';
}

const TOKEN_REGEX = /(@[a-z_]+)/gi;

export function TokenText({ text, className, iconSize = 'sm' }: TokenTextProps) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('@')) {
          const key = part.slice(1).toLowerCase();
          const meta = ICON_TOKENS[key];
          if (meta) {
            return (
              <span
                key={`${key}-${idx}`}
                className={`mx-0.5 inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 align-middle text-[0.92em] font-medium ring-1 ring-white/10 ${meta.colorClass}`}
                title={meta.label}
              >
                <GameIcon src={meta.src} alt={meta.label} size={iconSize} />
                <span>{meta.label}</span>
              </span>
            );
          }
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </span>
  );
}
