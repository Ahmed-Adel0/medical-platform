import DoctorAvatar from '../../../_components/doctor-profile/_components/doctor-avatar';
import DoctorBio from '../../../_components/doctor-profile/_components/doctor-bio';
import DoctorEducation from '../../../_components/doctor-profile/_components/doctor-education';
import DoctorCertifications from '../../../_components/doctor-profile/_components/doctor-certifications';
import { data } from '../../../../../../../public/data/data';
import { EducationItem } from '../../../../../../../public/data/data.types';

interface DoctorPageContentProps {
  image: string;
  name: string;
  specialty: string;
  bio: string;
  licenseLabel: string;
  experienceLabel: string;
  education: EducationItem[];
  educationTitle: string;
  certificationsTitle: string;
}

export default function DoctorPageContent({
  image,
  name,
  specialty,
  bio,
  licenseLabel,
  experienceLabel,
  education,
  educationTitle,
  certificationsTitle,
}: DoctorPageContentProps) {
  const { doctor_profile } = data.doctor;

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      <div className="flex flex-col items-center lg:sticky lg:top-28 lg:items-start">
        <DoctorAvatar image={image} name={name} />
      </div>

      <div className="flex flex-col gap-8 rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8 lg:gap-10 lg:p-10">
        <DoctorBio
          name={name}
          specialty={specialty}
          bio={bio}
          licenseNumber={doctor_profile.licenseNumber}
          yearsOfExperience={doctor_profile.yearsOfExperience}
          licenseLabel={licenseLabel}
          experienceLabel={experienceLabel}
        />

        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <DoctorEducation education={education} title={educationTitle} />

        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <DoctorCertifications
          certifications={doctor_profile.certifications}
          title={certificationsTitle}
        />
      </div>
    </div>
  );
}
