import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { ClipboardPenLine } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function StartFeedback() {
  // Translation
  const t = useTranslations('testimonials');

  return (
    <section className="mx-auto flex h-60 w-96 flex-col items-center justify-center space-y-4 rounded-3xl bg-[#0059BB] shadow-2xl">
      <ClipboardPenLine className="size-8 text-white" />
      <h2 className="text-2xl font-bold text-white">{t('page-form-title')}</h2>
      <p className="px-2 text-center text-[#bed9f4]">
        {t('page-form-subtitle')}
      </p>
      <Link href={'/testimonial'}>
        <Button className="w-32 cursor-pointer rounded-md bg-white py-5 text-base font-medium text-[#0059BB] hover:bg-blue-100 hover:text-black">
          {t('form-button')}
        </Button>
      </Link>
    </section>
  );
}
