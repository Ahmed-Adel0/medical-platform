export interface NavigationLink {
  pathname: string;
  labelKey: string;
}

export interface DoctorStatic {
  image: string;
  licenseNumber: string;
  yearsOfExperience: number;
  certifications: string[]; // image paths
  education: EducationStatic[];
}

export interface EducationStatic {
  institution: string;
  year: string;
}

export interface Doctor extends DoctorStatic {
  name: string;
  specialty: string;
  bio: string;
}

export interface EducationItem extends EducationStatic {
  degree: string; // comes from i18n
}

export interface DoctorStats {
  cases: number;
  surgeries: number;
  branches: number;
}

export interface ClinicStatItem {
  key: string;
  value: number;
  suffix?: string;
  icon: string; // lucide icon name
}

export interface ClinicStats {
  patients: number;
  experience: number;
  branches: number;
  satisfaction: number;
  specialists: number;
  awards: number;
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface ReviewItem {
  id: string;
  created_at: string;
  name: string;
  rating: number;
  message: string;
}

import type { ComponentType } from 'react';

export interface ServiceType {
  id: string;
  icon: ComponentType<any>;
  slug: string;
}
