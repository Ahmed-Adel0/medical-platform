'use client';

import { Bell, Search } from 'lucide-react';
import { LanguageSwitcher } from '@/components/layout/navbar/_components/language-switcher';
import { ModeToggle } from '@/components/shared/mode-toggle';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import type { Review } from '@/types/dashboard';
import { Button } from '@/components/ui/button';
import React, { useEffect, useRef, useState } from 'react';
import { mockReviews } from '@/lib/mock/dashboard.mock';
import useUser from '@/app/[locale]/hooks/useGetUser';
import useLogin from '@/app/[locale]/(auth)/login/hooks/useLogin';

const pageTitleKeys: Record<string, string> = {
  '/dashboard/r/bookings': 'bookings',
  '/dashboard/r/departments': 'departments',
  '/dashboard/r/doctors': 'doctors',
  '/dashboard/r/services': 'services',
  '/dashboard/r/reviews': 'reviews',
  '/dashboard/r/patients': 'patients',
  '/dashboard/r/analytics': 'analytics',
};

function DashboardHeader({
  onToggleSidebar,
}: {
  onToggleSidebar?: () => void;
}) {
  const pathname = usePathname();
  const t = useTranslations('dashboard.header');
  const tAuth = useTranslations('auth');

  const titleKey = pageTitleKeys[pathname] ?? 'overview';
  const title = t(titleKey);
  const [open, setOpen] = useState(false);
  type Notification = Review & { read?: boolean; route?: string };
  const [notifications, setNotifications] = useState<Notification[]>(
    mockReviews
      .slice(0, 6)
      .map((n) => ({ ...n, read: false })) as Notification[],
  );
  const tNames = useTranslations('dashboard.data.names');
  const tClinics = useTranslations('dashboard.data.clinics');
  const ref = useRef<HTMLDivElement | null>(null);
  const { user } = useUser();
  const { signOut } = useLogin();
  const accountRef = useRef<HTMLDivElement | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target as Node)
      ) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  function markAsRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }

  function showBrowserNotifications() {
    if (!('Notification' in window)) return;
    notifications.forEach((n) => {
      if (!n.read) {
        try {
          // eslint-disable-next-line no-new
          new Notification(n.patientName || 'Notification', {
            body: n.comment || 'New notification',
            tag: n.id,
          });
        } catch (e) {
          console.error(e)
        }
      }
    });
  }

  function requestAndNotify() {
    if (!('Notification' in window)) return setOpen((s) => !s);
    if (Notification.permission === 'granted') {
      showBrowserNotifications();
      setOpen((s) => !s);
    } else if (Notification.permission === 'denied') {
      // just open dropdown
      setOpen((s) => !s);
    } else {
      Notification.requestPermission().then((p) => {
        if (p === 'granted') showBrowserNotifications();
        setOpen((s) => !s);
      });
    }
  }

  function goToNotification(n: Notification) {
    setOpen(false);
    // If notification includes a route, use it. Otherwise infer by id prefix.
    // e.g. bookings ids start with 'b', reviews with 'r'.
    const { route } = n;
    if (route) {
      router.push(route);
      return;
    }

    if (n.id?.startsWith?.('b')) {
      router.push(`/dashboard/bookings?id=${n.id}`);
      return;
    }

    if (n.id?.startsWith?.('r')) {
      router.push(`/dashboard/reviews?id=${n.id}`);
      return;
    }

    // fallback to dashboard
    router.push('/dashboard');
  }

  return (
    <header className="bg-card border-border flex h-16 shrink-0 items-center justify-between border-b px-6">
      <div className="flex items-center gap-4">
        {/* Sidebar toggle (mobile/tablet) */}
        <button
          onClick={onToggleSidebar}
          className="bg-muted hover:bg-accent flex h-9 w-9 items-center justify-center rounded-lg transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          <svg
            className="text-muted-foreground h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        {/* Page title */}
        <h1 className="text-foreground text-lg font-semibold">{title}</h1>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Language switch & theme toggle */}
        <div className="hidden items-center gap-2 sm:flex">
          <LanguageSwitcher />
          <ModeToggle />
        </div>
        {/* Search */}
        <div className="bg-muted hidden w-56 items-center gap-2 rounded-lg px-3 py-2 md:flex">
          <Search className="text-muted-foreground h-4 w-4 shrink-0" />
          <input
            type="text"
            placeholder={t('search')}
            className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* Notifications */}
        <div className="relative" ref={ref}>
          <button
            onClick={requestAndNotify}
            className="bg-muted hover:bg-accent relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
            aria-label="Notifications"
          >
            <Bell className="text-muted-foreground h-4 w-4" />
            <span className="bg-destructive absolute top-1.5 right-1.5 h-2 w-2 rounded-full" />
          </button>

          {open && (
            <div className="border-border bg-card absolute right-0 z-50 mt-2 w-80 max-w-xs rounded-lg border shadow-lg">
              <div className="border-border border-b px-3 py-2 text-sm font-medium">
                {t('notifications')}
              </div>
              <ul className="max-h-60 overflow-y-auto">
                {notifications.map((n) => {
                  const patientName = tNames.has(n.patientName)
                    ? tNames(n.patientName)
                    : n.patientName;
                  const clinicName =
                    n.clinicId && tClinics.has(`${n.clinicId}.name`)
                      ? tClinics(`${n.clinicId}.name`)
                      : n.clinicName;
                  return (
                    <li
                      key={n.id}
                      className={`hover:bg-muted/50 cursor-pointer px-3 py-2 text-sm ${n.read ? 'opacity-60' : ''}`}
                      onClick={() => {
                        markAsRead(n.id);
                        goToNotification(n);
                      }}
                    >
                      <div className="font-medium">
                        {t('notification_from', { patient: patientName })}
                      </div>
                      <div className="text-muted-foreground truncate text-xs">
                        {n.comment}
                      </div>
                      <div className="text-muted-foreground text-xxs mt-1">
                        {clinicName} · {n.createdAt}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="border-border text-muted-foreground border-t px-3 py-2 text-xs">
                {t('notifications_help')}
              </div>
            </div>
          )}
        </div>

        {/* Avatar / Account dropdown */}
        <div className="relative" ref={accountRef}>
          <button
            onClick={() => setAccountOpen((s) => !s)}
            className="bg-primary flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg"
            aria-label="Account"
          >
            <span className="text-primary-foreground text-xs font-bold">
              {user?.username?.slice(0, 2).toUpperCase() || 'AD'}
            </span>
          </button>

          {accountOpen && (
            <div className="bg-card absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-lg border shadow-lg">
              <div className="px-4 py-3 text-sm">
                <div className="font-medium">{user?.username}</div>
                <div className="text-muted-foreground text-xs">
                  {user?.role}
                </div>
              </div>
              <div className="border-t" />
              <div className="flex flex-col p-2">
                <Button
                  variant="ghost"
                  size="default"
                  onClick={() => {
                    setAccountOpen(false);
                    router.push('/profile');
                  }}
                  className="w-full text-left"
                >
                  {t.has?.('profile')
                    ? t('profile')
                    : tAuth.has?.('profile')
                      ? tAuth('profile' as any)
                      : 'Profile'}
                </Button>

                {user?.role === 'ADMIN' && (
                  <button
                    onClick={() => {
                      const current =
                        localStorage.getItem('assignedReceptionist') || '';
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
                      ? t('assign_receptionist')
                      : 'Assign receptionist'}
                  </button>
                )}

                <Button
                  variant="destructive"
                  size="default"
                  onClick={() => {
                    setAccountOpen(false);
                    signOut();
                  }}
                  className="w-full text-left"
                >
                  {t.has?.('logout')
                    ? t('logout')
                    : tAuth.has?.('logout')
                      ? tAuth('logout' as any)
                      : 'Sign out'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default React.memo(DashboardHeader)