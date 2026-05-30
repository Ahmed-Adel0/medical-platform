import React from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

export default function PageHeader({
  title,
  subtitle,
  badge,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border/40 bg-gradient-to-br from-primary/10 via-background to-background',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute start-0 top-0 h-[420px] w-[420px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute end-0 bottom-0 h-[320px] w-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-[0.035]" />

      <div className="relative z-10 container mx-auto px-4 xl:px-20 pt-28 pb-10 text-center sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14">
        {badge && (
          <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            {badge}
          </span>
        )}

        <h1 className="mx-auto mb-4 max-w-4xl text-3xl leading-tight font-extrabold text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mx-auto max-w-2xl text-base leading-relaxed font-medium text-muted-foreground sm:text-lg md:text-xl">
            {subtitle}
          </p>
        )}

        <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-primary/40 opacity-90" />
      </div>
    </section>
  );
}
