'use client';

import { Link, usePathname } from '@/i18n/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  Building2,
  Stethoscope,
  Sparkles,
  ImagePlus,
  Star,
  Users,
  BarChart3,
  ChevronLeft,
  UserPlus,
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';

const navItems = [
  {
    href: '/dashboard/r',
    labelKey: 'overview',
    icon: LayoutDashboard,
    exact: true,
  },
  { href: '/dashboard/r/bookings', labelKey: 'bookings', icon: CalendarDays },
  {
    href: '/dashboard/r/departments',
    labelKey: 'departments',
    icon: Building2,
  },
  { href: '/dashboard/r/doctors', labelKey: 'doctors', icon: Stethoscope },
  { href: '/dashboard/r/schedules', labelKey: 'schedules', icon: CalendarDays },
  { href: '/dashboard/r/services', labelKey: 'services', icon: Sparkles },
  { href: '/dashboard/r/works', labelKey: 'works', icon: ImagePlus },
  { href: '/dashboard/r/reviews', labelKey: 'reviews', icon: Star },
  { href: '/dashboard/r/patients', labelKey: 'patients', icon: Users },
  { href: '/dashboard/r/users/add', labelKey: 'addUser', icon: UserPlus },
  { href: '/dashboard/r/analytics', labelKey: 'analytics', icon: BarChart3 },
];

interface DashboardSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function DashboardSidebar({
  mobileOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const [collapsed, setCollapsed] = useState(false);
  const [isRtl, setIsRtl] = useState(locale === 'ar');
  const t = useTranslations('dashboard.sidebar');

  useEffect(() => {
    // Only update RTL state after hydration to avoid mismatch
    if (typeof window !== 'undefined' && window.document?.documentElement) {
      setIsRtl(window.document.documentElement.dir === 'rtl');
    }
  }, []);

  const isActive = (item: (typeof navItems)[0]) => {
    if (item.exact) return pathname === item.href;
    return pathname.startsWith(item.href);
  };

  return (
    <>
      {/* Desktop / large: static sidebar */}
      <aside
        className={cn(
          'bg-card border-border relative hidden h-full flex-col border-r transition-all duration-300 ease-in-out lg:flex',
          collapsed ? 'w-16' : 'w-64',
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            'border-border flex items-center gap-3 border-b px-4 py-5',
            collapsed && 'justify-center px-0',
          )}
        >
          <div className="flex h-8 w-32 items-center">
            <Link href="/">
              <Image
                src="/assets/images/logo.png"
                alt="Logo"
                width={120}
                height={32}
                className="object-contain"
              />
            </Link>
          </div>
          {/* show logo only */}
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            const localizedLabel = t(item.labelKey);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  collapsed && 'justify-center px-0',
                )}
                title={collapsed ? localizedLabel : undefined}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    active
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground group-hover:text-accent-foreground',
                  )}
                />
                {!collapsed && <span>{localizedLabel}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'bg-card border-border hover:bg-accent absolute top-20 z-10 flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition-colors',
            isRtl ? '-left-3' : '-right-3',
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft
            className={cn(
              'text-muted-foreground h-3.5 w-3.5 transition-transform',
              collapsed && 'rotate-180',
            )}
          />
        </button>

        {/* Footer */}
        {!collapsed && (
          <div className="border-border border-t px-4 py-4">
            <p className="text-muted-foreground text-xs">{t('version')}</p>
          </div>
        )}
      </aside>

      {/* Mobile / tablet: overlay sidebar when open */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <aside
            className={cn(
              'bg-card border-border relative flex h-full w-64 flex-col border-r p-0 transition-transform',
            )}
          >
            <div className="border-border flex items-center justify-between border-b px-4 py-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-32 items-center">
                    <Link href="/">
                      <Image
                        src="/assets/images/logo.png"
                        alt="Logo"
                        width={120}
                        height={32}
                        className="object-contain"
                      />
                    </Link>
                  </div>
                  {/* show logo only */}
                </div>
              </div>
              <button
                onClick={onClose}
                className="bg-muted hover:bg-accent flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
                aria-label="Close sidebar"
              >
                <ChevronLeft className="text-muted-foreground h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item);
                const localizedLabel = t(item.labelKey);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                    )}
                    onClick={onClose}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        active
                          ? 'text-primary-foreground'
                          : 'text-muted-foreground group-hover:text-accent-foreground',
                      )}
                    />
                    <span>{localizedLabel}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="border-border border-t px-4 py-4">
              <p className="text-muted-foreground text-xs">{t('version')}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
