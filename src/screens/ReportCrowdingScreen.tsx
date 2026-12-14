import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  Send,
  Users,
} from 'lucide-react';
import { CROWDING_META } from '../components/CrowdingBadge';
import { LineBadge } from '../components/LineBadge';
import { STOP_BY_ID } from '../data/mockTransitData';
import { CrowdingLevel, TransitLine } from '../types/transit';

interface ReportCrowdingScreenProps {
  lines: TransitLine[];
  initialLineId: string;
  initialStopId: string;
  onSubmitReport: (
    lineId: string,
    stopId: string,
    crowding: CrowdingLevel
  ) => void;
  onReturnHome: () => void;
  onViewLineDetail: (lineId: string) => void;
}

const CROWDING_OPTIONS: {
  level: CrowdingLevel;
  icon: typeof CheckCircle2;
  activeBorder: string;
  activeBg: string;
  iconColor: string;
}[] = [
  {
    level: 'low',
    icon: CheckCircle2,
    activeBorder: 'border-emerald-600 ring-2 ring-emerald-200',
    activeBg: 'bg-emerald-50',
    iconColor: 'text-emerald-700',
  },
  {
    level: 'medium',
    icon: Users,
    activeBorder: 'border-orange-500 ring-2 ring-orange-200',
    activeBg: 'bg-orange-50',
    iconColor: 'text-orange-700',
  },
  {
    level: 'high',
    icon: AlertCircle,
    activeBorder: 'border-red-600 ring-2 ring-red-200',
    activeBg: 'bg-red-50',
    iconColor: 'text-red-700',
  },
];

