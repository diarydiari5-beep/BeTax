import { useState } from 'react';
import { AlertTriangle, ArrowLeft, Bus, Clock, MapPin, RefreshCw } from 'lucide-react';
import {
  AXES,
  STOP_BY_ID,
  TRAFFIC_ALERTS,
  INITIAL_LINES,
} from '../data/mockTransitData';
import { TrafficAxisCard } from '../components/TrafficComponents';
import { TrafficLevel } from '../types/transit';

interface TrafficScreenProps {
  onBack: () => void;
}

const LEVEL_META: Record<TrafficLevel, { label: string; bg: string; text: string; dot: string }> = {
  fluid: { label: 'Fluide', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  moderate: { label: 'Ralenti', bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-amber-500' },
  congested: { label: 'Bouché', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
};

const FILTER_OPTIONS: { id: 'all' | TrafficLevel; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'fluid', label: 'Fluide' },
  { id: 'moderate', label: 'Ralenti' },
  { id: 'congested', label: 'Bouché' },
];

export function TrafficScreen({ onBack }: TrafficScreenProps) {
  const [filter, setFilter] = useState<'all' | TrafficLevel>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState('');

  const filtered = TRAFFIC_ALERTS.filter(
    (a) => filter === 'all' || a.level === filter
  );

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
      setLastRefresh(
        new Date().toLocaleTimeString('fr-MG', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }, 700);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-20 bg-slate-50/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour"
          className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-200/70 active:scale-95 cursor-pointer shrink-0 touch-manipulation"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-extrabold text-slate-950 truncate">
            Trafic en temps réel
          </h1>
          <p className="text-xs text-slate-600 truncate">
            État des axes de circulation des taxi-be à Antananarivo
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={isRefreshing}
          aria-busy={isRefreshing}
          aria-label="Actualiser les données de trafic"
          className="min-h-[44px] px-3 rounded-xl bg-amber-50 text-amber-700 flex items-center gap-1.5 text-xs font-bold cursor-pointer shrink-0 touch-manipulation active:scale-95 disabled:opacity-70"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{isRefreshing ? 'Actualisation' : 'Actualiser'}</span>
        </button>
      </header>

      <p className="sr-only" role="status">
        {lastRefresh ? `Données actualisées à ${lastRefresh}` : ''}
      </p>

      <div className="px-4 py-4 flex-1 overflow-y-auto scroll-touch">
        {/* Filtres rapides */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-snap-x mb-4 pb-1">
          {FILTER_OPTIONS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={isActive}
                className={`min-h-[44px] px-3.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer shrink-0 snap-item touch-manipulation ${
                  isActive
                    ? 'bg-amber-100 text-amber-800 border-amber-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Résumé global */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tighter">
                Résumé du trafic
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {TRAFFIC_ALERTS.length} axe{TRAFFIC_ALERTS.length > 1 ? 's' : ''} surveillé
              </p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                TRAFFIC_ALERTS.some((a) => a.level === 'congested')
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {TRAFFIC_ALERTS.some((a) => a.level === 'congested') ? 'Perturbations' : 'Trafic normal'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            {['fluid', 'moderate', 'congested'].map((lvl) => {
              const count = TRAFFIC_ALERTS.filter((a) => a.level === lvl).length;
              const m = LEVEL_META[lvl as TrafficLevel];
              return (
                <div key={lvl} className="text-center p-2 rounded-xl bg-slate-50">
                  <span className={`w-2 h-2 rounded-full ${m.dot} block mx-auto mb-1`} />
                  <span className={`font-bold ${m.text}`}>{count}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5 uppercase">{m.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cartes par axe */}
        <div className="space-y-3">
          {filtered.map((alert) => (
            <TrafficAxisCard
              key={alert.id}
              axis={{
                id: alert.axisId,
                label: alert.axisLabel,
              }}
              alert={{ level: alert.level, description: alert.description }}
            />
          ))}
          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <AlertTriangle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-800">
                Aucune alerte sur ce filtre
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Le trafic est fluide sur les axes sélectionnés.
              </p>
            </div>
          )}
        </div>

        {/* Légende couleurs */}
        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Fluide</span>
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>Ralenti</span>
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span>Bouché</span>
        </div>
      </div>
    </div>
  );
}
