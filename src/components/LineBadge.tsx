interface LineBadgeProps {
  number: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LineBadge({ number, color, size = 'md' }: LineBadgeProps) {
  const sizeClasses =
    size === 'lg'
      ? 'h-12 min-w-[3.25rem] px-3 text-lg rounded-xl'
      : size === 'sm'
        ? 'h-8 min-w-[2.25rem] px-2 text-xs rounded-lg'
        : 'h-10 min-w-[2.75rem] px-2.5 text-sm rounded-xl';

  return (
    <span
      className={`inline-flex items-center justify-center font-mono font-bold tabular-nums text-white shadow-xs shrink-0 ${sizeClasses}`}
      style={{ backgroundColor: color }}
      aria-label={`Ligne ${number}`}
    >
      {number}
    </span>
  );
}
