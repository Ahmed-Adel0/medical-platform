'use client';
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import useUser from '@/app/[locale]/hooks/useGetUser';
import Avatar from '@/components/layout/navbar/_components/navbar-avatar';

export default function Navbar({ initialUser }: { initialUser?: any }) {
  const authT = useTranslations('auth');
  const { user, isLoading } = useUser(initialUser);

  const isLoggedIn = !isLoading && !!user;
  const isGuest = !isLoading && !user;

  const dashboardHref =
    user?.role === 'ADMIN' || user?.role === 'RECEPTIONIST'
      ? '/dashboard/r'
      : '/dashboard/p';

  return (
    <header className="pointer-events-none fixed top-4 z-50 w-full px-4 xl:px-20">
      <div className="border-border/50 bg-background/70 hover:border-primary/20 pointer-events-auto container mx-auto flex items-center justify-between rounded-full border px-5 py-1.5 shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-xl">
        {/* Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/assets/images/logo.png"
              alt="CMed"
              width={120}
              height={40}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="bg-secondary/5 border-border/30 mx-8 hidden flex-1 items-center justify-center rounded-full border px-6 py-1.5 lg:flex">
          <DesktopMenu />
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Loading state: skeleton buttons */}
          {isLoading && (
            <div className="mr-2 hidden items-center gap-2 lg:flex rtl:mr-0 rtl:ml-2">
              <div className="h-9 w-20 animate-pulse rounded-full bg-foreground/10" />
              <div className="h-9 w-28 animate-pulse rounded-full bg-foreground/10" />
            </div>
          )}

          {/* Guest: Login + Register */}
          {isGuest && (
            <div className="mr-2 hidden items-center gap-2 lg:flex rtl:mr-0 rtl:ml-2">
              <Button
                asChild
                variant="ghost"
                className="text-foreground hover:text-primary px-4 font-medium"
              >
                <Link href="/login">{authT('login.title')}</Link>
              </Button>
              <Button
                asChild
                className="rounded-full px-5 font-medium shadow-md"
              >
                <Link href="/register">{authT('login.signup')}</Link>
              </Button>
            </div>
          )}

          {/* Logged in: Avatar → Dashboard */}
          {isLoggedIn && (
            <Link
              href={dashboardHref}
              className="border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 mr-2 hidden items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors lg:flex rtl:mr-0 rtl:ml-2"
            >
              <Avatar
                imgUrl={user?.img_url}
                name={user?.username}
                size={28}
                role={user?.role}
              />
              <span className="max-w-[100px] truncate">{user?.username}</span>
            </Link>
          )}

          <div className="bg-secondary/5 border-border/30 hidden items-center gap-3 rounded-full border p-1 lg:flex">
            <ModeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile Nav */}
          <div className="bg-secondary/5 border-border/30 flex items-center rounded-full border p-1 lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