export function ReportCrowdingScreen({
  lines,
  initialLineId,
  initialStopId,
  onSubmitReport,
  onReturnHome,
  onViewLineDetail,
}: ReportCrowdingScreenProps) {
  const [selectedLineId, setSelectedLineId] = useState(
    initialLineId || lines[0]?.id || 'line-27'
  );
  const currentLine =
    lines.find((l) => l.id === selectedLineId) || lines[0];

  const [selectedStopId, setSelectedStopId] = useState(() => {
    if (currentLine?.stops.includes(initialStopId)) return initialStopId;
    return currentLine?.stops[0] || 'analakely';
  });

  const [selectedCrowding, setSelectedCrowding] =
    useState<CrowdingLevel | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Synchroniser si l'utilisateur arrive depuis une nouvelle ligne
  useEffect(() => {
    if (initialLineId) {
      setSelectedLineId(initialLineId);
      const lineObj = lines.find((l) => l.id === initialLineId);
      if (lineObj) {
        setSelectedStopId(
          lineObj.stops.includes(initialStopId)
            ? initialStopId
            : lineObj.stops[0]
        );
      }
      setIsConfirmed(false);
    }
  }, [initialLineId, initialStopId, lines]);

  const handleLineChange = (lineId: string) => {
    setSelectedLineId(lineId);
    const lineObj = lines.find((l) => l.id === lineId);
    if (lineObj && !lineObj.stops.includes(selectedStopId)) {
      setSelectedStopId(lineObj.stops[0]);
    }
  };

  const handleSubmit = () => {
    if (!selectedCrowding || !currentLine) return;
    setIsSending(true);
    window.setTimeout(() => {
      onSubmitReport(currentLine.id, selectedStopId, selectedCrowding);
      setIsSending(false);
      setIsConfirmed(true);
    }, 450);
  };

  if (isConfirmed && currentLine && selectedCrowding) {
    const stopName = STOP_BY_ID[selectedStopId]?.name || 'Arrêt';
    const crowdingLabel = CROWDING_META[selectedCrowding].label;

    return (
      <div className="h-full overflow-y-auto scroll-touch no-scrollbar">
        <div
          className="min-h-full flex flex-col items-center justify-center px-6 py-8 text-center"
          role="status"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
            <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-950 leading-tight">
            Merci, vous aidez les autres usagers !
          </h1>
          <p className="text-sm text-slate-600 mt-2.5 max-w-[280px]">
            Votre signalement est déjà visible sur la ligne et dans les alertes.
          </p>

          <div className="w-full bg-white rounded-2xl border border-slate-200 p-4 mt-6 flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3 min-w-0">
              <LineBadge
                number={currentLine.number}
                color={currentLine.color}
                size="md"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-950 truncate">
                  {stopName}
                </p>
                <p className="text-xs text-slate-600">
                  Affluence : {crowdingLabel}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-700 shrink-0">
              Publié
            </span>
          </div>

          <div className="w-full flex flex-col gap-2.5 mt-7">
            <button
              type="button"
              onClick={onReturnHome}
              className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-bold text-base transition-all cursor-pointer touch-manipulation"
            >
              Retour à l’accueil
            </button>
            <button
              type="button"
              onClick={() => onViewLineDetail(currentLine.id)}
              className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm transition-colors cursor-pointer touch-manipulation"
            >
              Voir la ligne {currentLine.number} mise à jour
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col px-4 pt-5 pb-6 gap-5">
      <header>
        <h1 className="text-xl font-extrabold text-slate-950">
          Signaler l’affluence
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Un geste rapide pour aider les prochains voyageurs.
        </p>
      </header>

      {/* 1. Choix de la ligne */}
      <section aria-label="Choisir la ligne" className="flex flex-col gap-2">
        <span className="text-xs font-bold text-slate-700">1. Ligne</span>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-snap-x pb-1">
          {lines.map((line) => {
            const isSelected = line.id === currentLine?.id;
            return (
              <button
                key={line.id}
                type="button"
                onClick={() => handleLineChange(line.id)}
                aria-pressed={isSelected}
                aria-label={`Ligne ${line.number}`}
                className={`min-h-[48px] min-w-[60px] px-3 rounded-xl font-mono font-bold text-base border transition-all flex items-center justify-center shrink-0 snap-item cursor-pointer touch-manipulation ${
                  isSelected
                    ? 'text-white border-transparent shadow-sm scale-[1.02]'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
                style={
                  isSelected ? { backgroundColor: line.color } : undefined
                }
              >
                {line.number}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Choix de l'arrêt */}
      <section aria-label="Choisir l'arrêt" className="flex flex-col gap-2">
        <label
          htmlFor="report-stop-select"
          className="text-xs font-bold text-slate-700"
        >
          2. Arrêt
        </label>
        <div className="relative">
          <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            id="report-stop-select"
            value={selectedStopId}
            onChange={(e) => setSelectedStopId(e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-base font-semibold text-slate-900 focus:border-slate-900 focus:outline-none cursor-pointer"
          >
            {currentLine?.stops.map((stopId) => {
              const stop = STOP_BY_ID[stopId];
              return (
                <option key={stopId} value={stopId}>
                  {stop ? stop.name : stopId}
                </option>
              );
            })}
          </select>
        </div>
      </section>

      {/* 3. Niveau d'affluence en 1 geste */}
      <section
        aria-label="Choisir le niveau d'affluence"
        className="flex flex-col gap-2.5"
      >
        <span className="text-xs font-bold text-slate-700">
          3. Places dans le taxi-be
        </span>
        <div className="flex flex-col gap-2.5">
          {CROWDING_OPTIONS.map((opt) => {
            const meta = CROWDING_META[opt.level];
            const Icon = opt.icon;
            const isSelected = selectedCrowding === opt.level;

            return (
              <button
                key={opt.level}
                type="button"
                onClick={() => setSelectedCrowding(opt.level)}
                aria-pressed={isSelected}
                className={`w-full min-h-[68px] rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 text-left transition-all active:scale-[0.99] cursor-pointer touch-manipulation ${
                  isSelected
                    ? `${opt.activeBg} ${opt.activeBorder}`
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-white shadow-xs' : meta.bgClass
                    } ${opt.iconColor}`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-extrabold text-slate-950">
                      {meta.label}
                    </p>
                    <p className="text-xs text-slate-600">{meta.detail}</p>
                  </div>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'border-slate-950 bg-slate-950'
                      : 'border-slate-300'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-white" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Action principale Envoyer */}
      <button
        type="button"
        disabled={!selectedCrowding || isSending}
        aria-busy={isSending}
        onClick={handleSubmit}
        className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 disabled:bg-slate-200 disabled:text-slate-500 active:scale-[0.98] text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed mt-1 touch-manipulation"
      >
        {isSending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Envoi...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>Envoyer</span>
          </>
        )}
      </button>
    </div>
  );
}
