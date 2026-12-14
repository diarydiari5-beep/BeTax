import { useState, useEffect } from 'react';
import { AlertTriangle, Bus, MapPin, RefreshCw } from 'lucide-react';
import {
  AXES,
  ANTANANARIVO_STOPS,
  STOP_BY_ID,
  BUS_POSITIONS,
  INITIAL_LINES,
  TRAFFIC_ALERTS,
} from '../data/mockTransitData';
import { TrafficAxisCard } from './TrafficComponents';
import { TrafficLevel } from '../types/transit';

const AXIS_TRAFFIC: Record<string, TrafficLevel> = {
  'axe-centre-ville': 'congested',
  'axe-nord': 'moderate',
  'axe-sud': 'fluid',
  'axe-ouest': 'congested',
};

const axisAlertMap: Record<string, { level: TrafficLevel; description: string }> =
  Object.fromEntries(
    TRAFFIC_ALERTS.map((a) => [a.axisId, { level: a.level, description: a.description }])
  );

export function AxisMap() {
  const [centeredStop, setCenteredStop] = useState<string>('analakely');

  // Construire les segments par axe depuis les stops ordonnés
  const getAxisSegments = (axisStops: string[]) => {
    const segments: { x1: number; y1: number; x2: number; y2: number; traffic: TrafficLevel }[] = [];
    const traffic = AXIS_TRAFFIC['axe-centre-ville']; // simplification par axe
    for (let i = 0; i < axisStops.length - 1; i++) {
      const a = STOP_BY_ID[axisStops[i]];
      const b = STOP_BY_ID[axisStops[i + 1]];
      if (a && b) {
        segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, traffic });
      }
    }
    return segments;
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-4">
        <h2 className="text-lg font-extrabold text-slate-950">
          Réseau des axes Antananarivo
        </h2>
        <button
          type="button"
          onClick={() => setCenteredStop('analakely')}
          className="flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Recentrer
        </button>
      </div>

      {/* Carte stylisée SVG */}
      <div className="relative bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <svg
          className="w-full h-[260px] block"
          viewBox="0 0 390 300"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Segments des axes (lignes de bus) */}
          {AXES.map((axis) => {
            const traffic = AXIS_TRAFFIC[axis.id] ?? 'fluid';
            const color =
              traffic === 'fluid'
                ? '#22c55e'
                : traffic === 'moderate'
                  ? '#f59e0b'
                  : '#ef4444';
            return (
              <g key={axis.id}>
                {axis.stops.reduce((acc, stopId, i) => {
                  if (i === 0) return acc;
                  const prev = STOP_BY_ID[axis.stops[i - 1]];
                  const curr = STOP_BY_ID[stopId];
                  if (!prev || !curr) return acc;
                  return [
                    ...acc,
                    <line
                      key={stopId}
                      x1={prev.x}
                      y1={prev.y}
                      x2={curr.x}
                      y2={curr.y}
                      stroke={color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity={0.85}
                    />,
                  ];
                }, [] as any[])}
              </g>
            );
          })}

          {/* Arrêts */}
          {ANTANANARIVO_STOPS.map((stop) => (
            <circle
              key={stop.id}
              cx={stop.x}
              cy={stop.y}
              r={stop.id === centeredStop ? 5 : 4}
              fill={stop.id === centeredStop ? '#f59e0b' : '#64748b'}
              stroke="white"
              strokeWidth={stop.id === centeredStop ? 3 : 2}
              className="cursor-pointer hover:r-5 transition-all"
              onClick={() => setCenteredStop(stop.id)}
            />
          ))}

          {/* Bus en temps réel */}
          {BUS_POSITIONS.map((bus) => {
            const line = INITIAL_LINES.find((l) => l.number === bus.lineNumber);
            return (
              <g key={bus.lineNumber} transform={`translate(${bus.x - 6}, ${bus.y - 6})`}>
                <circle cx="6" cy="6" r="5" fill="#10b981" className="animate-pulse" />
                <path d="M 2 2 L 10 6 L 2 10 Z" fill={line?.color || '#64748b'} stroke="white" strokeWidth="1.5" />
              </g>
            );
          })}
        </svg>

        {/* Bulle info arrêt sélectionné */}
        <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl p-3 flex items-center gap-3 shadow-sm border">
          <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-tighter">
              Arrêt sélectionné
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {STOP_BY_ID[centeredStop]?.name || '—'}
            </p>
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            En direct
          </span>
        </div>
      </div>

      {/* Cartes d'état du trafic par axe */}
      <div className="grid grid-cols-2 gap-3">
        {AXES.map((axis) => (
          <TrafficAxisCard
            key={axis.id}
            axis={axis}
            alert={axisAlertMap[axis.id]}
          />
        ))}
      </div>
    </div>
  );
}
