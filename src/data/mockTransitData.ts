import {
  FavoriteRoute,
  IncidentReport,
  Reservation,
  Seat,
  StopLocation,
  TrafficAlert,
  TransitLine,
  BusPosition,
  UserReportEntry,
} from '../types/transit';

const now = new Date();
const formatISO = (offsetMinutes: number) => {
  const d = new Date(now.getTime() + offsetMinutes * 60000);
  return d.toISOString();
};
const relative = (offsetMinutes: number) => {
  const m = Math.abs(offsetMinutes);
  return m < 60 ? `il y a ${m} min` : `il y a ${Math.round(m / 60)} h`;
};

export const ANTANANARIVO_STOPS: StopLocation[] = [
  { id: 'ambohimanarina', name: 'Ambohimanarina', x: 96, y: 28 },
  { id: 'andohatapenaka', name: 'Andohatapenaka', x: 40, y: 78 },
  { id: '67ha', name: '67 Ha', x: 64, y: 120 },
  { id: 'isotry', name: 'Isotry', x: 112, y: 132 },
  { id: 'ankorondrano', name: 'Ankorondrano', x: 178, y: 42 },
  { id: 'behoririka', name: 'Behoririka', x: 196, y: 84 },
  { id: 'analakely', name: 'Analakely', x: 174, y: 122 },
  { id: 'ambohijatovo', name: 'Ambohijatovo', x: 224, y: 136 },
  { id: 'anosy', name: 'Anosy', x: 146, y: 174 },
  { id: 'ankatso', name: 'Ankatso (Université)', x: 302, y: 168 },
];

export const STOP_BY_ID: Record<string, StopLocation> = Object.fromEntries(
  ANTANANARIVO_STOPS.map((stop) => [stop.id, stop])
);

export const AXES: { id: string; label: string; stops: string[] }[] = [
  {
    id: 'axe-centre-ville',
    label: 'Centre-ville → Université',
    stops: ['67ha', 'isotry', 'analakely', 'ambohijatovo', 'ankatso'],
  },
  {
    id: 'axe-nord',
    label: 'Ankorondrano → Analakely',
    stops: ['ankorondrano', 'behoririka', 'analakely'],
  },
  {
    id: 'axe-sud',
    label: 'Anosy → Ambohijatovo',
    stops: ['anosy', 'ambohijatovo'],
  },
  {
    id: 'axe-ouest',
    label: 'Andohatapenaka → Ankorondrano',
    stops: ['andohatapenaka', '67ha', 'isotry', 'behoririka', 'ankorondrano'],
  },
];

