import { getTranslations } from 'next-intl/server';
import PageHeader from '@/components/shared/page-header';
import PageContent from '@/components/shared/page-content';
import BookingSection from './_components/booking-section';
import { ScrollReveal } from '@/components/shared/scroll-reveal';

export default async function Booking() {
  const t = await getTranslations('booking');

  return (
    <main className="min-h-screen bg-background pb-12">
      <PageHeader title={t('title')} subtitle={t('page-subtitle')} />
      <PageContent className="py-8 md:py-10 lg:py-12">
        <ScrollReveal>
          <BookingSection hideHeader />
        </ScrollReveal>
      </PageContent>
    </main>
  );
}
