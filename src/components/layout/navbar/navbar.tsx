'use client'
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';

export default function Navbar() {
  const brand = useTranslations("common")
  const { user } = useUser()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo Section */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Image
              src="/assets/images/logo.png"
              alt="Logo"
              width={130}
              height={44}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation Menu */}
        <nav className="hidden md:flex items-center justify-center flex-1">
          <DesktopMenu />
        </nav>

        {/* Right: Actions & CTA Section */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <ModeToggle />
            <LanguageSwitcher />
            
            <div className="h-6 w-[1px] bg-border/80 mx-2" />
            
            {/* Login Link */}
            <Link 
              href="/login" 
              className="text-[15px] font-medium text-foreground/75 hover:text-primary transition-colors px-3 py-2"
            >
              {t('login.title')}
            </Link>
            
            {/* Join Us (Register) CTA Button */}
            <Link
              href="/register"
              className="px-6 py-2.5 text-[15px] font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 flex items-center justify-center"
            >
              {t('register.title')}
            </Link>
          </div>

          {/* Mobile Navigation Trigger */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}