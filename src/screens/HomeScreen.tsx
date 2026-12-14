import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpDown,
  Bus,
  ChevronRight,
  Loader2,
  MapPin,
  Navigation,
  Search,
  Star,
} from 'lucide-react';
import {
  ANTANANARIVO_STOPS,
  INITIAL_LINES,
} from '../data/mockTransitData';
import { FavoriteRoute, IncidentReport, TransitLine } from '../types/transit';

interface HomeScreenProps {
  userName: string;
  isGuest: boolean;
  origin: string;
  destination: string;
  onChangeOrigin: (val: string) => void;
  onChangeDestination: (val: string) => void;
  onSearch: (origin: string, destination: string) => void;
  favorites: FavoriteRoute[];
  latestIncident?: IncidentReport;
  onOpenAlerts: () => void;
  onOpenReservation: (line: TransitLine) => void;
  onOpenTraffic: () => void;
}

export function HomeScreen({
  userName,
  isGuest,
  origin,
  destination,
  onChangeOrigin,
  onChangeDestination,
  onSearch,
  favorites,
  latestIncident,
  onOpenAlerts,
  onOpenReservation,
  onOpenTraffic,
}: HomeScreenProps) {
  const [activeField, setActiveField] = useState<'origin' | 'destination' | null>(
    null
  );
  const [isSearching, setIsSearching] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    window.setTimeout(() => {
      setIsSearching(false);
      onSearch(origin, destination);
    }, 400);
  };

  const handleFavoriteClick = (fav: FavoriteRoute) => {
    onChangeOrigin(fav.origin);
    onChangeDestination(fav.destination);
    setIsSearching(true);
    window.setTimeout(() => {
      setIsSearching(false);
      onSearch(fav.origin, fav.destination);
    }, 350);
  };

  const handleSwap = () => {
    const prevOrigin = origin;
    onChangeOrigin(destination);
    onChangeDestination(prevOrigin);
  };

  const suggestions = ANTANANARIVO_STOPS.map((s) => s.name).filter((name) => {
    const query =
      activeField === 'origin'
        ? origin.toLowerCase()
        : activeField === 'destination'
          ? destination.toLowerCase()
          : '';
    if (!query) return true;
    return name.toLowerCase().includes(query);
  });

  return (
    <div className="flex flex-col gap-5 px-4 pt-5 pb-6">
      {/* Salutation */}
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 truncate">
            {isGuest ? 'Bonjour' : `Bonjour ${userName}`}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Trouvez un taxi-be libre avant d’aller à l’arrêt.
          </p>
        </div>
      </header>

      {/* Bandeau d'alerte perturbation si une perturbation est en cours */}
      {latestIncident && (
        <button
          type="button"
          onClick={onOpenAlerts}
          className="w-full min-h-[52px] rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-amber-100/80 active:scale-[0.99] transition-all cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400/30 text-amber-900 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-950 truncate">
                {latestIncident.type} · Ligne {latestIncident.lineNumber}
              </p>
              <p className="text-xs text-slate-700 truncate">
                {latestIncident.location} · {latestIncident.relativeTime}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-600 shrink-0" />
        </button>
      )}

      {/* Accès rapides : Réservation et Trafic */}
      <section
        aria-label="Accès rapides"
        className="grid grid-cols-1 @min-[480px]:grid-cols-2 gap-3"
      >
        <button
          type="button"
          onClick={() => {
            const line = INITIAL_LINES.find((l) => l.number === '27');
            if (line) onOpenReservation(line);
          }}
          className="min-h-[72px] rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 px-4 py-3.5 flex items-center gap-3 shadow-lg shadow-amber-200/50 active:scale-[0.99] transition-transform cursor-pointer touch-manipulation"
        >
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
            <Bus className="w-5 h-5 text-amber-900" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-950 leading-tight">
              Réserver un siège
            </p>
            <p className="text-xs text-amber-100 font-semibold uppercase tracking-tighter">
              Taxi-be ligne 27
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-amber-100 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onOpenTraffic}
          className="min-h-[72px] rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-3.5 flex items-center gap-3 shadow-lg shadow-slate-200/50 active:scale-[0.99] transition-transform cursor-pointer touch-manipulation"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white leading-tight">
              Trafic en direct
            </p>
            <p className="text-xs text-slate-200 font-semibold uppercase tracking-tighter">
              Axes et embouteillages
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
        </button>
      </section>

      {/* Action principale : Recherche de trajet */}
      <section aria-label="Rechercher un trajet">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col gap-3"
        >
          <div className="relative flex flex-col gap-2.5">
            {/* Point de départ */}
            <div className="relative">
              <label htmlFor="home-origin" className="sr-only">
                Point de départ
              </label>
              <Navigation className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="home-origin"
                type="text"
                value={origin}
                autoComplete="off"
                enterKeyHint="next"
                aria-controls="home-stop-suggestions"
                aria-expanded={activeField === 'origin'}
                onFocus={() => setActiveField('origin')}
                onChange={(e) => {
                  onChangeOrigin(e.target.value);
                  setActiveField('origin');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setActiveField(null);
                }}
                placeholder="Point de départ (ex. 67 Ha)"
                className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-11 text-base text-slate-950 placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none"
              />
            </div>

            {/* Bouton inverser */}
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Inverser le départ et la destination"
              className="absolute right-1 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center shadow-xs hover:bg-slate-50 active:scale-95 cursor-pointer touch-manipulation"
            >
              <ArrowUpDown className="w-4 h-4" />
            </button>

            {/* Destination */}
            <div className="relative">
              <label htmlFor="home-destination" className="sr-only">
                Destination
              </label>
              <MapPin className="w-4 h-4 text-amber-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="home-destination"
                type="text"
                value={destination}
                autoComplete="off"
                enterKeyHint="search"
                aria-controls="home-stop-suggestions"
                aria-expanded={activeField === 'destination'}
                onFocus={() => setActiveField('destination')}
                onChange={(e) => {
                  onChangeDestination(e.target.value);
                  setActiveField('destination');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setActiveField(null);
                }}
                placeholder="Destination (ex. Ankatso)"
                className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-11 text-base text-slate-950 placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Suggestions rapides d'arrêts d'Antananarivo */}
          {activeField && (
            <div
              id="home-stop-suggestions"
              className="pt-1"
              role="group"
              aria-label="Arrêts suggérés"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-slate-500">
                  Arrêts fréquents à Antananarivo
                </span>
                <button
                  type="button"
                  onClick={() => setActiveField(null)}
                  className="min-h-[44px] px-2 -mr-2 rounded-lg text-xs font-semibold text-slate-600 underline underline-offset-2 cursor-pointer touch-manipulation"
                >
                  Fermer
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(suggestions.length > 0
                  ? suggestions
                  : ANTANANARIVO_STOPS.map((s) => s.name)
                )
                  .slice(0, 6)
                  .map((stopName) => (
                    <button
                      key={stopName}
                      type="button"
                      onClick={() => {
                        if (activeField === 'origin') {
                          onChangeOrigin(stopName);
                        } else {
                          onChangeDestination(stopName);
                        }
                        setActiveField(null);
                      }}
                      className="min-h-[44px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-xs font-semibold text-slate-800 transition-colors cursor-pointer touch-manipulation"
                    >
                      {stopName}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSearching}
            aria-busy={isSearching}
            className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-75 touch-manipulation"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Recherche des lignes...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5 stroke-[2.2]" />
                <span>Rechercher</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Raccourcis vers les trajets favoris */}
      <section aria-label="Trajets favoris" className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-bold text-slate-900">
            Trajets favoris
          </h2>
          <span className="text-xs text-slate-500">Accès rapide</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {favorites.map((fav) => (
            <button
              key={fav.id}
              type="button"
              onClick={() => handleFavoriteClick(fav)}
              className="w-full min-h-[68px] rounded-2xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-slate-300 active:scale-[0.99] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-950 truncate">
                    {fav.label}
                  </p>
                  <p className="text-xs text-slate-600 truncate mt-0.5">
                    {fav.origin} → {fav.destination} · Lignes{' '}
                    {fav.lineNumbers.join(', ')}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
