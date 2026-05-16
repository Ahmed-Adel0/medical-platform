import {
    Stethoscope,
    Activity,
    Bone,
    Settings,
    Brain,
    Zap,
    Phone,
    MapPin,
    Mail,
    Clock
} from 'lucide-react';
import { DoctorStatic, DoctorStats, NavigationLink, SocialLink } from './data.types';

import {
    FacebookIcon,
    XIcon,
    InstagramIcon,
    YoutubeIcon,
    LinkedinIcon
} from '@/components/shared/social-icons';

const services = [
    {
        id: '1',
        icon: Bone,
        color: 'blue'
    },
    {
        id: '2',
        icon: Activity,
        color: 'cyan'
    },
    {
        id: '3',
        icon: Zap,
        color: 'indigo'
    },
    {
        id: '4',
        icon: Settings,
        color: 'sky'
    },
    {
        id: '5',
        icon: Brain,
        color: 'violet'
    },
    {
        id: '6',
        icon: Stethoscope,
        color: 'blue'
    }
];

const navigation_links: NavigationLink[] = [
    {
        pathname: '/',
        labelKey: 'home'
    },
    {
        pathname: '/about',
        labelKey: 'about'
    },
    {
        pathname: '/services',
        labelKey: 'services'
    },
    {
        pathname: '/faq',
        labelKey: 'faq'
    },
    {
        pathname: '/contact',
        labelKey: 'contact',
    },
];

const legalLinks = [
    { href: '/privacy' as const, labelKey: 'privacy' as const },
    { href: '/terms' as const, labelKey: 'terms' as const },
    { href: '/cookies' as const, labelKey: 'cookies' as const },
];

const contactItems = [
    {
        icon: Phone,
        label: 'phone',
        href: 'tel:+966501234567',
    },
    {
        icon: Mail,
        label: 'email',
        href: 'mailto:info@medical.com',
    },
    {
        icon: MapPin,
        label: 'address',
        href: '#',
    },
    {
        icon: Clock,
        label: 'hours',
        href: '#',
    },
];

const faq_categories: FAQCategory[] = [
    'General',
    'Appointments',
    'Medications',
    'Emergency',
];

const faqItem: FAQItem[] = [
    // General
    { id: 1, category: 'General' },
    { id: 2, category: 'General' },
    { id: 3, category: 'General' },
    { id: 4, category: 'General' },
    // Appointments
    { id: 5, category: 'Appointments' },
    { id: 6, category: 'Appointments' },
    { id: 7, category: 'Appointments' },
    { id: 8, category: 'Appointments' },
    // Medications
    { id: 9, category: 'Medications' },
    { id: 10, category: 'Medications' },
    { id: 11, category: 'Medications' },
    // Emergency
    { id: 12, category: 'Emergency' },
    { id: 13, category: 'Emergency' },
    { id: 14, category: 'Emergency' },
];

/** Only non-translatable / static data lives here */
const doctor_profile: DoctorStatic = {
    image: '/assets/images/doctor.png',
    licenseNumber: 'KSA-MED-20091234',
    yearsOfExperience: 15,
    education: [
        { institution: 'King Abdulaziz University', year: '2005' },
        { institution: 'Johns Hopkins Hospital', year: '2009' },
        { institution: 'University of Edinburgh', year: '2012' },
    ],
    certifications: [
        '/assets/images/doctor.png',
        '/assets/images/doctor.png',
        '/assets/images/doctor.png',
    ],
};

const doctor_stats: DoctorStats = {
    cases: 4200,
    surgeries: 1800,
    branches: 3,
};

const social_links: SocialLink[] = [
    { "iconName": "Facebook", "href": "#", "label": "Facebook" },
    { "iconName": "X", "href": "#", "label": "X" },
    { "iconName": "Instagram", "href": "#", "label": "Instagram" },
    { "iconName": "YouTube", "href": "#", "label": "YouTube" },
    { "iconName": "LinkedIn", "href": "#", "label": "LinkedIn" }
]

export const data = {
    "doctor": {
        doctor_profile,
        doctor_stats,
        "members": []
    },
    services,
    "faq": {
        faq_categories,
        faqItem,
    },
    navigation_links,
    "mockUser": {
        "id": "user_1",
        "username": "ahmed_dev",
        "email": "ahmed.dev@example.com",
        "firstName": "Ahmed",
        "lastName": "Hassan",
        "role": "USER",
        "permissions": ["read:profile", "edit:profile"],
        "status": "SUCCESS",
        "verified": true,
        "authProvider": "EMAIL",
        "preferences": {
            "language": "ar",
            "darkMode": true,
            "notifications": { "email": true, "push": true, "sms": false }
        },
        "security": {
            "twoFactorEnabled": false,
            "failedLoginAttempts": 0
        }
    },
    "footer": {
        legalLinks,
        contactItems,
        social_links,
    }
}