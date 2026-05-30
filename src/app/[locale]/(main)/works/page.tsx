import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import WorksSection from '@/components/shared/works-section';

import WorksClient from './_components/WorksClient';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import { data } from '../../../../../public/data/data';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'worksPage'>({
    locale,
    namespace: 'worksPage',
  });
  const { domainName } = data;

  return {
    title: t('title'),
    description: t('subtitle'),
    openGraph: {
      title: t('title'),
      description: t('subtitle'),
      url: `https://${domainName}/${locale}/works`,
      siteName: t('title'),
      images: [
        {
          url: '/og-image.jpg',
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
      images: ['/og-image.jpg'],
    },
  };
}

export default async function WorksPage() {
  const t = await getTranslations('worksPage');
  return (
    <main className="bg-background min-h-screen pb-12">
      <PageHeader
        badge={t('badge')}
        title={t('title')}
        subtitle={t('subtitle')}
      />
      <PageContent className="py-8 md:py-10">
        <WorksClient />
      </PageContent>
    </main>
  );
}
