"use client"
import { Button } from '@/components/ui/button';
import { DOCTOR_PROFILE, DOCTOR_STATS } from '@/lib/constants/doctor.constant';
import { EducationItem } from '@/lib/types/doctor/doctor';
import SectionHeader from '@/components/shared/section-header';
import DoctorAvatar from './_components/doctor-avatar';
import DoctorBio from './_components/doctor-bio';
import DoctorStatsGrid from './_components/doctor-stats';
import DoctorEducation from './_components/doctor-education';
import DoctorCertifications from './_components/doctor-certifications';
import { useTranslations } from 'next-intl';

export const scrollToSection = () => {
  const el = document.getElementById("booking");
  el?.scrollIntoView({ behavior: "smooth" });
};

export default function DoctorProfile() {
  const t = useTranslations('doctor');

  // Merge static education (institution + year) with translated degrees from i18n
  const education: EducationItem[] = DOCTOR_PROFILE.education.map((item, index) => ({
    ...item,
    degree: t(`education.${index}.degree`),
  }));

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#0c0c2e] via-[#0e1a4a] to-[#03033b] py-20 sm:py-28">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] start-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] end-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 xl:px-20 relative z-10">
        {/* Section header */}
        <SectionHeader
          badge={t('section-badge')}
          title={t('section-title')}
          subtitle={t('section-subtitle')}
          theme="dark"
          className="mb-16"
        />

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* LEFT – Avatar + Stats */}
          <div className="flex flex-col items-center lg:items-start gap-8">
            <DoctorAvatar
              image={DOCTOR_PROFILE.image}
              name={t('name')}
            />
            <DoctorStatsGrid
              stats={DOCTOR_STATS}
              casesLabel={t('stats.cases')}
              surgeriesLabel={t('stats.surgeries')}
              branchesLabel={t('stats.branches')}
            />
          </div>

          {/* RIGHT – Bio + Education + Certifications + CTA */}
          <div className="flex flex-col gap-8">
            <DoctorBio
              name={t('name')}
              specialty={t('specialty')}
              bio={t('bio')}
              licenseNumber={DOCTOR_PROFILE.licenseNumber}
              yearsOfExperience={DOCTOR_PROFILE.yearsOfExperience}
              licenseLabel={t('license')}
              experienceLabel={t('experience')}
            />

            <DoctorEducation
              education={education}
              title={t('education-title')}
            />

            <DoctorCertifications
              certifications={DOCTOR_PROFILE.certifications}
              title={t('certifications-title')}
            />

            {/* CTA Button */}
            <Button
              asChild
              className="self-start h-auto inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-full bg-gradient-to-r from-[#0449d2] to-[#71eaff] shadow-lg shadow-blue-700/30 hover:opacity-90 hover:text-white transition-opacity border-none"
            >
              <Button
                onClick={scrollToSection}
                className="flex items-center gap-2"
              >
                {t('cta')}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Button>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
