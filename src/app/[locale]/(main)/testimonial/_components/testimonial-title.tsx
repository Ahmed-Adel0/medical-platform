import { HandHeart, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import TestimonialFeatureItem from './testimonial-feature-item';
import Image from 'next/image';

export default function TestimonialTitle() {
  // Translation
  const t = useTranslations('testimonials');
  return (
    <section className="p-10">
      {/* Title */}
      <div className="space-y-4">
        <h1 className="text-sidebar-primary text-2xl">{t('title')}</h1>
        <h2 className="text-accent-foreground text-3xl font-semibold">
          {t('text')}
        </h2>
        <p className="text-muted-foreground text-lg">{t('description')}</p>
      </div>

      {/* Features */}
      <TestimonialFeatureItem
        icon={<Lock className="size-6 text-white" />}
        title={t('text-title-first')}
        description={t('description-title-first')}
      />

      <TestimonialFeatureItem
        icon={<HandHeart className="size-6 text-white" />}
        title={t('text-title-second')}
        description={t('description-title-second')}
      />

      {/* Image */}
      <div className="relative mt-6 h-65 w-full">
        <Image
          src="/assets/images/clincal.png"
          alt="clinc"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-xl object-cover"
        />
      </div>
    </section>
  );
}
