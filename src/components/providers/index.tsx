import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from '../ui/sonner';

type Props = {
  children: React.ReactNode;
  locale: string;
};

export default async function RootLayout({ children }: Props) {
  return (
    <NextIntlClientProvider>
      <Toaster />
      {children}
    </NextIntlClientProvider>
  );
}
