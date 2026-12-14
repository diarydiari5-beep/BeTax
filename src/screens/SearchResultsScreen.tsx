import { ArrowLeft, ChevronRight, Clock } from 'lucide-react';
import { CrowdingBadge } from '../components/CrowdingBadge';
import { LineBadge } from '../components/LineBadge';
import { STOP_BY_ID } from '../data/mockTransitData';
import { TransitLine } from '../types/transit';

interface SearchResultsScreenProps {
  origin: string;
  destination: string;
  lines: TransitLine[];
  onBack: () => void;
  onSelectLine: (lineId: string) => void;
}

export function SearchResultsScreen({
  origin,
  destination,
  lines,
  onBack,
  onSelectLine,
}: SearchResultsScreenProps) {
  const cleanOrigin = origin.trim().toLowerCase();
  const cleanDest = destination.trim().toLowerCase();

  // Mettre en avant les lignes qui desservent l'origine ou la destination saisies
  const sortedLines = [...lines].sort((a, b) => {
    const score = (line: TransitLine) => {
      const stopNames = line.stops.map(
        (id) => STOP_BY_ID[id]?.name.toLowerCase() ?? ''
      );
      let pts = 0;
      if (cleanOrigin && stopNames.some((n) => n.includes(cleanOrigin))) pts += 2;
      if (cleanDest && stopNames.some((n) => n.includes(cleanDest))) pts += 2;
      return pts;
    };
    const diff = score(b) - score(a);
    return diff !== 0 ? diff : a.waitTimeMin - b.waitTimeMin;
  });

  const routeHeader =
    origin && destination
      ? `${origin} → ${destination}`
      : 'Toutes les lignes à Antananarivo';

  return (
    <div className="flex flex-col h-full">
      {/* En-tête sticky compact */}
      <header className="sticky top-0 z-20 bg-slate-50/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour à l'accueil"
          className="min-w-[44px] min-h-[44px] -ml-1.5 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-200/70 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-slate-950 truncate">
            Lignes disponibles
          </h1>
          <p className="text-xs text-slate-600 truncate">{routeHeader}</p>
        </div>
      </header>

      {/* Liste des lignes (max 3 niveaux d'info par carte) */}
      <div className="px-4 py-4 flex flex-col gap-3">
        <p className="text-xs font-medium text-slate-500">
          Touchez une ligne pour voir la carte et les arrêts
        </p>

        {sortedLines.map((line) => (
          <button
            key={line.id}
            type="button"
            onClick={() => onSelectLine(line.id)}
            aria-label={`Ligne ${line.number}, ${line.routeSummary}, ${line.waitTimeMin} minutes d'attente, affluence ${line.crowding === 'low' ? 'faible' : line.crowding === 'medium' ? 'moyenne' : 'élevée'}`}
            className="w-full min-h-[84px] rounded-2xl border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3 text-left hover:border-slate-300 active:scale-[0.99] transition-all cursor-pointer touch-manipulation"
          >
            {/* Niveau 1 : Numéro de ligne + Trajet */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <LineBadge number={line.number} color={line.color} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-950 leading-snug line-clamp-2">
                  {line.routeSummary}
                </p>
                {/* Niveau 2 & 3 regroupés proprement : Attente + Badge affluence */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2">
                  <span className="inline-flex items-center gap-1 text-sm font-mono font-bold text-slate-900 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    {line.waitTimeMin} min
                  </span>
                  <CrowdingBadge level={line.crowding} size="sm" />
                </div>
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
