'use client';
import { HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FAQHero() {
  return (
    <section className="from-sidebar-primary via-background to-muted relative overflow-hidden bg-linear-to-br py-16 sm:py-24">
      {/* Decorative blobs */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      <div className="relative container mx-auto px-4 text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg ring-4 ring-secondary bg-secondary sm:h-20 sm:w-20"
        >
          <HelpCircle className="text-sidebar-primary h-8 w-8 sm:h-10 sm:w-10" />
        </motion.div>

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-secondary text-secondary-foreground border-border mb-4 inline-block rounded-full border px-4 py-1 text-xs font-semibold tracking-widest uppercase"
        >
          Help Center
        </motion.span>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-foreground mb-4 text-2xl font-bold capitalize sm:text-4xl lg:text-5xl"
        >
          Frequently Asked Questions
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground mx-auto max-w-xl text-base sm:text-lg"
        >
          Everything you need to know about our service
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 64, opacity: 0.4 }}
          transition={{ delay: 0.4 }}
          className="from-primary to-accent-foreground mx-auto mt-8 h-1 rounded-full bg-linear-to-r"
        />
      </div>
    </section>
  );
}
