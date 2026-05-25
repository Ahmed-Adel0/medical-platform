'use client';
import { FooterBrand } from './_components/footer-brand';
import { FooterLinks } from './_components/footer-links';
import { FooterContact } from './_components/footer-contact';
import { FooterBottom } from './_components/footer-bottom';
import { usePathname } from '@/i18n/navigation';

export default function Footer() {

  const pathname = usePathname();
  const isDashboard = pathname?.includes('/dashboard');

  if (isDashboard) {
    return null;
  }
  return (
    <footer className="bg-secondary/5 text-foreground border-border/50 border-t">
      {/* Top accent line */}
      <div className="from-primary/50 via-secondary/50 h-1 w-full bg-linear-to-r to-transparent" />

      <div className="container mx-auto px-4 py-12">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterBrand />
          </div>

          {/* Quick & Legal Links */}
          <div className="sm:col-span-2 lg:col-span-2">
            <FooterLinks />
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterContact />
          </div>
        </div>

        {/* Bottom bar: copyright + social */}
        <FooterBottom />
      </div>
    </footer>
  );
}
