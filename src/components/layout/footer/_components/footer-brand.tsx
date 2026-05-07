'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export function FooterBrand() {
  const t = useTranslations('footer.brand');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-4"
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 w-fit group">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sidebar-primary shadow-md transition-transform group-hover:scale-110">
          <Heart className="h-5 w-5 text-white fill-white" />
        </span>
        <span className="text-xl font-bold text-foreground">
          {t('name')}
        </span>
      </Link>

      {/* Tagline */}
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        {t('tagline')}
      </p>
    </motion.div>
  );
}
