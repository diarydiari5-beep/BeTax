import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plus,
  ShieldAlert,
  X,
} from 'lucide-react';
import { LineBadge } from '../components/LineBadge';
import { FreshnessBadge } from '../components/FreshnessBadge';
import { ANTANANARIVO_STOPS } from '../data/mockTransitData';
import {
  IncidentReport,
  IncidentType,
  TransitLine,
} from '../types/transit';

interface AlertsScreenProps {
  incidents: IncidentReport[];
  lines: TransitLine[];
  onAddIncident: (
    lineNumber: string,
    type: IncidentType,
    location: string
  ) => void;
}

const DELAY_TYPES: Exclude<IncidentType, 'Affluence signalée'>[] = [
  'Retard',
  'Embouteillage',
  'Véhicule en panne',
];

export function AlertsScreen({
  incidents,
  lines,
  onAddIncident,
}: AlertsScreenProps) {
  const [filterLine, setFilterLine] = useState<string>('all');
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const [delayLine, setDelayLine] = useState(lines[0]?.number || '27');
  const [delayType, setDelayType] =
    useState<Exclude<IncidentType, 'Affluence signalée'>>('Retard');
  const [delayStop, setDelayStop] = useState(ANTANANARIVO_STOPS[0].name);
  const [isSending, setIsSending] = useState(false);
  const [justPublished, setJustPublished] = useState(false);

  const filteredIncidents =
    filterLine === 'all'
      ? incidents
      : incidents.filter((inc) => inc.lineNumber === filterLine);

  const handlePublishDelay = () => {
    setIsSending(true);
    window.setTimeout(() => {
      onAddIncident(delayLine, delayType, delayStop);
      setIsSending(false);
      setIsSheetOpen(false);
      setJustPublished(true);
      window.setTimeout(() => setJustPublished(false), 3500);
    }, 400);
  };

  // Le badge attend un ISO complet : on reconstruit un horodatage valide
  // à partir de l'heure "HH:MM" du dernier signalement (aujourd'hui).
  const latestUpdateIso = (() => {
    const latest = incidents[0];
    if (!latest) return null;
    const [hours, minutes] = latest.time.split(':').map(Number);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date.toISOString();
  })();

  const verifiedChip = (status: IncidentReport['verified'] | undefined) => {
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
  };

  return (
    <div className="relative flex flex-col h-full min-h-0">
      <header className="px-4 pt-5 pb-3 shrink-0">
        <div>
          <h1 className="text-xl font-extrabold text-slate-950">
            Perturbations et retards
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Signalements récents des usagers à Antananarivo
          </p>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          {latestUpdateIso ? (
            <FreshnessBadge
              updatedAt={latestUpdateIso}
              label="Dernier signalement"
            />
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            aria-label="Signaler un retard"
            className="min-h-[44px] px-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-bold text-xs flex items-center gap-1.5 shrink-0 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Signaler</span>
          </button>
        </div>
      </header>

      {justPublished && (
        <div
          role="status"
          className="mx-4 mb-3 shrink-0 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-800"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Merci, votre signalement a été ajouté au fil.</span>
        </div>
      )}

      <div
        role="group"
        aria-label="Filtrer par ligne"
        className="px-4 pb-3 shrink-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-snap-x scroll-pl-4 scroll-pr-4"
      >
        <button
          type="button"
          onClick={() => setFilterLine('all')}
          aria-pressed={filterLine === 'all'}
          className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold transition-colors shrink-0 snap-item touch-manipulation cursor-pointer ${
            filterLine === 'all'
              ? 'bg-slate-950 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          Toutes
        </button>
        {lines.map((line) => (
          <button
            key={line.id}
            type="button"
            onClick={() => setFilterLine(line.number)}
            aria-pressed={filterLine === line.number}
            className={`min-h-[44px] px-3.5 rounded-xl text-xs font-mono font-bold transition-colors shrink-0 snap-item touch-manipulation cursor-pointer ${
              filterLine === line.number
                ? 'bg-slate-950 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Ligne {line.number}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 pb-6 flex flex-col gap-2.5" aria-live="polite">
        {filteredIncidents.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
            <AlertTriangle className="w-7 h-7 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-800">
              {filterLine === 'all'
                ? 'Aucune perturbation signalée'
                : `Aucune perturbation signalée sur la ligne ${filterLine}`}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Le trafic semble fluide pour le moment.
            </p>
          </div>
        ) : (
          filteredIncidents.map((inc) => (
            <article
              key={inc.id}
              className="bg-white rounded-2xl border border-slate-200 p-3.5 flex items-start gap-3"
            >
              <LineBadge
                number={inc.lineNumber}
                color={inc.lineColor}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-extrabold text-slate-950 min-w-0">
                    {inc.type}
                  </p>
                  {verifiedChip(inc.verified)}
                </div>
                <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">
                  {inc.location} · {inc.description}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 mt-1.5">
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {inc.time} · {inc.relativeTime}
                  </p>
                  {inc.reportCount && inc.reportCount > 0 && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200"
                    >
                      <ShieldAlert className="w-3 h-3 shrink-0" />
                      {inc.reportCount} confirmations
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {isSheetOpen && (
        <div
          className="absolute inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] flex items-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delay-sheet-title"
        >
          <div className="w-full max-h-full overflow-y-auto scroll-touch bg-white rounded-t-3xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <h2
                id="delay-sheet-title"
                className="text-lg font-extrabold text-slate-950"
              >
                Signaler une perturbation
              </h2>
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                aria-label="Fermer"
                className="min-w-[44px] min-h-[44px] -mr-2 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer touch-manipulation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">
                Ligne concernée
              </span>
              <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-snap-x">
                {lines.map((line) => (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => setDelayLine(line.number)}
                    aria-pressed={delayLine === line.number}
                    aria-label={`Ligne ${line.number}`}
                    className={`min-h-[44px] min-w-[52px] px-3 rounded-xl font-mono font-bold text-sm border cursor-pointer shrink-0 snap-item touch-manipulation ${
                      delayLine === line.number
                        ? 'text-white border-transparent'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                    style={{
                      backgroundColor:
                        delayLine === line.number ? line.color : undefined,
                    }}
                  >
                    {line.number}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">
                Type de perturbation
              </span>
              <div className="grid grid-cols-3 gap-2">
                {DELAY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDelayType(type)}
                    aria-pressed={delayType === type}
                    className={`min-h-[48px] px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer touch-manipulation ${
                      delayType === type
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="delay-stop-select"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Lieu / Arrêt
              </label>
              <select
                id="delay-stop-select"
                value={delayStop}
                onChange={(e) => setDelayStop(e.target.value)}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-base font-semibold text-slate-900"
              >
                {ANTANANARIVO_STOPS.map((stop) => (
                  <option key={stop.id} value={stop.name}>
                    {stop.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={isSending}
              aria-busy={isSending}
              onClick={handlePublishDelay}
              className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-base flex items-center justify-center gap-2 cursor-pointer touch-manipulation"
            >
              {isSending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Publication...</span>
                </>
              ) : (
                <span>Publier le signalement</span>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
