import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import React from 'react';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import FaqList from './_components/faq-list';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../public/data/data';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'faq'>({
    locale,
    namespace: 'faq',
  });
  const { domainName } = data

  return {
    title: t('title'),
    description: t('subtitle'),
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      url: `https://${domainName}/${locale}/faq`,
      siteName: t('title'),
      images: [
        {
          url: '/faq-og.jpg',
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
      description: t('subtitle'),
      images: ['/faq-og.jpg'],
    },
  };
}

export default async function FAQPage() {
  const t = await getTranslations('faq.hero');
  return (
    <main className="min-h-screen bg-background pb-12">
      <PageHeader badge={t('badge')} title={t('title')} subtitle={t('subtitle')} />
      <PageContent className="py-8 md:py-10">
        <ScrollReveal>
          <FaqList />
        </ScrollReveal>
      </PageContent>
    </main>
  );
}
