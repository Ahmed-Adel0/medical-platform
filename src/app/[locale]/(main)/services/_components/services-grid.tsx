import { getTranslations } from 'next-intl/server';
import { ServiceCard } from '@/components/shared/cards/service-card';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { createClient } from '@/lib/api/server';
import { Stethoscope } from 'lucide-react';

export default async function ServicesGrid() {
  const t = await getTranslations('services');

  const supabase = await createClient();
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });
  if (!services || services.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
        <Stethoscope className="text-muted-foreground/30 h-10 w-10" />
        <p className="text-muted-foreground text-sm">
          لا توجد خدمات متاحة حالياً
        </p>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-primary/5 absolute inset-s-0 top-10 h-96 w-96 rounded-full opacity-40 blur-[120px]" />
        <div className="absolute inset-e-0 bottom-10 h-96 w-96 rounded-full bg-cyan-500/5 opacity-40 blur-[120px]" />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ScrollReveal
            key={service.id}
            delay={index * 0.1}
            yOffset={36}
            className="h-full"
          >
            <div className="flex h-full min-h-0 flex-1">
              <ServiceCard
                id={service.id}
                title={service.name}
                description={service.description ?? ''}
                icon={service.icon ?? 'Stethoscope'}
                index={index}
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
