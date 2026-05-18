import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import DoctorPageHero from './_components/doctor-page-hero';
import DoctorPageContent from './_components/doctor-page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { EducationItem } from '../../../../../../public/data/data.types';
import { data } from '../../../../../../public/data/data';

type Props = {
  params: Promise<{
    id: string;
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { id, locale } = await params;
  const t = await getTranslations<'doctor'>({
    locale,
    namespace: 'doctor',
  });
  // In a real app, you would fetch doctor details using `id`
  const title = t('name');
  const description = t('specialty');
  const { doctor_profile } = data.doctor

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://medical-platform.com/${locale}/doctors/${id}`,
      siteName: title,
      images: [
        {
          url: doctor_profile.image, // Use the doctor's actual image
          width: 800,
          height: 800,
          alt: title,
        },
      ],
      locale: locale,
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [doctor_profile.image],
    },
  };
}

export default async function DoctorProfilePage(
  props: { params: Promise<{ id: string; locale: string }> }
) {
  const params = await props.params;
  const { id } = params;
  const { doctor_profile } = data.doctor

  // TODO: Fetch specific doctor data based on `id`
  // Example: const doctor = await fetchDoctorById(id);
  // if (!doctor) notFound();

  const t = await getTranslations('doctor');

  // Merge static education entries with translated degree names
  const education: EducationItem[] = doctor_profile.education.map((item, index) => ({
    ...item,
    degree: t(`education.${index}.degree`),
  }));

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background/90 to-background/80">
      <DoctorPageHero
        title={t('page-title')}
        subtitle={t('page-subtitle')}
      />

      <ScrollReveal delay={0.1}>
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
      </ScrollReveal>
    </main>
  );
}
