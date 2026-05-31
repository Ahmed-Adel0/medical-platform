import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import SectionHeader from '@/components/shared/section-header';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { ArrowRight } from 'lucide-react';
import { ServiceCard } from '@/components/shared/cards/service-card';
import Container from '@/components/shared/Container';
import Section from '@/components/shared/section';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/api/server';

export default async function HomeServices() {
  const t = await getTranslations('services');

  const supabase = await createClient();
  const { data } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  const services = data ?? [];

  return (
    <Section className="bg-container border-border/30 relative overflow-hidden border-y py-24 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-primary/5 absolute inset-s-1/4 top-0 h-80 w-80 rounded-full blur-[100px]" />
        <div className="absolute inset-e-1/4 bottom-0 h-64 w-64 rounded-full bg-cyan-500/5 blur-[100px]" />
      </div>

      <Container className="relative z-10 mx-auto">
        {/* Section Header */}
        <ScrollReveal yOffset={24}>
          <SectionHeader
            badge={t('section-badge')}
            title={
              <>
                {t('section-title-start')}
                <span className="text-primary">
                  {t('section-title-highlight')}
                </span>
                {t('section-title-end')}
              </>
            }
            subtitle={t('section-subtitle')}
            theme="light"
            className="mb-16"
          />
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.id}
              delay={index * 0.1}
              yOffset={36}
              className="h-full"
            >
              <div className="h-full min-h-0 flex-1">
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

        {services.length === 0 && (
          <p className="text-muted-foreground py-16 text-center text-sm">
            لا توجد خدمات متاحة حالياً
          </p>
        )}

        <ScrollReveal delay={0.2} yOffset={20} className="mt-16 text-center">
          <Button
            asChild
            variant="default"
            size="lg"
            className="rounded-full px-8 py-6"
          >
            <Link href="/services" className="group">
              {t('view-all')}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
              />
            </Link>
          </Button>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
