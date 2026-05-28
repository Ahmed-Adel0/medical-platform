import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DoctorPageContent from './_components/doctor-page-content';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { EducationItem } from '../../../../../../public/data/data.types';
import { data } from '../../../../../../public/data/data';

type Props = {
  params: Promise<{
    id: string;
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const t = await getTranslations<'doctor'>({
    locale,
    namespace: 'doctor',
  });

  const { doctor_profile, members } = data.doctor;
  const member = members.find((m) => m.id === id);

  const title = member ? member.name : t('name');
  const description = member ? member.specialty : t('specialty');
  const image = member ? member.image : doctor_profile.image;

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
          url: image,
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
      images: [image],
    },
  };
}

export default async function DoctorProfilePage(props: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const params = await props.params;
  const { id } = params;
  const { doctor_profile, members } = data.doctor;

  const member = members.find((m) => m.id === id);
  if (!member) notFound();

  const t = await getTranslations('doctor');

  const education: EducationItem[] = doctor_profile.education.map(
    (item, index) => ({
      ...item,
      degree: t(`education.${index}.degree`),
    }),
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-muted/30 via-background to-background">
      <PageHeader title={member.name} subtitle={member.specialty} />

      <PageContent className="py-8 md:py-10">
        <ScrollReveal delay={0.1}>
          <DoctorPageContent
            image={member.image}
            name={member.name}
            specialty={member.specialty}
            bio={t('bio')}
            licenseLabel={t('license')}
            experienceLabel={t('experience')}
            education={education}
            educationTitle={t('education-title')}
            certificationsTitle={t('certifications-title')}
          />
        </ScrollReveal>
      </PageContent>
    </main>
  );
}
