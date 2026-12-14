import { CheckCircle2 } from 'lucide-react';
import { Seat } from '../types/transit';

interface SeatMapProps {
  lineNumber: string;
  seats: Seat[];
  selectedSeat: number | null;
  onSelectSeat: (seatNumber: number) => void;
  fare: number;
}

const STATUS_META: Record<Seat['status'], { label: string; bg: string; border: string; text: string }> = {
  available: { label: 'Libre', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700' },
  occupied: { label: 'Pris', bg: 'bg-slate-100', border: 'border-slate-200', text: 'text-slate-400' },
  selected: { label: 'Choisi', bg: 'bg-amber-100', border: 'border-amber-400', text: 'text-amber-800' },
};

/** Un siège : cible tactile d'au moins 44 × 44 px (norme WCAG 2.5.5). */
function SeatButton({
  seat,
  isSelected,
  isWindow,
  onSelect,
}: {
  seat: Seat;
  isSelected: boolean;
  isWindow: boolean;
  onSelect: (seatNumber: number) => void;
}) {
  const meta = STATUS_META[seat.status];
  const isOccupied = seat.status === 'occupied';
  const label = `Siège ${seat.number} — ${isSelected ? 'choisi' : meta.label}${
    isWindow ? ', côté fenêtre' : ''
  }`;

  return (
    <button
      type="button"
      onClick={() => (isOccupied ? null : onSelect(seat.number))}
      disabled={isOccupied}
      aria-pressed={isSelected}
      aria-label={label}
      title={label}
      className={`w-11 h-11 rounded-lg flex items-center justify-center text-xs font-bold touch-manipulation transition-all active:scale-90 ${
        isSelected
          ? 'bg-amber-600 text-white shadow-[0_0_12px_rgba(245,158,11,0.5)]'
          : `${meta.bg} ${meta.border} ${meta.text}`
      } ${isWindow ? 'ring-1 ring-amber-200' : ''} ${
        isOccupied ? 'cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      {seat.number}
    </button>
  );
}

export function SeatMap({
  lineNumber,
  seats,
  selectedSeat,
  onSelectSeat,
  fare,
}: SeatMapProps) {
  const occupied = seats.filter((s) => s.status === 'occupied').length;
  const available = seats.filter((s) => s.status === 'available').length;

  // Rangées de 4 places (2 + allée + 2), comme un taxi-be.
  // Découper les sièges réellement présents évite une moitié de plan vide.
  const rows: Seat[][] = [];
  for (let i = 0; i < seats.length; i += 4) {
    rows.push(seats.slice(i, i + 4));
  }

  const renderSide = (rowSeats: Seat[], startPos: number) =>
    rowSeats.map((seat, i) => {
      const pos = startPos + i;
      return (
        <SeatButton
          key={seat.number}
          seat={seat}
          isSelected={selectedSeat === seat.number}
          isWindow={pos === 0 || pos === 3}
          onSelect={onSelectSeat}
        />
      );
    });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-4 sm:mb-5">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold text-slate-950">
            Choisir votre place
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Taxi-be Ligne {lineNumber} · {occupied} prises · {available} libres
          </p>
        </div>
        <span className="text-sm font-bold text-slate-900 flex items-center gap-1 shrink-0">
          {fare.toLocaleString('fr-MG')} Ar
        </span>
      </div>

      {/* Légende */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-5 px-1">
        {Object.entries(STATUS_META).map(([key, meta]) => (
          <span key={key} className="flex items-center gap-1.5 text-xs">
            <span
              className={`w-3.5 h-3.5 rounded ${meta.bg} ${meta.border}`}
              aria-hidden="true"
            />
            <span
              className={`${
                meta.text === 'text-emerald-700'
                  ? 'text-emerald-700'
                  : meta.text === 'text-amber-800'
                    ? 'text-amber-800'
                    : 'text-slate-400'
              }`}
            >
              {meta.label}
            </span>
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Anneau = fenêtre
        </span>
      </div>

      {/* Plan : rangées de 2 places + allée + 2 places */}
      <div
        className="flex flex-col items-center gap-2"
        role="group"
        aria-label="Plan des sièges du taxi-be"
      >
        {rows.map((row, index) => (
          <div key={index} className="flex items-center gap-2 sm:gap-3">
            <div className="flex gap-2">{renderSide(row.slice(0, 2), 0)}</div>
            {row.length > 2 && (
              <>
                <div
                  className="w-3.5 h-11 bg-slate-100 rounded"
                  aria-hidden="true"
                />
                <div className="flex gap-2">
                  {renderSide(row.slice(2, 4), 2)}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Résumé */}
      <div aria-live="polite">
        {selectedSeat && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Siège sélectionné</span>
              <span className="text-sm font-bold text-slate-900">
                #{selectedSeat}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Tarif</span>
              <span className="text-sm font-bold text-amber-700">
                {fare.toLocaleString('fr-MG')} Ar
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
