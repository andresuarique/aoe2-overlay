import { Fragment } from 'react';
import { GameIcon } from '@/components/GameIcon';
import { ICON_TOKENS } from '@/data';
import { getLocalizedIconLabel, useTranslation } from '@/i18n';

interface TokenTextProps {
  text: string;
  className?: string;
  iconSize?: 'xs' | 'sm' | 'md';
  iconsOnly?: boolean;
}

const TOKEN_REGEX = /(@[a-z_]+)/gi;

export function TokenText({ text, className, iconSize = 'sm', iconsOnly = false }: TokenTextProps) {
  const { locale } = useTranslation();
  const parts = text.split(TOKEN_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('@')) {
          const key = part.slice(1).toLowerCase();
          const meta = ICON_TOKENS[key];
          if (meta) {
            const label = getLocalizedIconLabel(locale, key, meta.label);
            return (
              <span
                key={`${key}-${idx}`}
                className={`mx-0.5 inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 align-middle text-[0.92em] font-medium ring-1 ring-white/10 ${meta.colorClass}`}
                title={label}
              >
                <GameIcon src={meta.src} alt={label} size={iconSize} />
                {!iconsOnly && <span>{label}</span>}
              </span>
            );
          }
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </span>
  );
}
