import { useState } from 'react';
import { Bus, CreditCard, MapPin, Phone, User, Clock } from 'lucide-react';
import { TransitLine, PaymentMethod, PaymentStatus, ReservationStatus } from '../types/transit';

interface ReservationFormProps {
  line: TransitLine;
  onSubmit: (reservation: any) => void;
  onCancel: () => void;
  seatNumber: number;
  fare: number;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: any }[] = [
  { id: 'orange_money', label: 'Orange Money', icon: CreditCard },
  { id: 'airtel_money', label: 'Airtel Money', icon: CreditCard },
  { id: 'especes', label: 'Espèces (à bord)', icon: MapPin },
];

export function ReservationForm({
  line,
  onSubmit,
  onCancel,
  seatNumber,
  fare,
}: ReservationFormProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('especes');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmit({
        id: `res-${Date.now()}`,
        lineNumber: line.number,
        lineColor: line.color,
        stopFrom: '67 Ha',
        stopTo: 'Ankatso (Université)',
        passengerName: name,
        passengerContact: contact,
        seatNumber,
        fare,
        status: 'confirmed' as ReservationStatus,
        paymentMethod,
        paymentStatus: paymentMethod === 'especes' ? 'unpaid' : 'paid',
        createdAt: new Date().toISOString(),
        travelDate: new Date().toISOString().split('T')[0],
      });
      setIsSubmitting(false);
    }, 700);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-lg">
      <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6">
        <div className="min-w-0">
          <h2 className="text-xl font-extrabold text-slate-950">
            Réserver votre place
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Taxi-be Ligne {line.number} · {line.routeSummary}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Annuler la réservation"
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 active:scale-95 cursor-pointer shrink-0"
        >
          <Bus className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="res-passenger-name"
            className="block text-xs font-bold text-slate-700 uppercase tracking-tighter"
          >
            Votre nom
          </label>
          <div className="relative">
            <input
              id="res-passenger-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Rado Rakoto"
              autoComplete="name"
              enterKeyHint="next"
              className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white pl-4 pr-10 text-base font-semibold text-slate-900 focus:border-amber-600 focus:outline-none"
            />
            <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="res-passenger-phone"
            className="block text-xs font-bold text-slate-700 uppercase tracking-tighter"
          >
            Téléphone
          </label>
          <div className="relative">
            <input
              id="res-passenger-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="done"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+261 34 00 000 00"
              className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white pl-4 pr-10 text-base font-semibold text-slate-900 focus:border-amber-600 focus:outline-none"
            />
            <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-tighter">
            Siège n°{seatNumber}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-600">Tarif :</span>
            <span className="font-bold text-amber-700">{fare.toLocaleString('fr-MG')} Ar</span>
          </div>
        </div>

        <div className="space-y-2">
          <span
            id="res-payment-label"
            className="block text-xs font-bold text-slate-700 uppercase tracking-tighter"
          >
            Moyen de paiement
          </span>
          <div
            className="grid grid-cols-3 gap-2"
            role="radiogroup"
            aria-labelledby="res-payment-label"
          >
            {PAYMENT_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = paymentMethod === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[56px] rounded-xl flex flex-col items-center justify-center gap-1 px-1 border cursor-pointer transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-amber-50 border-amber-200 text-amber-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-tight text-center">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
          {paymentMethod !== 'especes' && (
            <div
              role="status"
              className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800"
            >
              Paiement confirmé par Mobile Money. Votre place est garantie.
            </div>
          )}
        </div>

        <div className="mt-4 text-xs text-slate-500 flex items-center gap-2">
          <Clock className="w-3 h-3 shrink-0" />
          <span>Confirmation envoyée au conducteur dès le paiement.</span>
        </div>

        <button
          type="submit"
          disabled={!name || !contact || isSubmitting}
          aria-busy={isSubmitting}
          className="btn-primary mt-2"
        >
          {isSubmitting ? (
            <>
              <Bus className="w-4 h-4 animate-spin" />
              <span>Confirmation...</span>
            </>
          ) : (
            <>
              <Bus className="w-4 h-4" />
              <span>Confirmer la réservation</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
