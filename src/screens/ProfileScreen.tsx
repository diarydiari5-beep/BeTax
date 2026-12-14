import { ArrowRight, History, LogOut, Star } from 'lucide-react';
import { CrowdingBadge } from '../components/CrowdingBadge';
import { LineBadge } from '../components/LineBadge';
import { INITIAL_LINES } from '../data/mockTransitData';
import { FavoriteRoute, UserReportEntry } from '../types/transit';

interface ProfileScreenProps {
  userName: string;
  userContact: string;
  isGuest: boolean;
  favorites: FavoriteRoute[];
  history: UserReportEntry[];
  onSelectFavorite: (fav: FavoriteRoute) => void;
  onLogout: () => void;
}

export function ProfileScreen({
  userName,
  userContact,
  isGuest,
  favorites,
  history,
  onSelectFavorite,
  onLogout,
}: ProfileScreenProps) {
  const getLineColor = (num: string) =>
    INITIAL_LINES.find((l) => l.number === num)?.color || '#334155';

  return (
    <div className="flex flex-col px-4 pt-5 pb-6 gap-5">
      {/* Carte identité sobre sans photo de personne réelle */}
      <header className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 font-display font-extrabold text-xl flex items-center justify-center shrink-0">
          {isGuest ? 'I' : userName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-extrabold text-slate-950 truncate">
            {isGuest ? 'Mode consultation' : userName}
          </h1>
          <p className="text-xs text-slate-600 truncate">
            {isGuest
              ? 'Aucun compte connecté'
              : `${userContact} · Étudiant à Antananarivo`}
          </p>
        </div>
      </header>

      {/* Trajets favoris */}
      <section aria-label="Trajets favoris" className="flex flex-col gap-2.5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 px-0.5">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span>Trajets favoris</span>
        </h2>

        <div className="flex flex-col gap-2">
          {favorites.map((fav) => (
            <button
              key={fav.id}
              type="button"
              onClick={() => onSelectFavorite(fav)}
              className="w-full min-h-[60px] rounded-2xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-slate-300 active:scale-[0.99] cursor-pointer touch-manipulation"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-950 truncate">
                  {fav.label}
                </p>
                <p className="text-xs text-slate-600 truncate">
                  {fav.origin} → {fav.destination}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Historique de signalements */}
      <section
        aria-label="Historique de signalements"
        className="flex flex-col gap-2.5"
      >
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 px-0.5">
          <History className="w-4 h-4 text-slate-600" />
          <span>Mes signalements ({history.length})</span>
        </h2>

        {history.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center text-xs text-slate-500">
            Aucun signalement envoyé pour le moment.
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LineBadge
                    number={entry.lineNumber}
                    color={getLineColor(entry.lineNumber)}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {entry.stopName}
                    </p>
                    <p className="text-xs text-slate-500">{entry.timestamp}</p>
                  </div>
                </div>
                {entry.crowding ? (
                  <CrowdingBadge level={entry.crowding} size="sm" />
                ) : (
                  <span className="text-xs font-semibold text-slate-700 shrink-0">
                    {entry.incidentType}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Déconnexion */}
      <button
        type="button"
        onClick={onLogout}
        className="w-full min-h-[48px] rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 active:scale-[0.98] text-red-800 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation mt-1"
      >
        <LogOut className="w-4 h-4" />
        <span>{isGuest ? 'Se connecter / Créer un compte' : 'Se déconnecter'}</span>
      </button>
    </div>
  );
}