export const INITIAL_LINES: TransitLine[] = [
  {
    id: 'line-27',
    number: '27',
    color: '#D97706',
    textColor: '#FFFFFF',
    routeSummary: '67 Ha → Analakely → Ankatso (Université)',
    stops: ['67ha', 'isotry', 'analakely', 'ambohijatovo', 'ankatso'],
    waitTimeMin: 6,
    crowding: 'medium',
    lastUpdatedText: 'Mis à jour il y a 4 min',
    updatedAt: formatISO(-4),
    frequencyText: 'Toutes les 8 à 12 min',
    reportCount: 12,
    baseFare: 1200,
    axisId: 'axe-centre-ville',
  },
  {
    id: 'line-12',
    number: '12',
    color: '#1D4ED8',
    textColor: '#FFFFFF',
    routeSummary: 'Ankorondrano → Analakely → Ankatso (Université)',
    stops: ['ankorondrano', 'behoririka', 'analakely', 'anosy', 'ankatso'],
    waitTimeMin: 4,
    crowding: 'low',
    lastUpdatedText: 'Mis à jour il y a 2 min',
    updatedAt: formatISO(-2),
    frequencyText: 'Toutes les 6 à 10 min',
    reportCount: 8,
    baseFare: 1500,
    axisId: 'axe-nord',
  },
  {
    id: 'line-45',
    number: '45',
    color: '#047857',
    textColor: '#FFFFFF',
    routeSummary: 'Ambohimanarina → Anosy → Ankatso (Université)',
    stops: ['ambohimanarina', '67ha', 'anosy', 'ambohijatovo', 'ankatso'],
    waitTimeMin: 17,
    crowding: 'high',
    lastUpdatedText: 'Mis à jour il y a 7 min',
    updatedAt: formatISO(-7),
    frequencyText: 'Toutes les 15 à 20 min',
    reportCount: 19,
    baseFare: 1800,
    axisId: 'axe-sud',
  },
  {
    id: 'line-63',
    number: '63',
    color: '#4338CA',
    textColor: '#FFFFFF',
    routeSummary: 'Andohatapenaka → Isotry → Ankorondrano',
    stops: ['andohatapenaka', '67ha', 'isotry', 'behoririka', 'ankorondrano'],
    waitTimeMin: 11,
    crowding: 'low',
    lastUpdatedText: 'Mis à jour il y a 5 min',
    updatedAt: formatISO(-5),
    frequencyText: 'Toutes les 10 à 15 min',
    reportCount: 5,
    baseFare: 1400,
    axisId: 'axe-ouest',
  },
  {
    id: 'line-101',
    number: '101',
    color: '#BE123C',
    textColor: '#FFFFFF',
    routeSummary: 'Isotry → Anosy → Analakely → Ankatso (Université)',
    stops: ['isotry', 'anosy', 'analakely', 'behoririka', 'ankatso'],
    waitTimeMin: 23,
    crowding: 'high',
    lastUpdatedText: 'Mis à jour il y a 9 min',
    updatedAt: formatISO(-9),
    frequencyText: 'Toutes les 18 à 25 min',
    reportCount: 24,
    baseFare: 2000,
    axisId: 'axe-sud',
  },
];

export const INITIAL_INCIDENTS: IncidentReport[] = [
  {
    id: 'inc-1',
    lineNumber: '27',
    lineColor: '#D97706',
    type: 'Embouteillage',
    location: 'Analakely',
    description: 'Circulation dense sur l’avenue, avance au ralenti.',
    time: '07:42',
    relativeTime: 'il y a 6 min',
    verified: 'verified',
    reportCount: 7,
  },
  {
    id: 'inc-2',
    lineNumber: '45',
    lineColor: '#047857',
    type: 'Retard',
    location: 'Anosy',
    description: 'Véhicule attendu avec 12 min de retard vers Ankatso.',
    time: '07:36',
    relativeTime: 'il y a 12 min',
    verified: 'pending',
    reportCount: 2,
  },
  {
    id: 'inc-3',
    lineNumber: '101',
    lineColor: '#BE123C',
    type: 'Véhicule en panne',
    location: 'Isotry',
    description: 'Un taxi-be immobilisé près de l’arrêt, file d’attente longue.',
    time: '07:29',
    relativeTime: 'il y a 19 min',
    verified: 'verified',
    reportCount: 11,
  },
  {
    id: 'inc-4',
    lineNumber: '12',
    lineColor: '#1D4ED8',
    type: 'Retard',
    location: 'Behoririka',
    description: 'Léger ralentissement au carrefour, passage régulier repris.',
    time: '07:21',
    relativeTime: 'il y a 27 min',
    verified: 'rejected',
    reportCount: 0,
  },
];

export const TRAFFIC_ALERTS: TrafficAlert[] = [
  {
    id: 'tra-1',
    axisId: 'axe-centre-ville',
    axisLabel: 'Centre-ville → Université',
    level: 'congested',
    description: 'Embouteillage important à Analakely, ralentissements sur tout l’axe.',
    reportedAt: formatISO(-8),
    verified: 'verified',
  },
  {
    id: 'tra-2',
    axisId: 'axe-nord',
    axisLabel: 'Ankorondrano → Analakely',
    level: 'moderate',
    description: 'Circulation ralentie à Behoririka aux heures de pointe.',
    reportedAt: formatISO(-15),
    verified: 'pending',
  },
  {
    id: 'tra-3',
    axisId: 'axe-sud',
    axisLabel: 'Anosy → Ambohijatovo',
    level: 'fluid',
    description: 'Trafic fluide sur cet axe ce matin.',
    reportedAt: formatISO(-20),
    verified: 'verified',
  },
  {
    id: 'tra-4',
    axisId: 'axe-ouest',
    axisLabel: 'Andohatapenaka → Ankorondrano',
    level: 'congested',
    description: 'Bouchon au niveau d’Isotry, comptez 10 min de plus.',
    reportedAt: formatISO(-5),
    verified: 'pending',
  },
];

