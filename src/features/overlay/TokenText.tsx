import { Fragment } from 'react';
import { ICON_TOKENS } from '@/data';

interface TokenTextProps {
  text: string;
  className?: string;
}

const TOKEN_REGEX = /(@[a-z_]+)/gi;

export function TokenText({ text, className }: TokenTextProps) {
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
                className={`mx-0.5 inline-flex items-center gap-0.5 rounded bg-zinc-800/90 px-1 py-0.25 text-[0.92em] font-medium ${meta.colorClass}`}
                title={meta.label}
              >
                <span aria-hidden="true">{meta.emoji}</span>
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
