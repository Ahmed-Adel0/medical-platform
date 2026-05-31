import Footer from '@/components/layout/footer/footer';
import Navbar from '@/components/layout/navbar/navbar';
import { FloatingCTA } from '@/components/shared/floating-cta';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { createClient } from '@/lib/api/server';

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    profile = data;
  }

  return (
    <>
      <Navbar initialUser={profile} />
      {children}
      <FloatingCTA />
      <ScrollReveal once={true}>
        <Footer />
      </ScrollReveal>
    </>
  );
}