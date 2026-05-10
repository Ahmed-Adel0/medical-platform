import { DoctorStatic, DoctorStats } from '@/lib/types/doctor/doctor';

/** Only non-translatable / static data lives here */
export const DOCTOR_PROFILE: DoctorStatic = {
  image: '/assets/images/doctor.png',
  licenseNumber: 'KSA-MED-20091234',
  yearsOfExperience: 15,
  education: [
    { institution: 'King Abdulaziz University', year: '2005' },
    { institution: 'Johns Hopkins Hospital',    year: '2009' },
    { institution: 'University of Edinburgh',   year: '2012' },
  ],
  certifications: [
    '/assets/images/doctor.png',
    '/assets/images/doctor.png',
    '/assets/images/doctor.png',
  ],
};

export const DOCTOR_STATS: DoctorStats = {
  cases: 4200,
  surgeries: 1800,
  branches: 3,
};
