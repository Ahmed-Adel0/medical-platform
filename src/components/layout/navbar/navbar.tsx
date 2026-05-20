'use client';
import { DesktopMenu } from './_components/desktop-menu';
import { MobileMenu } from './_components/mobile-menu';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { LanguageSwitcher } from './_components/language-switcher';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/shared/mode-toggle';
import Image from 'next/image';
import useUser from '@/app/[locale]/hooks/useGetUser';
import AuthBtns from './_components/navbar-auth-btns';
import Avatar from './_components/navbar-avatar';
import { useEffect, useRef, useState } from 'react';
import useLogin from '@/app/[locale]/(auth)/login/hooks/useLogin';

export default function Navbar() {
  const t = useTranslations('auth');
  const { user } = useUser();
  console.log(user);
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { signOut } = useLogin();

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  // Hide navbar entirely when inside dashboard routes
  if (typeof window !== 'undefined' && pathname?.includes('/dashboard')) {
    return null;
  }

  return (
    <header className="border-border/80 bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo Section */}
        <div className="flex items-center">
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-90"
          >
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
        <nav className="hidden flex-1 items-center justify-center md:flex">
          <DesktopMenu />
        </nav>

        {/* Right: Actions & CTA Section */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 md:flex">
            <ModeToggle />
            <LanguageSwitcher />
            <div className="bg-border/80 mx-2 h-6 w-[1px]" />

            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((s) => !s)}
                  className="flex items-center gap-2 rounded-full p-1"
                  aria-label="Account"
                >
                  <Avatar
                    imgUrl={user?.imgUrl}
                    role={user?.role}
                    name={user?.username}
                    className=""
                  />
                </button>

                {menuOpen && (
                  <div className="bg-card absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-lg border shadow-lg">
                    <div className="px-4 py-3 text-sm">
                      <div className="font-medium">{user?.username}</div>
                      <div className="text-muted-foreground text-xs">
                        {user?.role}
                      </div>
                    </div>
                    <div className="border-t" />
                    <div className="flex flex-col p-2">
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          router.push('/profile');
                        }}
                        className="hover:bg-muted rounded px-3 py-2 text-left text-sm"
                      >
                        {t.has?.('profile') ? t('profile' as any) : 'Profile'}
                      </button>

                      {user?.role === 'ADMIN' && (
                        <button
                          onClick={() => {
                            const current =
                              localStorage.getItem('assignedReceptionist') ||
                              '';
                            const val = prompt(
                              'Assign receptionist id/email',
                              current || '',
                            );
                            if (val !== null) {
                              localStorage.setItem('assignedReceptionist', val);
                              alert('Assigned receptionist updated');
                            }
                          }}
                          className="hover:bg-muted rounded px-3 py-2 text-left text-sm"
                        >
                          {t.has?.('assign_receptionist')
                            ? t('assign_receptionist' as any)
                            : 'Assign receptionist'}
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          try {
                            signOut();
                          } catch (e) {
                            console.error(e);
                          }
                        }}
                        className="text-destructive hover:bg-muted rounded px-3 py-2 text-left text-sm"
                      >
                        {t.has?.('logout') ? t('logout' as any) : 'Sign out'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <AuthBtns />
            )}
          </div>

          {/* Mobile Navigation Trigger */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
