import { Bus, Clock, MapPin, Users } from 'lucide-react';
import { TrafficLevel } from '../types/transit';

const TRAFFIC_META: Record<
  TrafficLevel,
  { label: string; color: string; dot: string }
> = {
  fluid: { label: 'Fluide', color: '#15803D', dot: '#22c55e' },
  moderate: { label: 'Ralenti', color: '#C2410C', dot: '#f59e0b' },
  congested: { label: 'Bouché', color: '#B91C1C', dot: '#ef4444' },
};

interface TrafficAxisCardProps {
  axis: { id: string; label: string };
  alert?: { level: TrafficLevel; description: string };
}

export function TrafficAxisCard({
  axis,
  alert,
}: TrafficAxisCardProps) {
  const meta = alert ? TRAFFIC_META[alert.level] : TRAFFIC_META.fluid;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-tighter">
            {axis.label}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Axe de circulation des taxi-be
          </p>
        </div>
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-bold border shrink-0 ${meta.color === '#15803D' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : meta.color === '#C2410C' ? 'bg-orange-50 text-orange-800 border-orange-200' : 'bg-red-50 text-red-800 border-red-200'}`}
        >
          {meta.label}
        </span>
      </div>

      {alert ? (
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 leading-snug">
              {alert.description}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
          <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>Aucun ralentissement signalé sur cet axe</span>
        </div>
      )}
    </div>
  );
}

interface BusRouteSegmentProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  traffic: TrafficLevel;
}

const segmentColor = (traffic: TrafficLevel) => {
  if (traffic === 'fluid') return '#22c55e';
  if (traffic === 'moderate') return '#f59e0b';
  return '#ef4444';
};

export function BusRouteSegment({
  fromX,
  fromY,
  toX,
  toY,
  traffic,
}: BusRouteSegmentProps) {
  return (
    <line
      x1={fromX}
      y1={fromY}
      x2={toX}
      y2={toY}
      stroke={segmentColor(traffic)}
      strokeWidth="4"
      strokeLinecap="round"
      className="transition-colors duration-500"
    />
  );
}

interface LiveBusProps {
  x: number;
  y: number;
  heading: number;
  lineNumber: string;
  color: string;
}

export function LiveBus({ x, y, heading, lineNumber, color }: LiveBusProps) {
  return (
    <g transform={`translate(${x - 6}, ${y - 6}) rotate(${heading}, 6, 6)`}>
      <circle cx="6" cy="6" r="5" fill="#10b981" className="live-dot" />
      <path
        d="M 2 2 L 10 6 L 2 10 Z"
        fill={color}
        stroke="white"
        strokeWidth="1.5"
      />
      <foreignObject x="-14" y="2" width="28" height="12">
        <div
          className="text-[9px] font-bold text-slate-900 whitespace-nowrap leading-none"
          style={{
            transform: `translate(-50%, -50%) rotate(${-heading}deg)`,
            whiteSpace: 'nowrap',
          }}
        >
          {lineNumber}
        </div>
      </foreignObject>
    </g>
  );
}
