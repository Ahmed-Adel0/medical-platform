import { getTranslations } from 'next-intl/server';
import { SERVICES } from '@/lib/constants/services.constant';
import { Link } from '@/i18n/navigation';
import SectionHeader from '@/components/shared/section-header';
import { ServiceCard } from '@/components/shared/cards/service-card';
import { ArrowRight } from 'lucide-react';

export default async function HomeServices() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-20 md:py-24 overflow-hidden bg-muted/30">

      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 start-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 end-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge={t('section-badge')}
          title={t('section-title')}
          subtitle={t('section-subtitle')}
          theme="light"
          className="mb-16"
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(async (service) => {
            const tItems = await getTranslations('services.items');
            return (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={tItems(`${service.id}.title` as any)}
                description={tItems(`${service.id}.description` as any)}
                icon={service.icon}
                href={`/services/${service.id}`}
              />
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-10 py-3.5 rounded-full bg-gradient-to-r from-primary to-[#0ea5e9] text-white font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all text-sm hover:scale-105 animate-cta-pulse"
          >
            {t('view-all')}
            <ArrowRight size={16} className="rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
