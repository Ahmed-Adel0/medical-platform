import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FAQContact() {
  return (
    <section className="from-sidebar-primary via-background to-muted relative overflow-hidden bg-linear-to-br py-14 sm:py-20">
      {/* Decorative blobs — same pattern as hero */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      <div aria-hidden="true" className="absolute inset-0 opacity-[0.04]" />

      <div className="relative container mx-auto px-4 text-center">
        {/* Icon — mirrors hero icon style */}
        <div className="bg-secondary ring-secondary mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ring-4 transition-transform duration-300 hover:scale-105">
          <MessageCircle className="text-sidebar-primary h-7 w-7" />
        </div>

        <h2 className="text-foreground mb-3 text-2xl font-bold sm:text-3xl">
          Still have questions?
        </h2>
        <p className="text-muted-foreground mx-auto mb-8 max-w-md text-sm sm:text-base">
          Can&apos;t find the answer you&apos;re looking for? Our support team
          is happy to help.
        </p>

        <Button
          asChild
          className="bg-sidebar-primary hover:bg-sidebar-primary/90! h-12 rounded-full px-8 font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          <Link href="/contact" className="text-white">
            Contact Us
          </Link>
        </Button>
      </div>
    </section>
  );
}
