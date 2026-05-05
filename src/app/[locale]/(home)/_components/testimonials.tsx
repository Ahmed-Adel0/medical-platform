import { getTestimonials } from '../../testimonial/_hook/get-testimonials';
import { createClient } from '@/lib/api/server';
import { getTranslations } from 'next-intl/server';

export default async function Testimonials() {
  // Translation
  const t = await getTranslations('testimonials');

  // Fetch
  const supabase = await createClient();
  const result = await getTestimonials(supabase);

  console.log(result);

  return (
    <section className='py-8'>
      {/* Title */}
      <div className="flex flex-col items-center justify-center space-y-3">
        <h1 className="text-xl text-[#2980CE] sm:text-2xl md:text-3xl font-bold">
          {t('page-title')}
        </h1>
        <h2 className="text-base sm:text-xl md:text-4xl font-semibold">
          {t('page-subtitle')}
        </h2>
        <p className="text-muted-foreground font-medium md:max-w-125 text-center">{t('page-description')}</p>
      </div>
    </section>
  );
}
