import { Clock } from 'lucide-react';

interface WaitTimeIndicatorProps {
  minutes: number;
  size?: 'sm' | 'md';
}

const getWaitMeta = (minutes: number) => {
  if (minutes <= 5) return { label: 'Très court', color: 'text-emerald-700', dot: 'bg-emerald-500' };
  if (minutes <= 10) return { label: 'Court', color: 'text-emerald-600', dot: 'bg-emerald-400' };
  if (minutes <= 15) return { label: 'Moyen', color: 'text-amber-700', dot: 'bg-amber-500' };
  return { label: 'Long', color: 'text-red-700', dot: 'bg-red-500' };
};

export function WaitTimeIndicator({ minutes, size = 'md' }: WaitTimeIndicatorProps) {
  const meta = getWaitMeta(minutes);
  const pct = Math.min(100, Math.max(0, (minutes / 30) * 100));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className={`text-xs font-bold ${meta.color}`}>Prochain passage</span>
        <span className={`text-xs font-mono font-bold tabular-nums ${meta.color}`}>
          {minutes} min
        </span>
      </div>
      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor:
              meta.dot === 'bg-emerald-500'
                ? '#22c55e'
                : meta.dot === 'bg-emerald-400'
                  ? '#a3e635'
                  : meta.dot === 'bg-amber-500'
                    ? '#f59e0b'
                    : '#ef4444',
          }}
        />
      </div>
      <span className={`text-[10px] font-bold tracking-tighter uppercase ${meta.color}`}>
        {meta.label}
      </span>
    </div>
  );
}
