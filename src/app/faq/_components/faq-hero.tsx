import { HelpCircle } from 'lucide-react';

export default function FAQHero() {
  return (
    <section className="from-sidebar-primary via-background to-muted relative overflow-hidden bg-linear-to-br py-16 sm:py-24">
      {/* Decorative blobs */}
      <div className="bg-muted absolute -top-20 -left-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />
      <div className="bg-secondary absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-60 blur-3xl" />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
      />

      <div className="relative container mx-auto px-4 text-center">
        {/* Icon */}
        <div className="ring-muted-foreground mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg ring-4 transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20">
          <HelpCircle className="text-muted-foreground h-8 w-8 sm:h-10 sm:w-10" />
        </div>

        {/* Badge */}
        <span className="bg-secondary text-secondary-foreground border-border mb-4 inline-block rounded-full border px-4 py-1 text-xs font-semibold tracking-widest uppercase">
          Help Center
        </span>

        <h1 className="text-foreground mb-4 text-2xl font-bold tracking-tight capitalize text- sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h1>

        <p className="text-muted-foreground mx-auto max-w-xl text-base sm:text-lg">
          Everything you need to know about our service
        </p>

        {/* Divider accent */}
        <div className="from-primary to-accent-foreground mx-auto mt-8 h-1 w-16 rounded-full bg-linear-to-r opacity-40 transition-all duration-300 ease-in-out hover:w-28" />
      </div>
    </section>
  );
}
