import { NextIntlClientProvider } from 'next-intl';
import { Toaster } from '../ui/sonner';
import ReactQueryProvider from './components/react-query-provider';
import UserEmailProvider from './app/forget-password/email-provider';

type Props = {
  children: React.ReactNode;
  locale: string;
};

export default async function RootLayout({ children }: Props) {
  return (
    <NextIntlClientProvider>
      <ReactQueryProvider>
        <Toaster />
        <UserEmailProvider>{children}</UserEmailProvider>
      </ReactQueryProvider>
    </NextIntlClientProvider>
  );
}