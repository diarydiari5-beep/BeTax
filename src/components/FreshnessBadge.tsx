import { Clock } from 'lucide-react';

interface FreshnessBadgeProps {
  updatedAt: string; // ISO
  label?: string;
}

export function FreshnessBadge({ updatedAt, label = 'Dernière actualisation' }: FreshnessBadgeProps) {
  const d = new Date(updatedAt);
  const isValid = !isNaN(d.getTime());

  // Date invalide : on affiche uniquement le libellé plutôt que "NaN:NaN".
  if (!isValid) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold tracking-tighter uppercase whitespace-nowrap">
        <Clock className="w-3 h-3 shrink-0" />
        <span className="text-slate-600">{label}</span>
      </span>
    );
  }

  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  const now = new Date();
  const diffMin = Math.round((now.getTime() - d.getTime()) / 60000);
  const stale = diffMin > 15;

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold tracking-tighter uppercase">
      <Clock className="w-3 h-3 shrink-0" />
      <span className={`text-slate-600 ${stale ? 'text-amber-600' : ''}`}>
        {label} à {h}:{m}
      </span>
      {stale && (
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      )}
    </span>
  );
}
