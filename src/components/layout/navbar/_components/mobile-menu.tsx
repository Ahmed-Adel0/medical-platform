'use client';

import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';
import { ModeToggle } from '@/components/shared/mode-toggle';
import { data } from '../../../../../public/data/data';

const dropdownVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -8,
    transition: {
      duration: 0.15,
      ease: 'easeIn',
    },
  },
} as const;

export function MobileMenu() {
  const t = useTranslations('nav');
  const authT = useTranslations('auth');
  const { navigation_links } = data;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="relative lg:hidden" ref={menuRef}>
      {/* Trigger Button */}
      <Button
        onClick={() => setIsOpen((prev) => !prev)}
        className="text-foreground p-2"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        variant="ghost"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Menu className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </Button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'absolute top-[calc(100%+12px)] z-50 w-72 overflow-hidden rounded-2xl',
              'border border-border bg-background/95 shadow-2xl backdrop-blur-xl',
              'rtl:left-0 ltr:right-0',
            )}
          >
            {/* Nav Links */}
            <nav className="px-3 pt-3 pb-2">
              {navigation_links.map((link, i) => {
                const isActive = pathname === link.pathname;
                return (
                  <motion.div
                    key={link.pathname}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={link.pathname}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150',
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground/70 hover:bg-muted hover:text-foreground',
                      )}
                    >
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      )}
                      {t(link.labelKey)}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Divider */}
            <div className="mx-4 my-1 h-px bg-border" />

            {/* Auth Buttons */}
            <div className="flex flex-col gap-2 p-3">
              <Button
                asChild
                variant="outline"
                className="h-10 w-full text-sm font-medium"
              >
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  {authT('login.title')}
                </Link>
              </Button>
              <Button
                asChild
                className="h-10 w-full text-sm font-semibold shadow-md"
              >
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  {authT('login.signup')}
                </Link>
              </Button>
            </div>

            {/* Tools Row */}
            <div className="border-t border-border flex items-center justify-between px-4 py-3 bg-muted/30">
              <span className="text-xs text-muted-foreground">الإعدادات</span>
              <div className="flex items-center gap-1">
                <LanguageSwitcher />
                <ModeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
