import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import React from 'react';
import TestimonialForm from './_components/testimonial-form';
import TestimonialTitle from './_components/testimonial-title';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'testimonials'>({
    locale,
    namespace: 'testimonials',
  });

  return {
    title: t('page-title'),
    description: t('page-subtitle'),
    openGraph: {
      title: t('page-title'),
      description: t('page-subtitle'),
      url: `https://medical-platform.com/${locale}/testimonial`,
      siteName: t('page-title'),
      images: [
        {
          url: '/testimonial-og.jpg',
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
      title: t('page-title'),
      description: t('page-subtitle'),
      images: ['/testimonial-og.jpg'],
    },
  };
}

export default async function TestimonialPage() {
  const t = await getTranslations('testimonials');

  return (
    <main className="min-h-screen bg-background pb-12">
      <PageHeader
        badge={t('section-badge')}
        title={t('page-title')}
        subtitle={t('page-subtitle')}
      />
      <PageContent className="py-8 md:py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <section className="lg:col-span-5">
            <ScrollReveal>
              <TestimonialTitle />
            </ScrollReveal>
          </section>
          <section className="lg:col-span-7">
            <ScrollReveal delay={0.15}>
              <TestimonialForm />
            </ScrollReveal>
          </section>
        </div>
      </PageContent>
    </main>
  );
}
