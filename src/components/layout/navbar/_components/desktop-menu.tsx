'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { data } from '../../../../../public/data/data';

export function DesktopMenu() {
  // Translations
  const t = useTranslations('nav');
  const { navigation_links } = data
  // Hooks
  const pathname = usePathname();

  return (
    <ul className="hidden md:flex items-center gap-6">
      {navigation_links.map((link) => {
        const isActive = pathname === link.pathname;

        return (
          <li key={link.pathname}>
            <Link
              href={link.pathname}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {t(link.labelKey)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
