// ─── Shared ────────────────────────────────────────────────────────────────

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export type StatusBadge =
  | 'pending'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'rescheduled';

// ─── Clinic ────────────────────────────────────────────────────────────────

export type Clinic = {
  id: string;
  name: string;
  address: string;
  phone: string;
  image: string;
  managerId: string | null;
  managerName: string | null;
  specialties: string[];
  doctorsCount: number;
  createdAt: string;
};

// ─── Doctor ────────────────────────────────────────────────────────────────

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  avatar: string;
  clinicId: string;
  clinicName: string;
  rating: number;
  reviewsCount: number;
  schedule: WeeklySchedule;
  createdAt: string;
};

export type DaySchedule = {
  day: string;
  isOpen: boolean;
  from: string;
  to: string;
};

export type WeeklySchedule = DaySchedule[];

// ─── Service ───────────────────────────────────────────────────────────────

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
  price: number;
  duration: number; // minutes
  clinicId: string;
  clinicName: string;
  isActive: boolean;
  createdAt: string;
};

// ─── Patient ───────────────────────────────────────────────────────────────

export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string | null;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: string;
  totalBookings: number;
  lastVisit: string | null;
  createdAt: string;
};

// ─── Booking ───────────────────────────────────────────────────────────────

export type Booking = {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar: string | null;
  doctorId: string;
  doctorName: string;
  clinicId: string;
  clinicName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: StatusBadge;
  notes: string;
  createdAt: string;
};

// ─── Review ────────────────────────────────────────────────────────────────

export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type Review = {
  id: string;
  userId?: string;        // the auth user who submitted the review
  patientId?: string;
  patientName?: string;
  patientAvatar?: string | null;
  doctorId?: string;
  doctorName?: string;
  clinicId?: string;
  clinicName?: string;
  rating: number;        // 1–5
  description?: string | null;
  comment?: string | null;
  status: ReviewStatus;  // default: PENDING
  createdAt: string;
};

// ─── Dashboard Stats ───────────────────────────────────────────────────────

export type StatCard = {
  id: string;
  label: string;
  value: string | number;
  change: number; // % change vs last period
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: 'blue' | 'green' | 'amber' | 'rose' | 'indigo' | 'teal';
};

export type ChartDataPoint = {
  label: string;
  value: number;
  secondaryValue?: number;
};

export type DashboardStats = {
  totalPatients: number;
  todayBookings: number;
  monthlyRevenue: number;
  mostRequestedService: string;
  bookingsChart: ChartDataPoint[];
  doctorsChart: ChartDataPoint[];
};

// ─── Analytics ─────────────────────────────────────────────────────────────

export type AnalyticsData = {
  conversionChart: ChartDataPoint[];
  trafficChart: ChartDataPoint[];
  bookingsChart: ChartDataPoint[];
  topClinics: { clinic: string; bookings: number; revenue: number }[];
};

// ─── Table & Pagination ────────────────────────────────────────────────────

export type SortDirection = 'asc' | 'desc';

export type TableColumn<T> = {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
};

export type PaginationState = {
  page: number;
  pageSize: number;
  total: number;
};
