'use client'
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';
import useUser from '@/app/[locale]/hooks/useGetUser';
import AuthBtns from './_components/navbar-auth-btns';
import Avatar from './_components/navbar-avatar';

export default function Navbar() {
  const t = useTranslations("auth")
  const { user } = useUser()
  console.log(user)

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

            {user ? (<Avatar imgUrl={user?.imgUrl} role={user?.role} name={user?.username} className='' />) : (<AuthBtns />)}
          </div>

          {/* Mobile Navigation Trigger */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}