'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

import { 
  FacebookIcon, 
  XIcon, 
  InstagramIcon, 
  YoutubeIcon, 
  LinkedinIcon 
} from '@/components/shared/social-icons';

const SOCIAL_LINKS = [
  { icon: FacebookIcon,  href: '#', label: 'Facebook'  },
  { icon: XIcon,         href: '#', label: 'X'         },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: YoutubeIcon,   href: '#', label: 'YouTube'   },
  { icon: LinkedinIcon,  href: '#', label: 'LinkedIn'  },
];

export function FooterSocial() {
  const t = useTranslations('footer.social');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="flex items-center gap-3"
    >
      <span className="sr-only">{t('followUs')}</span>
      {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
        <Link
          key={label}
          href={href as '#'}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground transition-all duration-200 hover:border-sidebar-primary hover:bg-sidebar-primary hover:text-white hover:scale-110"
        >
          <Icon />
        </Link>
      ))}
    </motion.div>
  );
}
