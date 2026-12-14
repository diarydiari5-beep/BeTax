export type ScreenId =
  | 'auth'
  | 'home'
  | 'results'
  | 'lineDetail'
  | 'report'
  | 'alerts'
  | 'profile'
  | 'reservation'
  | 'traffic'
  | 'busTracker';

export type TabId =
  | 'home'
  | 'results'
  | 'report'
  | 'alerts'
  | 'profile'
  | 'reservation';

export type CrowdingLevel = 'low' | 'medium' | 'high';

export type IncidentType =
  | 'Retard'
  | 'Embouteillage'
  | 'Véhicule en panne'
  | 'Affluence signalée';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type TrafficLevel = 'fluid' | 'moderate' | 'congested';

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export type PaymentMethod = 'especes' | 'orange_money' | 'airtel_money';

export type PaymentStatus = 'unpaid' | 'paid' | 'failed';

export type SeatStatus = 'available' | 'occupied' | 'selected';

export interface StopLocation {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface TransitLine {
  id: string;
  number: string;
  color: string;
  textColor: string;
  routeSummary: string;
  stops: string[]; // Stop IDs in order
  waitTimeMin: number;
  crowding: CrowdingLevel;
  lastUpdatedText: string;
  updatedAt: string; // ISO timestamp de la dernière actualisation
  frequencyText: string;
  reportCount: number; // nombre de signalements reçus
  baseFare: number; // Ariary
  axisId: string; // axe de la ligne
}

export interface IncidentReport {
  id: string;
  lineNumber: string;
  lineColor: string;
  type: IncidentType;
  location: string;
  description: string;
  time: string;
  relativeTime: string;
  isUserSubmitted?: boolean;
  verified?: VerificationStatus; // statut de vérification communautaire
  reportCount?: number; // nombre d'usagers confirmant ce signalement
}

export interface TrafficAlert {
  id: string;
  axisId: string;
  axisLabel: string;
  level: TrafficLevel;
  description: string;
  reportedAt: string;
  reporterId?: string;
  verified?: VerificationStatus;
}

export interface BusPosition {
  lineNumber: string;
  x: number;
  y: number;
  heading: number; // degres
  lastUpdate: string;
  isMoving: boolean;
}

export interface Seat {
  number: number;
  status: SeatStatus;
  type: 'window' | 'aisle';
  price: number;
}

export interface Reservation {
  id: string;
  lineNumber: string;
  lineColor: string;
  stopFrom: string;
  stopTo: string;
  passengerName: string;
  passengerContact: string;
  seatNumber: number;
  fare: number;
  status: ReservationStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: string;
  travelDate: string;
}

export interface FavoriteRoute {
  id: string;
  label: string;
  origin: string;
  destination: string;
  lineNumbers: string[];
}

export interface UserReportEntry {
  id: string;
  lineNumber: string;
  stopName: string;
  crowding?: CrowdingLevel;
  incidentType?: IncidentType;
  timestamp: string;
}
