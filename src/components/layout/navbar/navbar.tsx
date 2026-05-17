'use client'
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import useUser from '@/app/[locale]/hooks/useGetUser';
import CTA from './_components/navbar-cta';
import Avatar from './_components/navbar-avatar';

export default function Navbar() {
  const brand = useTranslations("common")
  const { user } = useUser()

  console.log(user)
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2">
          {/* temp logo */}
          <span className="text-xl font-bold text-primary">{brand("title")}</span>
        </Link>

        {/* Actions & Menus Section */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* map */}
          <DesktopMenu />
          <div className='hidden md:flex items-center gap-2'>
            {/* Desktop Language Switcher, Theme Toggle & Auth Buttons */}
            <ModeToggle />
            <LanguageSwitcher />
            {/* AVATAR || CTA */}
            {user ? <Avatar imgUrl={user?.avatar_url} name={user?.username} role={user.role} /> : <CTA />}
          </div>
          {/* map */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}