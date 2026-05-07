'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { NAVIGATION_LINKS } from '@/lib/constants/navigation.constant';

export function FooterLinks() {
  const t = useTranslations('footer.links');
  const tNav = useTranslations('nav');

  const legalLinks = [
    { href: '/privacy' as const, labelKey: 'privacy' as const },
    { href: '/terms' as const,   labelKey: 'terms'   as const },
    { href: '/cookies' as const, labelKey: 'cookies' as const },
  ];

  return (
    <div className="grid grid-cols-2 gap-8">
      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
          {t('quickLinksTitle')}
        </h3>
        <ul className="space-y-2.5">
          {NAVIGATION_LINKS.map((link) => (
            <li key={link.pathname}>
              <Link
                href={link.pathname as '/'}
                className="text-sm text-muted-foreground transition-colors hover:text-sidebar-primary"
              >
                {tNav(link.labelKey as 'home')}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Legal Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
          {t('legalTitle')}
        </h3>
        <ul className="space-y-2.5">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-sidebar-primary"
              >
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
