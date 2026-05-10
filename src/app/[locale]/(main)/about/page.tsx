import { getTranslations } from 'next-intl/server';
import { DOCTOR_PROFILE } from '@/lib/constants/doctor.constant';
import { EducationItem } from '@/lib/types/doctor/doctor';
import SectionHeader from '@/components/shared/section-header';
import DoctorsGrid from './_components/doctors-grid';
import DoctorPageContent from './_components/doctor-page-content';

export default async function AboutCenterPage() {
  const t = await getTranslations('about');
  const d = await getTranslations('doctor');

  // Currently simulating the list of doctors with our single doctor profile.
  // In the future, this will be an array fetched from a database or a larger constant.
  const doctors = [
    {
      id: 'ali-hamed', // This links to /doctors/ali-hamed
      name: d('name'),
      specialty: d('specialty'),
      image: DOCTOR_PROFILE.image,
    }
  ];

  // Merge static education entries with translated degree names for the full profile view
  const education: EducationItem[] = DOCTOR_PROFILE.education.map((item, index) => ({
    ...item,
    degree: d(`education.${index}.degree`),
  }));

  if (doctors.length === 1) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#0c0c2e] via-[#0e1a4a] to-[#03033b] pt-24 pb-16">
        <div className="container mx-auto px-4 xl:px-20 text-center mb-8 lg:mb-12">
           <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">{t('single-doctor-title')}</h1>
           <p className="text-blue-100/70 max-w-2xl mx-auto text-lg">{t('single-doctor-subtitle')}</p>
        </div>
        <DoctorPageContent
          name={d('name')}
          specialty={d('specialty')}
          bio={d('bio')}
          licenseLabel={d('license')}
          experienceLabel={d('experience')}
          education={education}
          educationTitle={d('education-title')}
          certificationsTitle={d('certifications-title')}
          statsLabels={{
            cases: d('stats.cases'),
            surgeries: d('stats.surgeries'),
            branches: d('stats.branches'),
          }}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0c0c2e] via-[#0e1a4a] to-[#03033b]">
      {/* Hero Section */}
      <div className="relative overflow-hidden py-16 sm:py-20 border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] start-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 xl:px-20 relative z-10">
          <SectionHeader
            title={t('page-title')}
            subtitle={t('page-subtitle')}
            theme="dark"
            as="h1"
          />
        </div>
      </div>

      {/* Center Intro & Vision */}
      <section className="py-16 lg:py-24 relative z-10">
        <div className="container mx-auto px-4 xl:px-20 text-center max-w-4xl space-y-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            {t('intro-title')}
          </h2>
          <p className="text-blue-100/70 text-lg leading-relaxed">
            {t('intro-text')}
          </p>
        </div>
      </section>

      {/* If there are MULTIPLE doctors, render the Grid! */}
      <section className="py-16 lg:py-24 bg-white/5 relative z-10 border-t border-white/10">
        <div className="container mx-auto px-4 xl:px-20 space-y-12 lg:space-y-16">
          <SectionHeader
            title={t('team-title')}
            subtitle={t('team-subtitle')}
            theme="dark"
          />
          
          <DoctorsGrid 
            doctors={doctors} 
            readMoreLabel={t('read-more')} 
          />
        </div>
      </section>
    </main>
  );
}
