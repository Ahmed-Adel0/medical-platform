import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export default function Navbar() {
  const t = useTranslations('auth');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2">
          {/* temp logo */}
          <span className="text-xl font-bold text-primary">Medical</span>
        </Link>

        {/* Actions & Menus Section */}
        <div className="flex items-center gap-2 md:gap-4">
          <DesktopMenu />
          <div className='hidden md:flex items-center gap-2'>
            {/* Desktop Language Switcher & Auth Buttons */}
            <LanguageSwitcher />
            <div className="flex items-center gap-2 ms-2 border-s border-border ps-4">
              {/* Auth Buttons */}
              <Button asChild variant="ghost">
                <Link href="/login">{t('login.title')}</Link>
              </Button>
              <button
                className="w-full sm:w-auto px-6 py-2 text-sm sm:text-base bg-gradient-to-tl from-[#0449d2] to-[#71eaff] text-white rounded font-bold shadow-2xl shadow-sidebar-primary/20 transition-colors"
              >
                <Link href="/register">{t('register.title')}</Link>
              </button>
            </div>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}