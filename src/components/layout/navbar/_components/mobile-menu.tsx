'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { NAVIGATION_LINKS } from '@/lib/constants/navigation.constant';
import { mobileMenuVariants } from '@/lib/animations/navbar-animation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function MobileMenu() {
  // Translations
  const t = useTranslations('nav');
  
  // Hooks
  const pathname = usePathname();
  
  // State
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Trigger Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="p-2 text-foreground"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex flex-col bg-background p-6"
          >
            {/* Close Button */}
            <div className="flex justify-end">
              <Button
                onClick={() => setIsOpen(false)}
                className="p-2 text-foreground"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            
            {/* Links List */}
            <ul className="mt-8 flex flex-col gap-6">
              {NAVIGATION_LINKS.map((link) => {
                const isActive = pathname === link.pathname;
                
                return (
                  <li key={link.pathname}>
                    <Link
                      href={link.pathname}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'text-2xl font-semibold transition-colors hover:text-primary',
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
