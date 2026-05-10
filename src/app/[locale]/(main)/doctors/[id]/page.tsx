import { getTranslations } from 'next-intl/server';
import { DOCTOR_PROFILE } from '@/lib/constants/doctor.constant';
import { EducationItem } from '@/lib/types/doctor/doctor';
import DoctorPageHero from './_components/doctor-page-hero';
import DoctorPageContent from './_components/doctor-page-content';

export default async function DoctorProfilePage(
  props: { params: Promise<{ id: string; locale: string }> }
) {
  const params = await props.params;
  const { id } = params;

  // TODO: Fetch specific doctor data based on `id`
  // Example: const doctor = await fetchDoctorById(id);
  // if (!doctor) notFound();

  const t = await getTranslations('doctor');

  // Merge static education entries with translated degree names
  const education: EducationItem[] = DOCTOR_PROFILE.education.map((item, index) => ({
    ...item,
    degree: t(`education.${index}.degree`),
  }));

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0c0c2e] via-[#0e1a4a] to-[#03033b]">
      <DoctorPageHero
        title={t('page-title')}
        subtitle={t('page-subtitle')}
      />
      
      <DoctorPageContent
        name={t('name')}
        specialty={t('specialty')}
        bio={t('bio')}
        licenseLabel={t('license')}
        experienceLabel={t('experience')}
        education={education}
        educationTitle={t('education-title')}
        certificationsTitle={t('certifications-title')}
        statsLabels={{
          cases: t('stats.cases'),
          surgeries: t('stats.surgeries'),
          branches: t('stats.branches'),
        }}
      />
    </main>
  );
}
