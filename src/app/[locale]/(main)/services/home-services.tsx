import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import SectionHeader from '@/components/shared/section-header';
import { ServiceCard } from '@/components/shared/cards/service-card';
import { ArrowRight } from 'lucide-react';
import { data } from '../../../../../public/data/data';

export default async function HomeServices() {
  const t = await getTranslations('services');
  const { services } = data

  return (
    <section className="relative py-24 md:py-28 overflow-hidden bg-slate-50/50 dark:bg-slate-950/20 border-y border-border/30">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 start-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 end-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge={t('section-badge')}
          title={
            <>
              {t('section-title-start')}
              <span className="text-primary">{t('section-title-highlight')}</span>
              {t('section-title-end')}
            </>
          }
          subtitle={t('section-subtitle')}
          theme="light"
          className="mb-16"
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(async (service) => {
            const tItems = await getTranslations('services.items');
            return (
              <div
                key={service.id}
                id={service.id}
                title={tItems(`${service.id}.title` as any)}
                description={tItems(`${service.id}.description` as any)}
                icon={service.icon}
              />
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/10 hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 text-sm hover:-translate-y-[1px] active:translate-y-0 flex items-center justify-center"
          >
            {t('view-all')}
            <ArrowRight size={16} className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
