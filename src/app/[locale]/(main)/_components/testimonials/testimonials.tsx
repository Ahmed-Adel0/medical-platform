import { useGetTestimonials } from '@/lib/hooks/testimonials';
import { createClient } from '@/lib/api/server';
import { getTranslations } from 'next-intl/server';
import SectionHeader from '@/components/shared/section-header';
import TestimonialsCarousel from './testimonial-carousel';
import StartFeedback from './start-feedback';

import Section from '@/components/shared/section';

export default async function Testimonials() {
  // Translation
  const t = await getTranslations('testimonials');

  // Fetch
  const supabase = await createClient();
  const result = await useGetTestimonials(supabase);

  return (
    <Section>

      {/* Title */}
      <SectionHeader
        badge={t('section-badge')}
        title={t('page-title')}
        subtitle={t('page-subtitle')}
        theme="light"
        className="mb-12"
      />


      {/* Testimonials Carousel */}
      <TestimonialsCarousel feedback={result.data} />

      {/*  Feedback */}
      <div className='w-full'>
        <StartFeedback />
      </div>

    </Section>

  );
}
