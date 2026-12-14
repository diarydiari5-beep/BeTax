/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BottomNav } from './components/BottomNav';
import { CROWDING_META } from './components/CrowdingBadge';
import {
  FAVORITE_ROUTES,
  INITIAL_INCIDENTS,
  INITIAL_LINES,
  INITIAL_USER_HISTORY,
  STOP_BY_ID,
} from './data/mockTransitData';
import { AlertsScreen } from './screens/AlertsScreen';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LineDetailScreen } from './screens/LineDetailScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ReportCrowdingScreen } from './screens/ReportCrowdingScreen';
import { ReservationScreen } from './screens/ReservationScreen';
import { SearchResultsScreen } from './screens/SearchResultsScreen';
import { TrafficScreen } from './screens/TrafficScreen';
import {
  CrowdingLevel,
  FavoriteRoute,
  IncidentReport,
  IncidentType,
  ScreenId,
  TabId,
  TransitLine,
  UserReportEntry,
} from './types/transit';

function formatCurrentTime(): string {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('auth');
  const mainRef = useRef<HTMLElement>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [userName, setUserName] = useState('Rado');
  const [userContact, setUserContact] = useState('rado.rakoto@etu.mg');

  const [origin, setOrigin] = useState('67 Ha');
  const [destination, setDestination] = useState('Ankatso (Université)');

  const [lines, setLines] = useState<TransitLine[]>(INITIAL_LINES);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENTS);
  const [userHistory, setUserHistory] = useState<UserReportEntry[]>(
    INITIAL_USER_HISTORY
  );

  const [selectedLineId, setSelectedLineId] = useState<string>('line-27');
  const [reportStopId, setReportStopId] = useState<string>('67ha');

  const selectedLine =
    lines.find((l) => l.id === selectedLineId) || lines[0];

  const activeTab: TabId =
    screen === 'lineDetail' || screen === 'traffic' || screen === 'busTracker'
      ? 'results'
      : screen === 'reservation'
        ? 'reservation'
        : screen === 'auth'
          ? 'home'
          : screen;

  // Chaque changement d'écran repart du haut : évite d'arriver au milieu d'une page.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  const handleAuthenticate = (
    mode: 'login' | 'signup' | 'guest',
    identifier?: string
  ) => {
    if (mode === 'guest') {
      setIsGuest(true);
    } else {
      setIsGuest(false);
      setUserName('Rado');
      if (identifier) setUserContact(identifier);
    }
    setScreen('home');
  };

  const handleSearch = (nextOrigin: string, nextDestination: string) => {
    setOrigin(nextOrigin);
    setDestination(nextDestination);
    setScreen('results');
  };

  const handleSelectLine = (lineId: string) => {
    setSelectedLineId(lineId);
    setScreen('lineDetail');
  };

  const handleOpenReportFromLine = (lineId: string, stopId: string) => {
    setSelectedLineId(lineId);
    setReportStopId(stopId);
    setScreen('report');
  };

  const handleSubmitCrowding = (
    lineId: string,
    stopId: string,
    crowding: CrowdingLevel
  ) => {
    const targetLine = lines.find((l) => l.id === lineId);
    if (!targetLine) return;
    const stopName = STOP_BY_ID[stopId]?.name || 'Arrêt';
    const crowdingLabel = CROWDING_META[crowding].label;
    const nowTime = formatCurrentTime();

    setLines((prev) =>
      prev.map((line) =>
        line.id === lineId
          ? {
              ...line,
              crowding,
              lastUpdatedText: 'Mis à jour à l’instant',
            }
          : line
      )
    );

    const newIncident: IncidentReport = {
      id: `inc-${Date.now()}`,
      lineNumber: targetLine.number,
      lineColor: targetLine.color,
      type: 'Affluence signalée',
      location: stopName,
      description: `Niveau ${crowdingLabel.toLowerCase()} constaté à l’arrêt.`,
      time: nowTime,
      relativeTime: 'à l’instant',
      isUserSubmitted: true,
    };
    setIncidents((prev) => [newIncident, ...prev]);

    const newHistoryEntry: UserReportEntry = {
      id: `hist-${Date.now()}`,
      lineNumber: targetLine.number,
      stopName,
      crowding,
      timestamp: `Aujourd’hui · ${nowTime}`,
    };
    setUserHistory((prev) => [newHistoryEntry, ...prev]);
  };

  const handleAddIncident = (
    lineNumber: string,
    type: IncidentType,
    location: string
  ) => {
    const lineObj = lines.find((l) => l.number === lineNumber);
    const nowTime = formatCurrentTime();

    const descriptionMap: Record<IncidentType, string> = {
      Retard: 'Passage retardé signalé par un usager.',
      Embouteillage: 'Forte congestion signalée sur cet axe.',
      'Véhicule en panne': 'Véhicule immobilisé près de cet arrêt.',
      'Affluence signalée': 'Affluence mise à jour par un usager.',
    };

    const newIncident: IncidentReport = {
      id: `inc-${Date.now()}`,
      lineNumber,
      lineColor: lineObj?.color || '#D97706',
      type,
      location,
      description: descriptionMap[type],
      time: nowTime,
      relativeTime: 'à l’instant',
      isUserSubmitted: true,
    };
    setIncidents((prev) => [newIncident, ...prev]);

    const newHistoryEntry: UserReportEntry = {
      id: `hist-${Date.now()}`,
      lineNumber,
      stopName: location,
      incidentType: type,
      timestamp: `Aujourd’hui · ${nowTime}`,
    };
    setUserHistory((prev) => [newHistoryEntry, ...prev]);
  };

  const handleSelectFavoriteFromProfile = (fav: FavoriteRoute) => {
    setOrigin(fav.origin);
    setDestination(fav.destination);
    setScreen('results');
  };

  const handleSelectTab = (tab: TabId) => {
    setScreen(tab);
  };

  const handleOpenReservation = (line: TransitLine) => {
    setSelectedLineId(line.id);
    setScreen('reservation');
  };

  const handleOpenTraffic = () => {
    setScreen('traffic');
  };

  const handleLogout = () => {
    setScreen('auth');
  };

  return (
    <div className="app-shell-wrap">
      <div className="app-frame pt-safe px-safe">
        <div className="app-statusbar items-center justify-between px-6 pt-2.5 pb-1.5 bg-white shrink-0 select-none">
          <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
            07:48
          </span>
          <div className="w-20 h-4 rounded-full bg-slate-200" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-slate-700">
            4G
          </span>
        </div>

        <main
          ref={mainRef}
          className="@container flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-touch no-scrollbar relative bg-slate-50/40"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              {screen === 'auth' && (
                <AuthScreen onAuthenticate={handleAuthenticate} />
              )}

              {screen === 'home' && (
                <HomeScreen
                  userName={userName}
                  isGuest={isGuest}
                  origin={origin}
                  destination={destination}
                  onChangeOrigin={setOrigin}
                  onChangeDestination={setDestination}
                  onSearch={handleSearch}
                  favorites={FAVORITE_ROUTES}
                  latestIncident={incidents[0]}
                  onOpenAlerts={() => setScreen('alerts')}
                  onOpenReservation={handleOpenReservation}
                  onOpenTraffic={handleOpenTraffic}
                />
              )}

              {screen === 'results' && (
                <SearchResultsScreen
                  origin={origin}
                  destination={destination}
                  lines={lines}
                  onBack={() => setScreen('home')}
                  onSelectLine={handleSelectLine}
                />
              )}

              {screen === 'lineDetail' && selectedLine && (
                <LineDetailScreen
                  line={selectedLine}
                  onBack={() => setScreen('results')}
                  onReportCrowding={handleOpenReportFromLine}
                  onOpenReservation={() => handleOpenReservation(selectedLine)}
                />
              )}

              {screen === 'report' && (
                <ReportCrowdingScreen
                  lines={lines}
                  initialLineId={selectedLineId}
                  initialStopId={reportStopId}
                  onSubmitReport={handleSubmitCrowding}
                  onReturnHome={() => setScreen('home')}
                  onViewLineDetail={(lineId) => {
                    setSelectedLineId(lineId);
                    setScreen('lineDetail');
                  }}
                />
              )}

              {screen === 'alerts' && (
                <AlertsScreen
                  incidents={incidents}
                  lines={lines}
                  onAddIncident={handleAddIncident}
                />
              )}

              {screen === 'reservation' && (
                <ReservationScreen onBack={() => setScreen('home')} />
              )}

              {screen === 'traffic' && (
                <TrafficScreen onBack={() => setScreen('home')} />
              )}

              {screen === 'profile' && (
                <ProfileScreen
                  userName={userName}
                  userContact={userContact}
                  isGuest={isGuest}
                  favorites={FAVORITE_ROUTES}
                  history={userHistory}
                  onSelectFavorite={handleSelectFavoriteFromProfile}
                  onLogout={handleLogout}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {screen !== 'auth' && (
          <BottomNav
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            alertCount={incidents.length}
          />
        )}
      </div>
    </div>
  );
}
