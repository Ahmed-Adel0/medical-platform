import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import React from 'react';
import TestimonialForm from './_components/testimonial-form';
import TestimonialTitle from './_components/testimonial-title';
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

export default function page() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-12 bg-muted min-h-screen">
      {/* Title */}
      <section className="col-span-12 lg:col-span-5 ">
        <ScrollReveal>
          <TestimonialTitle />
        </ScrollReveal>
      </section>

      {/* Form */}
      <section className="col-span-12 lg:col-span-7 p-10">
        <ScrollReveal delay={0.2}>
          <TestimonialForm />
        </ScrollReveal>
      </section>
    </main>
  );
}
