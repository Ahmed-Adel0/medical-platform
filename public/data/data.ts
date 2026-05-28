import {
  Phone,
  MapPin,
  Mail,
  Clock,
  Sparkles,
  Zap,
  Shield,
  Heart,
  Star,
  Stethoscope,
} from 'lucide-react';
import {
  DoctorStatic,
  DoctorStats,
  ClinicStats,
  NavigationLink,
  ReviewItem,
  ServiceType,
  SocialLink,
} from './data.types';

// ── Dental Services ──────────────────────────────────────────────────────────
const services: ServiceType[] = [
  { id: '1', icon: Sparkles, slug: 'teeth-whitening' },
  { id: '2', icon: Zap, slug: 'dental-implants' },
  { id: '3', icon: Shield, slug: 'orthodontics' },
  { id: '4', icon: Heart, slug: 'root-canal' },
  { id: '5', icon: Star, slug: 'crowns-veneers' },
  { id: '6', icon: Stethoscope, slug: 'checkup-cleaning' },
];

const navigation_links: NavigationLink[] = [
  { pathname: '/', labelKey: 'home' },
  { pathname: '/about', labelKey: 'about' },
  { pathname: '/works', labelKey: 'works' },
  { pathname: '/services', labelKey: 'services' },
  { pathname: '/contact', labelKey: 'contact' },
];

const legalLinks = [
  { href: '/privacy' as const, labelKey: 'privacy' as const },
  { href: '/terms' as const, labelKey: 'terms' as const },
  { href: '/cookies' as const, labelKey: 'cookies' as const },
];

const contactItems = [
  { icon: Phone, label: 'phone', href: 'tel:+966501234567' },
  { icon: Mail, label: 'email', href: 'mailto:info@cmed.com' },
  { icon: MapPin, label: 'address', href: '#' },
  { icon: Clock, label: 'hours', href: '#' },
];

const faq_categories: FAQCategory[] = [
  'General',
  'Appointments',
  'Medications',
  'Emergency',
];

const faqItem: FAQItem[] = [
  { id: 1, category: 'General' },
  { id: 2, category: 'General' },
  { id: 3, category: 'General' },
  { id: 4, category: 'General' },
  { id: 5, category: 'Appointments' },
  { id: 6, category: 'Appointments' },
  { id: 7, category: 'Appointments' },
  { id: 8, category: 'Appointments' },
  { id: 9, category: 'Medications' },
  { id: 10, category: 'Medications' },
  { id: 11, category: 'Medications' },
  { id: 12, category: 'Emergency' },
  { id: 13, category: 'Emergency' },
  { id: 14, category: 'Emergency' },
];

const reviews = [
  {
    id: 'aa3a3d24-8ebc-4c2b-9979-ad756206bed6',
    created_at: '2026-05-13T12:36:35.640717+00:00',
    name: 'Abdelrahman Mohamed',
    rating: 5,
    message: 'best one',
  },
  {
    id: '3457ca91-40f4-4733-b3a3-ef9a8bf36285',
    created_at: '2026-05-08T21:04:21.152183+00:00',
    name: 'Ahmed Adel',
    rating: 3,
    message: 'Thank you',
  },
  {
    id: 'df86d0ac-431b-4529-9fe5-a821f50a997f',
    created_at: '2026-05-05T15:37:08.333809+00:00',
    name: 'Yara',
    rating: 5,
    message:
      'Professional staff and amazing care. Thank you for your service! 👏👏',
  },
  {
    id: '97c733b9-1f0c-47b9-8e1d-aa88217c57b8',
    created_at: '2026-05-05T15:35:16.558437+00:00',
    name: 'marwan',
    rating: 4,
    message:
      "I'm very satisfied with the service, everything was handled perfectly",
  },
  {
    id: '042ab473-a23e-4825-b35d-b5d3a4523a38',
    created_at: '2026-05-05T15:34:38.01061+00:00',
    name: 'yasmina',
    rating: 5,
    message:
      'Excellent service and fast response. Really appreciate the support ❤',
  },
  {
    id: '7fb7a194-ae19-4ea2-af5e-d796ce678496',
    created_at: '2026-05-05T15:34:02.199278+00:00',
    name: 'Asmaa',
    rating: 5,
    message:
      'Great experience, the team was very helpful and caring. Highly recommended',
  },
  {
    id: 'd98b20a1-a37f-4914-8254-6084d699670d',
    created_at: '2026-05-05T15:33:19.806321+00:00',
    name: 'Hady Wahba',
    rating: 4,
    message:
      'Thank you for your service! Everything was smooth and professional ❤',
  },
] as ReviewItem[];

