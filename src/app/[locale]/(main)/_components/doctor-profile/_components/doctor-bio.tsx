interface DoctorBioProps {
  name: string;
  specialty: string;
  bio: string;
  licenseNumber: string;
  yearsOfExperience: number;
  licenseLabel: string;
  experienceLabel: string;
}

export default function DoctorBio({
  name,
  specialty,
  bio,
  licenseNumber,
  yearsOfExperience,
  licenseLabel,
  experienceLabel,
}: DoctorBioProps) {
  return (
    <div className="space-y-4">
      {/* Name & Specialty — come from i18n */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {name}
        </h2>
        <p className="mt-1 text-base sm:text-lg font-medium text-[#71eaff]">
          {specialty}
        </p>
      </div>

      {/* Bio — comes from i18n */}
      <p className="text-white/70 leading-relaxed text-sm sm:text-base max-w-lg">
        {bio}
      </p>

      {/* Professional tags — labels from i18n, values from constant */}
      <div className="flex flex-wrap gap-3 pt-1">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/90">
          <svg className="w-4 h-4 text-[#71eaff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
          <span>{licenseLabel}: <strong>{licenseNumber}</strong></span>
        </div>

        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/90">
          <svg className="w-4 h-4 text-[#71eaff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{yearsOfExperience}+ {experienceLabel}</span>
        </div>
      </div>
    </div>
  );
}
