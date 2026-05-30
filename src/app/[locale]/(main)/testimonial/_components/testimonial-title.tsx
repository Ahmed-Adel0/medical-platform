import { HandHeart, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import TestimonialFeatureItem from './testimonial-feature-item';
import Image from 'next/image';

export default function TestimonialTitle() {
  const t = useTranslations('testimonials');

  return (
    <div className="space-y-6">
      <p className="text-lg leading-relaxed text-muted-foreground">
        {t('description')}
      </p>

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

      <div className="relative mt-2 h-65 w-full">
        <Image
          src="/assets/images/clincal.png"
          alt="clinc"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-xl object-cover"
        />
      </div>
    </div>
  );
}