// ── Main Doctor Profile ──────────────────────────────────────────────────────
const doctor_profile: DoctorStatic = {
  image: '/assets/images/doctor.png',
  licenseNumber: 'SAU-DEN-20091234',
  yearsOfExperience: 15,
  education: [
    { institution: 'جامعة الملك عبدالعزيز', year: '2005' },
    { institution: 'معهد طب الأسنان — لندن', year: '2009' },
    { institution: 'جامعة إدنبرة', year: '2012' },
  ],
  certifications: [
    '/assets/images/doctor.png',
    '/assets/images/doctor.png',
    '/assets/images/doctor.png',
  ],
};

const doctor_stats: DoctorStats = {
  cases: 4500,
  surgeries: 2200,
  branches: 3,
};

// ── Clinic-level Statistics ──────────────────────────────────────────────────
const clinic_stats: ClinicStats = {
  patients: 15000,
  experience: 15,
  branches: 3,
  satisfaction: 98,
  specialists: 12,
  awards: 8,
};

// ── Dental Team Members ──────────────────────────────────────────────────────
const members = [
  {
    id: 'd1',
    name: 'د. سامي المنصور',
    specialty: 'طب الأسنان التجميلي',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd2',
    name: 'د. نورا الرشيدي',
    specialty: 'تقويم الأسنان',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd3',
    name: 'د. خالد العتيبي',
    specialty: 'زراعة الأسنان',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd4',
    name: 'د. فاطمة الزهراني',
    specialty: 'علاج الجذور',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd5',
    name: 'د. عبدالله الشهري',
    specialty: 'جراحة الفم والوجه والفكين',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd6',
    name: 'د. ريم القحطاني',
    specialty: 'طب أسنان الأطفال',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd7',
    name: 'د. يوسف الدوسري',
    specialty: 'أمراض اللثة',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd8',
    name: 'د. هند المطيري',
    specialty: 'ترميم الأسنان والحشوات التجميلية',
    image: '/assets/images/doctor.png',
  },
  {
    id: 'd9',
    name: 'د. ماجد الحربي',
    specialty: 'طب أسنان الطوارئ',
    image: '/assets/images/doctor.png',
  },
];

const social_links: SocialLink[] = [
  { iconName: 'Facebook', href: '#', label: 'Facebook' },
  { iconName: 'X', href: '#', label: 'X' },
  { iconName: 'Instagram', href: '#', label: 'Instagram' },
  { iconName: 'YouTube', href: '#', label: 'YouTube' },
  { iconName: 'LinkedIn', href: '#', label: 'LinkedIn' },
];

const CLINIC_IMAGE = '/assets/images/hero.avif';

export const data = {
  domainName: 'cmed.com',
  clinicImage: CLINIC_IMAGE,
  clinic_stats,
  doctor: {
    doctor_profile,
    doctor_stats,
    img: CLINIC_IMAGE,
    members,
    reviews,
  },
  services,
  faq: {
    faq_categories,
    faqItem,
  },
  navigation_links,
  mockUser: {
    id: 'user_1',
    username: 'ahmed_dev',
    email: 'ahmed.dev@example.com',
    firstName: 'Ahmed',
    lastName: 'Hassan',
    role: 'USER',
    permissions: ['read:profile', 'edit:profile'],
    status: 'SUCCESS',
    verified: true,
    authProvider: 'EMAIL',
    preferences: {
      language: 'ar',
      darkMode: false,
      notifications: { email: true, push: true, sms: false },
    },
    security: {
      twoFactorEnabled: false,
      failedLoginAttempts: 0,
    },
  },
  footer: {
    legalLinks,
    contactItems,
    social_links,
  },
};
