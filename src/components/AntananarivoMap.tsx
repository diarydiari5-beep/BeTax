import { ANTANANARIVO_STOPS, STOP_BY_ID } from '../data/mockTransitData';
import { TransitLine } from '../types/transit';

interface AntananarivoMapProps {
  line: TransitLine;
  selectedStopId: string;
  onSelectStop: (stopId: string) => void;
}

export function AntananarivoMap({
  line,
  selectedStopId,
  onSelectStop,
}: AntananarivoMapProps) {
  const routeStops = line.stops
    .map((id) => STOP_BY_ID[id])
    .filter(Boolean);

  const pathPoints = routeStops.map((s) => `${s.x},${s.y}`).join(' ');

  // Position estimée du prochain véhicule entre le 1er et le 2e arrêt
  const vehiclePoint =
    routeStops.length >= 2
      ? {
          x: routeStops[0].x + (routeStops[1].x - routeStops[0].x) * 0.58,
          y: routeStops[0].y + (routeStops[1].y - routeStops[0].y) * 0.58,
        }
      : routeStops[0] || { x: 174, y: 122 };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
      <svg
        viewBox="0 0 350 210"
        className="w-full h-auto aspect-[5/3] block select-none"
        role="img"
        aria-label={`Carte stylisée d'Antananarivo pour la ligne ${line.number}`}
      >
        {/* Fond urbain doux */}
        <rect width="350" height="210" fill="#F8FAFC" />

        {/* Courbes topographiques stylisées (collines d'Antananarivo & Ankatso) */}
        <ellipse
          cx="256"
          cy="148"
          rx="74"
          ry="44"
          fill="#F1F5F9"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <ellipse
          cx="275"
          cy="158"
          rx="48"
          ry="28"
          fill="#E2E8F0"
          fillOpacity="0.45"
        />

        {/* Lac Anosy stylisé */}
        <path
          d="M126 164 C122 152, 140 144, 152 152 C164 160, 160 182, 144 186 C130 188, 128 176, 126 164 Z"
          fill="#DBEAFE"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <text
          x="143"
          y="196"
          textAnchor="middle"
          className="fill-sky-700 text-[8px] font-medium"
        >
          Lac Anosy
        </text>

        {/* Axes routiers principaux en arrière-plan */}
        <g stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M22 120 L174 122 L224 136 L325 170" />
          <path d="M174 122 L178 30" />
          <path d="M96 20 L64 120 L146 174 L224 136" />
          <path d="M40 78 L196 84 L302 168" />
        </g>

        {/* Arrêts secondaires (hors ligne sélectionnée) */}
        {ANTANANARIVO_STOPS.filter((s) => !line.stops.includes(s.id)).map(
          (stop) => (
            <g key={stop.id} opacity="0.55">
              <circle cx={stop.x} cy={stop.y} r="3" fill="#94A3B8" />
              <text
                x={stop.x}
                y={stop.y - 7}
                textAnchor="middle"
                className="fill-slate-500 text-[8px]"
              >
                {stop.name.replace(' (Université)', '')}
              </text>
            </g>
          )
        )}

        {/* Tracé actif de la ligne */}
        {routeStops.length > 1 && (
          <>
            <polyline
              points={pathPoints}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={pathPoints}
              fill="none"
              stroke={line.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Arrêts interactifs de la ligne */}
        {routeStops.map((stop, idx) => {
          const isSelected = stop.id === selectedStopId;
          const isTerminus = idx === 0 || idx === routeStops.length - 1;
          const shortName = stop.name.replace(' (Université)', '');
          const labelY = stop.y > 155 ? stop.y - 12 : stop.y + 15;

          return (
            <g
              key={stop.id}
              onClick={() => onSelectStop(stop.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStop(stop.id);
                }
              }}
              className="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`Sélectionner l'arrêt ${stop.name}`}
            >
              {/* Zone tactile invisible élargie (~44 px) */}
              <circle cx={stop.x} cy={stop.y} r="20" fill="transparent" />
              {isSelected && (
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="10"
                  fill={line.color}
                  fillOpacity="0.18"
                />
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isSelected ? 6.5 : isTerminus ? 5.5 : 4.5}
                fill={isSelected ? line.color : '#FFFFFF'}
                stroke={line.color}
                strokeWidth="2.5"
              />
              <text
                x={stop.x}
                y={labelY}
                textAnchor="middle"
                className={`text-[10px] ${
                  isSelected
                    ? 'fill-slate-950 font-bold'
                    : 'fill-slate-700 font-semibold'
                }`}
              >
                {shortName}
              </text>
            </g>
          );
        })}

        {/* Marqueur du prochain taxi-be en approche */}
        <g transform={`translate(${vehiclePoint.x}, ${vehiclePoint.y})`}>
          <rect
            x="-11"
            y="-9"
            width="22"
            height="18"
            rx="5"
            fill="#0F172A"
            stroke="#FBBF24"
            strokeWidth="2"
          />
          <text
            x="0"
            y="3"
            textAnchor="middle"
            className="fill-amber-300 font-mono text-[8px] font-bold"
          >
            {line.number}
          </text>
        </g>
      </svg>

      {/* Légende discrète intégrée */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 bg-white border-t border-slate-200 text-xs text-slate-600">
        <span>Touchez un arrêt pour voir le passage</span>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          Prochain : {line.waitTimeMin} min
        </span>
      </div>
    </div>
  );
}
