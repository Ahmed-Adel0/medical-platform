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

export interface ServiceType {
  id: string;
  icon: string;
  slug: string;
}