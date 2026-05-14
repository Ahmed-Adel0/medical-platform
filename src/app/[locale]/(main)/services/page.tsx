import ServicesHero from './_components/services-hero';
import ServicesGrid from './_components/services-grid';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations<'services'>({
    locale,
    namespace: 'services',
  });

  return {
    title: t('page-title'),
    description: t('page-subtitle'),
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <ServicesHero />
      <ServicesGrid />
    </main>
  );
}