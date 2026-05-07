import type { Metadata } from 'next';
import '@/app/globals.css';
import Providers from '@/components/providers';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/navigation';
import Navbar from '@/components/layout/navbar/navbar';
import Footer from '@/components/layout/footer/footer';

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ }: Omit<
  LayoutProps,
  'children'
>): Promise<Metadata> {
  const t = await getTranslations('common');

  return {
    title: t('title'),
    alternates: {
      canonical: '/',
      languages: {
        en: '/en',
        ar: '/ar',
      },
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body
        className={`antialiased flex flex-col min-h-screen [@media(min-width:1920px)]:container [@media(min-width:1920px)]:mx-auto`}
      >
        <Providers locale={locale}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
