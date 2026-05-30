import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import SectionHeader from '@/components/shared/section-header';
import DoctorsGrid from './_components/doctors-grid';
import HomeAbout from '../_components/home-about';
import PageHeader from '@/components/shared/page-header';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../public/data/data';
import Section from '@/components/shared/section';
import Container from '@/components/shared/Container';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'about'>({
    locale,
    namespace: 'about',
  });

  return {
    title: t('page-title'),
    description: t('page-subtitle'),
    openGraph: {
      title: t('page-title'),
      description: t('page-subtitle'),
      url: `https://medical-platform.com/${locale}/about`,
      siteName: t('page-title'),
      images: [
        {
          url: '/about-og.jpg',
          width: 1200,
          height: 630,
          alt: t('page-title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('page-title'),
      description: t('page-subtitle'),
      images: ['/about-og.jpg'],
    },
  };
}

export default async function AboutCenterPage() {
  const t = await getTranslations('about');
  const { members } = data.doctor;

  return (
    <main className="min-h-screen bg-background">
      <PageHeader title={t('page-title')} subtitle={t('page-subtitle')} />

      <HomeAbout hideReadMore />

      <Section id="team" className="border-t border-border bg-primary/5 py-12 lg:py-16 scroll-mt-24">
        <Container className="mx-auto space-y-10 lg:space-y-12 xl:px-20">
          <ScrollReveal delay={0.1}>
            <SectionHeader
              title={t('team-title')}
              subtitle={t('team-subtitle')}
              theme="dark"
            />

            <div className="mt-10">
              <DoctorsGrid
                doctors={members}
                readMoreLabel={t('read-more')}
              />
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  );
}
