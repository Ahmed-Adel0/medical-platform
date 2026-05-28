import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Hero from './_components/hero/Hero';
import HomeStats from './_components/home-stats';
import { Testimonials } from './_components/testimonials';
import HomeAbout from './_components/home-about';
import DoctorProfile from './_components/doctor-profile/DoctorProfile';
import HomeFAQ from './_components/testimonials/home-faq';
import BookingSection from './booking/_components/booking-section';
import HomeServices from './services/home-services';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import WorksSection from '@/components/shared/works-section';
import SectionHeader from '@/components/shared/section-header';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'common'>({
    locale,
    namespace: 'common',
  });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `https://medical-platform.com/${locale}`,
      siteName: t('title'),
      images: [
        {
          url: '/og-image.jpg', // Placeholder for actual OG image
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg'],
    },
  };
}

export default async function Home() {
  const tWorks = await getTranslations('worksPage');
  return (
    <main className="flex flex-col items-center">
      <Hero />
      <HomeStats />
      <ScrollReveal>
        <HomeAbout />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <DoctorProfile />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <HomeServices />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <section className="bg-background w-full py-16 lg:py-20">
          <div className="container mx-auto px-4 xl:px-20">
            <SectionHeader
              badge={tWorks('badge')}
              title={tWorks('title')}
              subtitle={tWorks('subtitle')}
              theme="light"
              className="mb-12"
            />
            <WorksSection />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <Testimonials />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <HomeFAQ />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="container mx-auto w-full px-4">
          <BookingSection />
        </div>
      </ScrollReveal>
    </main>
  );
}
