import Footer from '@/components/layout/footer/footer';
import Navbar from '@/components/layout/navbar/navbar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
        {children}
      <Footer />
    </>
  );
}