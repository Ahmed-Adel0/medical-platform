import { getTranslations } from 'next-intl/server';
import { ServiceCard } from '@/components/shared/cards/service-card';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { data } from '../../../../../../public/data/data';

export default async function ServicesGrid() {
  const t = await getTranslations('services');
  const tItems = await getTranslations('services.items');
  const { services } = data;

  const servicesData = await Promise.all(
    services.map(async (service, index) => ({
      ...service,
      title: tItems(`${service.id}.title` as any),
      description: tItems(`${service.id}.description` as any),
      index,
      features: [t('feature-1'), t('feature-2')]
    }))
  );

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-10 inset-s-0 h-96 w-96 rounded-full bg-primary/5 opacity-40 blur-[120px]" />
        <div className="absolute bottom-10 inset-e-0 h-96 w-96 rounded-full bg-cyan-500/5 opacity-40 blur-[120px]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
        {servicesData.map((service) => (
          <ScrollReveal
            key={service.id}
            delay={service.index * 0.1}
            yOffset={36}
            className="h-full"
          >
            <div className="flex h-full min-h-0 flex-1">
              <ServiceCard
                id={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon.name || 'Stethoscope'}
                index={service.index}
                features={service.features}
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
