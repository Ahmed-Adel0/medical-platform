import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../../public/data/data';

type Props = {
  params: Promise<{
    id: string;
    locale: string;
  }>;
};

const { services, domainName } = data;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const serviceExists = services.some((s) => s.id === id);
  if (!serviceExists) return {};

  const t = await getTranslations<'services.items'>({ locale, namespace: 'services.items' });
  const title = t(`${id}.title` as any);
  const description = t(`${id}.description` as any);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://${domainName}/${locale}/services/${id}`,
      siteName: title,
      images: [
        {
          url: `/services/${id}-og.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: locale,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/services/${id}-og.jpg`],
    },
  };
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const t = await getTranslations('services');
  const tItems = await getTranslations('services.items');
  const Icon = service.icon;
  const title = tItems(`${id}.title` as any);
  const description = tItems(`${id}.description` as any);

  return (
    <main className="min-h-screen bg-background pb-12">
      <PageHeader title={title} subtitle={description} />

      <PageContent className="py-8 md:py-10">
        <ScrollReveal>
          <div className="flex flex-col items-start gap-8 rounded-3xl border border-border bg-card p-6 shadow-sm md:flex-row md:p-10 lg:gap-10">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-border bg-muted/50 text-foreground shadow-sm lg:h-24 lg:w-24">
              <Icon size={40} />
            </div>

            <div className="flex-1 space-y-6">
              <div className="border-t border-border pt-6">
                <h2 className="mb-5 text-xl font-bold text-foreground">{t('page-title')}</h2>
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <div className="me-3 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {t('feature-1')}
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <div className="me-3 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {t('feature-2')}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </PageContent>
    </main>
  );
}