export const BUS_POSITIONS: BusPosition[] = [
  { lineNumber: '27', x: 112, y: 132, heading: 90, lastUpdate: formatISO(-1), isMoving: true },
  { lineNumber: '12', x: 196, y: 84, heading: 135, lastUpdate: formatISO(-2), isMoving: true },
  { lineNumber: '45', x: 146, y: 174, heading: 45, lastUpdate: formatISO(-3), isMoving: false },
  { lineNumber: '63', x: 64, y: 120, heading: 180, lastUpdate: formatISO(-4), isMoving: true },
  { lineNumber: '101', x: 174, y: 122, heading: 90, lastUpdate: formatISO(-6), isMoving: true },
];

export const LINE_SEATS: Record<number, Seat[]> = {
  27: Array.from({ length: 18 }, (_, i) => ({
    number: i + 1,
    status: i < 12 ? 'occupied' : i === 15 ? 'selected' : 'available',
    type: i % 2 === 0 ? 'window' : 'aisle',
    price: 1200,
  })),
  12: Array.from({ length: 18 }, (_, i) => ({
    number: i + 1,
    status: i < 6 ? 'occupied' : 'available',
    type: i % 2 === 0 ? 'window' : 'aisle',
    price: 1500,
  })),
  45: Array.from({ length: 18 }, (_, i) => ({
    number: i + 1,
    status: i < 17 ? 'occupied' : 'available',
    type: i % 2 === 0 ? 'window' : 'aisle',
    price: 1800,
  })),
  63: Array.from({ length: 18 }, (_, i) => ({
    number: i + 1,
    status: i < 4 ? 'occupied' : 'available',
    type: i % 2 === 0 ? 'window' : 'aisle',
    price: 1400,
  })),
  101: Array.from({ length: 18 }, (_, i) => ({
    number: i + 1,
    status: i < 16 ? 'occupied' : i === 17 ? 'selected' : 'available',
    type: i % 2 === 0 ? 'window' : 'aisle',
    price: 2000,
  })),
};

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-1',
    lineNumber: '27',
    lineColor: '#D97706',
    stopFrom: '67 Ha',
    stopTo: 'Ankatso (Université)',
    passengerName: 'Rado Rakoto',
    passengerContact: '+261 34 00 000 00',
    seatNumber: 15,
    fare: 1200,
    status: 'confirmed',
    paymentMethod: 'orange_money',
    paymentStatus: 'paid',
    createdAt: formatISO(-120),
    travelDate: new Date().toISOString().split('T')[0],
  },
];

export const FAVORITE_ROUTES: FavoriteRoute[] = [
  {
    id: 'fav-1',
    label: 'Maison → Université',
    origin: '67 Ha',
    destination: 'Ankatso (Université)',
    lineNumbers: ['27', '45'],
  },
  {
    id: 'fav-2',
    label: 'Centre-ville → Campus',
    origin: 'Analakely',
    destination: 'Ankatso (Université)',
    lineNumbers: ['12', '27', '101'],
  },
];

export const INITIAL_USER_HISTORY: UserReportEntry[] = [
  {
    id: 'hist-1',
    lineNumber: '27',
    stopName: '67 Ha',
    crowding: 'medium',
    timestamp: 'Hier · 07:25',
  },
  {
    id: 'hist-2',
    lineNumber: '12',
    stopName: 'Analakely',
    crowding: 'low',
    timestamp: '11 déc. · 17:40',
  },
];
