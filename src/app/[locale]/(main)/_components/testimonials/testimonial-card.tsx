'use client';

import React, { useRef } from 'react';
import { StarRating } from '@/components/shared/star-rating';
import { Testimonial } from '@/lib/types/testimonials/testimonials';
import { useLocale } from 'next-intl';

export const TestimonialCard = ({
  testimonial,
  onMouseEnter,
  onMouseLeave,
}: {
  testimonial: Testimonial;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  const locale = useLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const formattedDate = new Date(testimonial.created_at).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rootRef.current || !spotRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotRef.current.style.background = `radial-gradient(
      circle at ${x}% ${y}%,
      color-mix(in srgb, var(--color-brand-action) 12%, transparent) 0%,
      transparent 65%
    )`;
  };

  return (
    <div className="relative flex h-full flex-col pt-10 min-[400px]:pt-12 sm:pt-14 md:pt-16">
      {/* Avatar */}
      <div
        className="absolute top-0 left-1/2 z-20 flex -translate-x-1/2 justify-center"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div 
          className="flex size-16 items-center justify-center rounded-full border-4 text-2xl font-bold shadow-lg min-[400px]:size-20 sm:size-28 md:size-24 transition-transform duration-300 hover:scale-105"
          style={{
            borderColor: 'var(--color-background)',
            background: 'linear-gradient(135deg, var(--color-brand-action), var(--color-interactive-primary))',
            color: 'var(--color-brand-action-text)',
            boxShadow: '0 4px 14px color-mix(in srgb, var(--color-brand-action) 30%, transparent)'
          }}
        >
          {testimonial.name?.charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Card */}
      <div
        ref={rootRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="group relative flex flex-1 flex-col rounded-xl px-4 pt-12 pb-6 min-[400px]:rounded-2xl sm:rounded-3xl sm:pt-16 md:pt-12 lg:rounded-[32px] transition-all duration-400 overflow-hidden shadow-sm hover:shadow-lg"
        style={{
          background: 'color-mix(in srgb, var(--color-surface-raised) 70%, transparent)',
          border: '1px solid var(--color-border)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      >
        {/* Spotlight */}
        <div
          ref={spotRef}
          className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top gradient line on hover to match ServiceCard */}
        <div
          className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-[--brand-action] to-[--interactive-primary] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Name */}
        <h3 className="mb-3 text-center text-base font-bold text-foreground min-[400px]:mb-4 sm:mb-6 sm:text-lg md:mb-4 relative z-10 group-hover:text-[--brand-action] transition-colors">
          {testimonial.name}
        </h3>

        {/* Rating */}
        <div className="mb-4 flex justify-center md:mb-5 relative z-10">
          <StarRating rating={testimonial.rating} />
        </div>

        {/* Message */}
        <p className="wrap-break-words mb-4 flex-1 text-center leading-relaxed font-medium whitespace-normal text-[--text-muted] min-[400px]:mb-5 sm:mb-6 lg:mb-8 relative z-10">
          {testimonial.message}
        </p>

        {/* Date */}
        <p className="text-center text-[10px] text-[--text-muted]/70 min-[400px]:text-xs sm:text-sm relative z-10">
          {formattedDate}
        </p>
      </div>
    </div>
  );
};
