interface GameIconProps {
  src: string;
  alt: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS: Record<NonNullable<GameIconProps['size']>, string> = {
  xs: 'h-4 w-4',
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
};

export function GameIcon({ src, alt, size = 'sm', className = '' }: GameIconProps) {
  return (
    <img
      src={src}
      alt={alt}
      title={alt}
      loading="eager"
      draggable={false}
      className={`inline-block shrink-0 rounded-[3px] object-contain ${SIZE_CLASS[size]} ${className}`}
    />
  );
}
