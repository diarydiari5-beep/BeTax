import { AlertTriangle, Bus, Home, Map, PlusCircle, Ticket, User } from 'lucide-react';
import { TabId } from '../types/transit';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  alertCount: number;
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'results', label: 'Lignes', icon: Map },
  { id: 'report', label: 'Signaler', icon: PlusCircle },
  { id: 'alerts', label: 'Alertes', icon: AlertTriangle },
  { id: 'reservation', label: 'Réserver', icon: Ticket },
  { id: 'profile', label: 'Profil', icon: User },
];

export function BottomNav({
  activeTab,
  onSelectTab,
  alertCount,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Navigation principale"
      className="shrink-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1.5 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="grid grid-cols-6 items-center gap-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative min-h-[56px] flex flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 touch-manipulation transition-colors active:scale-[0.97] cursor-pointer ${
                isActive
                  ? 'bg-amber-100 text-amber-900'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-amber-700 stroke-[2.3]' : 'stroke-[1.9]'
                  }`}
                />
                {item.id === 'alerts' && alertCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {alertCount > 9 ? '9+' : alertCount}
                  </span>
                )}
              </div>
              <span
                className={`w-full truncate text-center text-[10px] leading-none ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
