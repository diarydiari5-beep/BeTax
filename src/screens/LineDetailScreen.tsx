import { useState } from 'react';
import { ArrowLeft, Bus, Clock, MapPin, Megaphone } from 'lucide-react';
import { AntananarivoMap } from '../components/AntananarivoMap';
import { CrowdingBadge } from '../components/CrowdingBadge';
import { LineBadge } from '../components/LineBadge';
import { STOP_BY_ID } from '../data/mockTransitData';
import { TransitLine } from '../types/transit';

interface LineDetailScreenProps {
  line: TransitLine;
  onBack: () => void;
  onReportCrowding: (lineId: string, stopId: string) => void;
  onOpenReservation: (line: TransitLine) => void;
}

export function LineDetailScreen({
  line,
  onBack,
  onReportCrowding,
  onOpenReservation,
}: LineDetailScreenProps) {
  const [selectedStopId, setSelectedStopId] = useState<string>(
    line.stops[0] || 'analakely'
  );

  const selectedStop = STOP_BY_ID[selectedStopId] || STOP_BY_ID[line.stops[0]];
  const stopIndex = Math.max(0, line.stops.indexOf(selectedStopId));
  const estimatedAtStop = line.waitTimeMin + stopIndex * 3;

  return (
    <div className="flex flex-col pb-6">
      {/* En-tête sticky */}
      <header className="sticky top-0 z-20 bg-slate-50/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour aux lignes"
          className="min-w-[44px] min-h-[44px] -ml-1.5 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-200/70 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <LineBadge number={line.number} color={line.color} size="sm" />
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-slate-950 truncate">
            Ligne {line.number}
          </h1>
          <p className="text-xs text-slate-600 truncate">{line.routeSummary}</p>
        </div>
      </header>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Carte interactive stylisée d'Antananarivo */}
        <AntananarivoMap
          line={line}
          selectedStopId={selectedStopId}
          onSelectStop={setSelectedStopId}
        />

        {/* État actuel : Prochain passage + Affluence */}
        <section
          aria-label="Passage et affluence"
          className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-3.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500">
                Prochain passage à {selectedStop?.name}
              </p>
              <p className="text-2xl font-extrabold font-mono text-slate-950 tabular-nums mt-0.5 flex items-center gap-1.5">
                <Clock className="w-5 h-5 text-amber-600" />
                {estimatedAtStop} min
              </p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Affluence actuelle
              </p>
              <CrowdingBadge level={line.crowding} size="md" />
            </div>
          </div>

          <p className="text-xs text-slate-500 border-t border-slate-100 pt-2.5">
            {line.lastUpdatedText} · {line.frequencyText}
          </p>

          {/* Action principale évidente */}
          <button
            type="button"
            onClick={() => onReportCrowding(line.id, selectedStopId)}
            className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Megaphone className="w-5 h-5 stroke-[2.2]" />
            <span>Signaler l’affluence</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenReservation(line)}
            className="w-full min-h-[52px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
          >
            <Bus className="w-5 h-5" />
            <span>Réserver votre place</span>
          </button>
        </section>

        {/* Liste des arrêts de la ligne */}
        <section aria-label="Liste des arrêts" className="flex flex-col gap-2">
          <h2 className="text-sm font-bold text-slate-900 px-0.5">
            Arrêts de la ligne ({line.stops.length})
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {line.stops.map((stopId, idx) => {
              const stop = STOP_BY_ID[stopId];
              if (!stop) return null;
              const isSelected = stopId === selectedStopId;
              const isFirst = idx === 0;
              const isLast = idx === line.stops.length - 1;

              return (
                <button
                  key={stopId}
                  type="button"
                  onClick={() => setSelectedStopId(stopId)}
                  aria-pressed={isSelected}
                  className={`w-full min-h-[52px] px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer touch-manipulation ${
                    isSelected ? 'bg-amber-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full border-2 shrink-0"
                      style={{
                        borderColor: line.color,
                        backgroundColor: isSelected ? line.color : '#FFFFFF',
                      }}
                    />
                    <div className="min-w-0">
                      <p
                        className={`text-sm truncate ${
                          isSelected
                            ? 'font-bold text-slate-950'
                            : 'font-medium text-slate-800'
                        }`}
                      >
                        {stop.name}
                      </p>
                      {(isFirst || isLast) && (
                        <p className="text-xs text-slate-500">
                          {isFirst ? 'Départ' : 'Terminus'}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums shrink-0 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {line.waitTimeMin + idx * 3} min
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
