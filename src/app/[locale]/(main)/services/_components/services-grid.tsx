import { getTranslations } from 'next-intl/server';
import { SERVICES } from '@/lib/constants/services.constant';
import { ServiceCard } from '@/components/shared/cards/service-card';

export default async function ServicesGrid() {
  const t = await getTranslations('services');

  return (
    <section className="relative py-24 bg-muted/50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 start-0 w-96 h-96 bg-secondary/30 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-10 end-0 w-96 h-96 bg-secondary/30 rounded-full blur-[120px] opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {await Promise.all(SERVICES.map(async (service, index) => {
            const tItems = await getTranslations('services.items');

            return (
              <ServiceCard 
                key={service.id}
                id={service.id}
                title={tItems(`${service.id}.title` as any)}
                description={tItems(`${service.id}.description` as any)}
                icon={service.icon}
                index={index}
                href={`/services/${service.id}`}
                features={[t('feature-1'), t('feature-2')]}
              />
            );
          }))}
        </div>
      </div>
    </section>
  );
}
