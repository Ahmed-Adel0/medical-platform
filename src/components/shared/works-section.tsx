'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WORKS_CASE_IMAGES } from '@/lib/works-images';
import { BeforeAfterSlider } from './before-after-slider';
import { Button } from '../ui/button';

const MAX_CARDS = 4;

const BEFORE_FILTERS = [
  'grayscale(100%) contrast(125%)',
  'grayscale(100%) blur(1.5px)',
  'sepia(0.8) contrast(1.1) brightness(0.9)',
  'grayscale(100%) contrast(110%) brightness(0.85)',
] as const;

type WorksSectionProps = {
  limit?: number;
  showDescription?: boolean;
};

export default function WorksSection({
  limit,
  showDescription = false,
}: WorksSectionProps) {
  const t = useTranslations('worksPage');

  const cases = WORKS_CASE_IMAGES.map((imageSrc, index) => {
    const id = String(index + 1);
    return {
      id,
      beforeSrc: imageSrc,
      afterSrc: imageSrc,
      beforeFilter: BEFORE_FILTERS[index],
      afterFilter: 'none' as const,
      title: t(`cases.${id}.title`),
      description: t(`cases.${id}.description`),
    };
  });

  const cardCount = limit ? Math.min(limit, MAX_CARDS) : MAX_CARDS;
  const displayedCases = cases.slice(0, cardCount);

  return (
    <section className="relative w-full overflow-hidden py-10">
      {/* ── Subtle background texture ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(8,145,178,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section header ── */}

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {displayedCases.map((c, i) => (
            <WorkCard
              key={c.id}
              c={c}
              index={i}
              showDescription={showDescription}
              t={t}
            />
          ))}
        </div>

        {/* ── CTA ── */}
        <div className="mt-6 flex justify-center">
          <Button
            asChild
            variant="default"
            size="lg"
            className="mt-12 rounded-full px-8"
          >
            <Link href="/works" className="group">
              {t('viewAll')}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── WorkCard ─────────────────────────────────────────────────────────────── */

function WorkCard({
  c,
  index,
  showDescription,
  t,
}: {
  c: ReturnType<typeof buildCase>;
  index: number;
  showDescription: boolean;
  t: ReturnType<typeof useTranslations>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`group border-border/60 bg-card/70 hover:border-primary/25 hover:shadow-primary/8 flex flex-col overflow-hidden rounded-3xl border shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${showDescription ? 'gap-3 p-3' : 'p-0'} ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} `}
    >
      {/* Slider */}
      <div className={showDescription ? 'overflow-hidden rounded-2xl' : ''}>
        <BeforeAfterSlider
          beforeSrc={c.beforeSrc}
          afterSrc={c.afterSrc}
          beforeFilter={c.beforeFilter}
          afterFilter={c.afterFilter}
          beforeLabel={t('viewBefore')}
          className={
            showDescription
              ? 'aspect-square min-h-[220px] sm:min-h-[260px] xl:min-h-[280px]'
              : 'aspect-square min-h-[220px] rounded-3xl sm:min-h-[260px] xl:min-h-[280px]'
          }
        />
      </div>

      {/* Text */}
      {showDescription && (
        <div className="flex flex-col gap-1 px-1 pb-1">
          <h3 className="text-foreground line-clamp-2 text-sm leading-snug font-bold">
            {c.title}
          </h3>
          <p className="text-muted-foreground line-clamp-3 text-xs leading-relaxed">
            {c.description}
          </p>
        </div>
      )}
    </div>
  );
}

/* helper type */
type BuildCaseReturn = {
  id: string;
  beforeSrc: string;
  afterSrc: string;
  beforeFilter: string;
  afterFilter: 'none';
  title: string;
  description: string;
};
declare function buildCase(...args: any[]): BuildCaseReturn;
