import { getTestimonials } from '../../testimonial/_hook/get-testimonials';
import { createClient } from '@/lib/api/server';
import { getTranslations } from 'next-intl/server';
import TestimonialsCarousel from './testimonial-carousel';
import StartFeedback from './start-feedback';

export default async function Testimonials() {
  // Translation
  const t = await getTranslations('testimonials');

  // Fetch
  const supabase = await createClient();
  const result = await getTestimonials(supabase);

  return (
    <section className="py-8">
      {/* Title */}
      <div className="flex flex-col items-center justify-center space-y-3">
        <h1 className="text-xl font-bold text-[#2980CE] sm:text-2xl md:text-3xl">
          {t('page-title')}
        </h1>
        <h2 className="text-base font-semibold sm:text-xl md:text-4xl">
          {t('page-subtitle')}
        </h2>
        <p className="text-muted-foreground px-4 text-center font-medium md:max-w-125 md:px-0">
          {t('page-description')}
        </p>
      </div>

      {/* Testimonials Carousel */}
      <TestimonialsCarousel feedback={result.data} />

      {/*  Feedback */}
      <StartFeedback />
    </section>
  );
}
