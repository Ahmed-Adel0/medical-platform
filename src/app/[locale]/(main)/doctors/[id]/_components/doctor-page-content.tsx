import { DOCTOR_PROFILE, DOCTOR_STATS } from '@/lib/constants/doctor.constant';
import { EducationItem } from '@/lib/types/doctor/doctor';
import DoctorAvatar from '../../../_components/doctor-profile/_components/doctor-avatar';
import DoctorBio from '../../../_components/doctor-profile/_components/doctor-bio';
import DoctorStatsGrid from '../../../_components/doctor-profile/_components/doctor-stats';
import DoctorEducation from '../../../_components/doctor-profile/_components/doctor-education';
import DoctorCertifications from '../../../_components/doctor-profile/_components/doctor-certifications';

interface DoctorPageContentProps {
  name: string;
  specialty: string;
  bio: string;
  licenseLabel: string;
  experienceLabel: string;
  education: EducationItem[];
  educationTitle: string;
  certificationsTitle: string;
  statsLabels: {
    cases: string;
    surgeries: string;
    branches: string;
  };
}

export default function DoctorPageContent({
  name,
  specialty,
  bio,
  licenseLabel,
  experienceLabel,
  education,
  educationTitle,
  certificationsTitle,
  statsLabels,
}: DoctorPageContentProps) {
  return (
    <div className="container mx-auto px-4 xl:px-20 py-16 sm:py-20 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* LEFT */}
        <div className="flex flex-col items-center lg:items-start gap-8 lg:sticky lg:top-24">
          <DoctorAvatar image={DOCTOR_PROFILE.image} name={name} />
          <DoctorStatsGrid
            stats={DOCTOR_STATS}
            casesLabel={statsLabels.cases}
            surgeriesLabel={statsLabels.surgeries}
            branchesLabel={statsLabels.branches}
          />
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-10">
          <DoctorBio
            name={name}
            specialty={specialty}
            bio={bio}
            licenseNumber={DOCTOR_PROFILE.licenseNumber}
            yearsOfExperience={DOCTOR_PROFILE.yearsOfExperience}
            licenseLabel={licenseLabel}
            experienceLabel={experienceLabel}
          />

          <DoctorEducation education={education} title={educationTitle} />

          <DoctorCertifications
            certifications={DOCTOR_PROFILE.certifications}
            title={certificationsTitle}
          />
        </div>
      </div>
    </div>
  );
}
