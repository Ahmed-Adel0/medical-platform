import { useTranslations } from 'next-intl';
import Testimonials from './_components/testimonials';

export default function Home() {
  const t = useTranslations('Common');
  return (
    <div>
      <h1>{t('title')}</h1>
      <Testimonials/>
    </div>
  );
}
