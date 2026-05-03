import { HelpCircle } from "lucide-react";

export default function FAQHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-sidebar-primary via-background to-muted py-16 sm:py-24">
      {/* Decorative blobs */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-muted opacity-60 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-secondary opacity-60 blur-3xl" />

      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container relative mx-auto px-4 text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl  shadow-lg ring-4 ring-muted-foreground  transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20">
          <HelpCircle className="h-8 w-8 text-muted-foreground sm:h-10 sm:w-10" />
        </div>

        {/* Badge */}
        <span className="mb-4 inline-block rounded-full bg-secondary px-4 py-1 text-xs font-semibold uppercase tracking-widest text-secondary-foreground border border-border">
          Help Center
        </span>

        <h1 className="mb-4 text-3xl font-bold capitalize tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h1>

        <p className="mx-auto max-w-xl text-base  text-muted-foreground sm:text-lg">
          Everything you need to know about our service
        </p>

        {/* Divider accent */}
        <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-linear-to-r from-primary to-accent-foreground opacity-40 transition-all duration-300 ease-in-out hover:w-28" />
      </div>
    </section>
  );
}
