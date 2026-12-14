import { AlertCircle, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { CrowdingLevel, VerificationStatus } from '../types/transit';

interface CrowdingBadgeProps {
  level: CrowdingLevel;
  size?: 'sm' | 'md';
  verified?: VerificationStatus;
}

export const CROWDING_META: Record<
  CrowdingLevel,
  {
    label: string;
    detail: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    dotColor: string;
  }
> = {
  low: {
    label: 'Faible',
    detail: 'Places assises libres',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-800',
    borderClass: 'border-emerald-200',
    dotColor: '#15803D',
  },
  medium: {
    label: 'Moyen',
    detail: 'Quelques places debout',
    bgClass: 'bg-orange-50',
    textClass: 'text-orange-800',
    borderClass: 'border-orange-200',
    dotColor: '#C2410C',
  },
  high: {
    label: 'Élevé',
    detail: 'Véhicule plein',
    bgClass: 'bg-red-50',
    textClass: 'text-red-800',
    borderClass: 'border-red-200',
    dotColor: '#B91C1C',
  },
};

function verifiedChip(status: VerificationStatus | undefined) {
  if (status === 'verified') {
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-tighter uppercase bg-emerald-100 text-emerald-700 border border-emerald-200">
        Vérifié
      </span>
    );
  }
  if (status === 'pending') {
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-tighter uppercase bg-amber-50 text-amber-800 border border-amber-200">
        En vérif.
      </span>
    );
  }
  if (status === 'rejected') {
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-tighter uppercase bg-slate-100 text-slate-600 border border-slate-200">
        Non confirmé
      </span>
    );
  }
  return null;
}

export function CrowdingBadge({
  level,
  size = 'sm',
  verified,
}: CrowdingBadgeProps) {
  const meta = CROWDING_META[level];

  const Icon =
    level === 'low'
      ? CheckCircle2
      : level === 'high'
        ? AlertCircle
        : Users;

  const sizeClasses =
    size === 'md' ? 'px-3 py-1.5 text-sm gap-1.5' : 'px-2.5 py-1 text-xs gap-1';

  return (
    <span className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center rounded-lg border ${sizeClasses} ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
        aria-label={`Affluence ${meta.label.toLowerCase()}`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{meta.label}</span>
      </span>
      {verified && verifiedChip(verified)}
    </span>
  );
}
