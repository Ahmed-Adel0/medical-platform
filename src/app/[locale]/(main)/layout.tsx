import Footer from '@/components/layout/footer/footer';
import Navbar from '@/components/layout/navbar/navbar';
import { FloatingCTA } from '@/components/shared/floating-cta';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
        {children}
      <FloatingCTA />
      <Footer />
    </>
  );
}