import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Bus, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { INITIAL_LINES, STOP_BY_ID, LINE_SEATS } from '../data/mockTransitData';
import { TransitLine } from '../types/transit';
import { SeatMap } from '../components/SeatMap';
import { ReservationForm } from '../components/ReservationForm';

interface ReservationScreenProps {
  onBack: () => void;
}

export function ReservationScreen({ onBack }: ReservationScreenProps) {
  const [line, setLine] = useState<TransitLine | null>(INITIAL_LINES[0]);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [reservation, setReservation] = useState<any>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // À l'ouverture du formulaire, on repart du haut du contenu (le formulaire
  // remplace la sélection de siège sur un écran plus long).
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [showForm]);

  const seats = line ? LINE_SEATS[parseInt(line.number)] : [];
  const fare = line?.baseFare ?? 1200;

  if (confirmed && reservation) {
    return (
      <div className="h-full overflow-y-auto scroll-touch no-scrollbar">
        <div
          className="min-h-full flex flex-col items-center justify-center px-6 py-8 text-center"
          role="status"
        >
          <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 shadow-lg">
            <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-950 mb-2">
            Réservation confirmée !
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Votre place dans le taxi-be ligne {line?.number} est réservée.
          </p>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 w-full max-w-xs shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-sm text-slate-600">Ligne</span>
              <span className="text-sm font-bold text-slate-900">{reservation.lineNumber}</span>
            </div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-sm text-slate-600 shrink-0">Trajet</span>
              <span className="text-sm font-bold text-slate-900 truncate">
                {reservation.stopFrom} → {reservation.stopTo}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-sm text-slate-600">Siège</span>
              <span className="text-sm font-bold text-amber-700">#{reservation.seatNumber}</span>
            </div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-sm text-slate-600">Tarif</span>
              <span className="text-sm font-bold text-slate-900">
                {reservation.fare.toLocaleString('fr-MG')} Ar
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-sm text-slate-600 shrink-0">Paiement</span>
              <span className="text-sm font-bold text-slate-900 text-right">
                {reservation.paymentMethod === 'especes' ? 'Espèces (à bord)' : reservation.paymentMethod.replace('_', ' ')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-emerald-700">
                {reservation.paymentStatus === 'paid' ? 'Payé' : 'À payer à bord'}
              </span>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-2 w-full max-w-xs">
            <button
              type="button"
              onClick={onBack}
              className="btn-primary touch-manipulation"
            >
              <Bus className="w-4 h-4" />
              Nouveau trajet
            </button>
            <button
              type="button"
              onClick={() => setConfirmed(false)}
              className="btn-secondary touch-manipulation"
            >
              Consulter mes réservations
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-20 bg-slate-50/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour"
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-200/70 active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-slate-950 truncate">
            Réservation en ligne
          </h1>
          <p className="text-xs text-slate-600 truncate">
            Réservez votre place dans le taxi-be avant d'arriver à l'arrêt.
          </p>
        </div>
      </header>

      <div
        ref={contentRef}
        className="px-4 py-4 flex-1 overflow-y-auto scroll-touch"
      >
        {showForm && line && (
          <ReservationForm
            line={line}
            seatNumber={selectedSeat!}
            fare={fare}
            onSubmit={(res: any) => {
              setReservation(res);
              setConfirmed(true);
            }}
            onCancel={() => setShowForm(false)}
          />
        )}
        {!showForm && (
          <div className="space-y-4">
            <section>
              <h2 className="text-sm font-bold text-slate-900 mb-3">
                Choisir la ligne
              </h2>
              <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-snap-x pb-1">
                {INITIAL_LINES.map((l) => {
                  const isSelected = line?.id === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLine(l)}
                      aria-pressed={isSelected}
                      aria-label={`Ligne ${l.number}`}
                      className={`min-w-[80px] min-h-[44px] px-3 rounded-xl font-mono font-bold text-sm border transition-all flex items-center justify-center shrink-0 snap-item cursor-pointer touch-manipulation ${
                        isSelected
                          ? `text-white border-transparent shadow-sm scale-[1.02]`
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                      }`}
                      style={{ backgroundColor: isSelected ? l.color : undefined }}
                    >
                      {l.number}
                    </button>
                  );
                })}
              </div>
            </section>

            {line && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-tighter">
                      Ligne {line.number}
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {line.routeSummary}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${
                      line.crowding === 'low'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : line.crowding === 'medium'
                          ? 'bg-orange-50 text-orange-800 border-orange-200'
                          : 'bg-red-50 text-red-800 border-red-200'
                    }`}
                  >
                    {line.crowding === 'low' ? 'Faible' : line.crowding === 'medium' ? 'Moyen' : 'Élevé'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Tarif : {line.baseFare.toLocaleString('fr-MG')} Ar ·{' '}
                  {line.waitTimeMin} min d'attente estimée
                </p>
                <SeatMap
                  lineNumber={line.number}
                  seats={seats}
                  selectedSeat={selectedSeat}
                  onSelectSeat={setSelectedSeat}
                  fare={fare}
                />
                {selectedSeat && (
                  <button
                    type="button"
                    onClick={() => setShowForm(true)}
                    className="btn-primary mt-5"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Réserver ce siège</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
