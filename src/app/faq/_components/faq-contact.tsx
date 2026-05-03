'use client';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
export default function FAQContact() {
  return (
    <section className="from-muted via-background to-sidebar-primary relative overflow-hidden bg-linear-to-br py-14 sm:py-20">
      {/* Decorative blobs — same pattern as hero */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      <div className="relative container mx-auto px-4 text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.5 }}
          className="bg-sidebar-primary ring-sidebar-primary mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ring-4"
        >
          <MessageCircle className="h-7 w-7 text-white" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-foreground mb-3 text-2xl font-bold sm:text-3xl"
        >
          Still have questions?
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mx-auto mb-8 max-w-md text-sm sm:text-base"
        >
          Can&apos;t find the answer you&apos;re looking for? Our support team
          is happy to help.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
        >
          <Button
            asChild
            className="bg-sidebar-primary h-12 rounded-full px-8 font-semibold text-white shadow-md"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
