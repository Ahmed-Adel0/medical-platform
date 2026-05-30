'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { WORKS_CASE_IMAGES } from '@/lib/works-images';
import { BeforeAfterSlider } from '@/components/shared/before-after-slider';
import { cn } from '@/lib/utils';
import { Sparkles, LayoutGrid, Rows3 } from 'lucide-react';
import {
  WORK_CATEGORY_KEYS,
  WorkCategoryKey,
} from '@/lib/schema/works/works.types';

type ViewMode = 'grid' | 'list';

const BEFORE_FILTERS = [
  'grayscale(100%) contrast(125%)',
  'grayscale(100%) blur(1.5px)',
  'sepia(0.8) contrast(1.1) brightness(0.9)',
  'grayscale(100%) contrast(110%) brightness(0.85)',
] as const;

function buildStaticCases(t: ReturnType<typeof useTranslations>) {
  return WORKS_CASE_IMAGES.map((imageSrc, index) => {
    const id = String(index + 1);
    return {
      id,
      beforeSrc: imageSrc,
      afterSrc: imageSrc,
      beforeFilter: BEFORE_FILTERS[index % BEFORE_FILTERS.length] as string,
      afterFilter: 'none' as const,
      title: t(`cases.${id}.title`),
      description: t(`cases.${id}.description`),
      categoryKey: WORK_CATEGORY_KEYS[index % WORK_CATEGORY_KEYS.length],
    };
  });
}

export default function WorksClient() {
  const t = useTranslations('worksPage');
  const [activeCategory, setActiveCategory] = useState<WorkCategoryKey | 'all'>(
    'all',
  );
  const [view, setView] = useState<ViewMode>('grid');

  const cases = useMemo(() => buildStaticCases(t), [t]);

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? cases
        : cases.filter((c) => c.categoryKey === activeCategory),
    [cases, activeCategory],
  );

  return (
    <div className="space-y-8">
      {/* ── Controls bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category chips */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveCategory('all')}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150',
              activeCategory === 'all'
                ? 'bg-primary text-primary-foreground shadow-primary/20 shadow-sm'
                : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground border',
            )}
          >
            {t('categories.all')}
          </button>
          {WORK_CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150',
                activeCategory === key
                  ? 'bg-primary text-primary-foreground shadow-primary/20 shadow-sm'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground border',
              )}
            >
              {t(`categories.${key}`)}
            </button>
          ))}
        </div>

        {/* Count + view toggle */}
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground hidden text-xs sm:block">
            {filtered.length} {t('casesCount')}
          </span>
          <div className="border-border bg-card flex items-center gap-0.5 rounded-xl border p-1">
            <button
              onClick={() => setView('grid')}
              className={cn(
                'rounded-lg p-1.5 transition-colors',
                view === 'grid'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
              aria-label="عرض شبكي"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                'rounded-lg p-1.5 transition-colors',
                view === 'list'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
              aria-label="عرض قائمة"
            >
              <Rows3 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Empty state ── */}
      {filtered.length === 0 && (
        <div className="border-border flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed py-20 text-center">
          <Sparkles className="text-muted-foreground/30 h-8 w-8" />
          <p className="text-muted-foreground text-sm">{t('empty')}</p>
        </div>
      )}

      {/* ── Grid view ── */}
      {view === 'grid' && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((c, i) => (
            <AnimatedCard key={c.id} index={i}>
              <CaseCard c={c} t={t} />
            </AnimatedCard>
          ))}
        </div>
      )}

      {/* ── List view ── */}
      {view === 'list' && filtered.length > 0 && (
        <div className="space-y-4">
          {filtered.map((c, i) => (
            <AnimatedCard key={c.id} index={i}>
              <CaseListRow c={c} t={t} />
            </AnimatedCard>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── AnimatedCard ── */
function AnimatedCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      className={cn(
        'transition-all duration-500',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
      )}
    >
      {children}
    </div>
  );
}

/* ── CaseCard ── */
function CaseCard({
  c,
  t,
}: {
  c: ReturnType<typeof buildStaticCases>[number];
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="group border-border/60 bg-card/70 hover:border-primary/25 hover:shadow-primary/8 flex flex-col overflow-hidden rounded-3xl border shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <BeforeAfterSlider
        beforeSrc={c.beforeSrc}
        afterSrc={c.afterSrc}
        beforeFilter={c.beforeFilter}
        afterFilter={c.afterFilter}
        beforeLabel={t('viewBefore')}
        className="aspect-square min-h-[220px]"
      />
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-foreground line-clamp-2 flex-1 text-sm leading-snug font-bold">
            {c.title}
          </h3>
          <span className="border-primary/20 bg-primary/10 text-primary shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold">
            {t(`categories.${c.categoryKey}`)}
          </span>
        </div>
        <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
          {c.description}
        </p>
      </div>
    </div>
  );
}

/* ── CaseListRow ── */
function CaseListRow({
  c,
  t,
}: {
  c: ReturnType<typeof buildStaticCases>[number];
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="border-border/60 bg-card/70 hover:border-primary/25 hover:shadow-primary/6 flex gap-4 rounded-2xl border p-3 backdrop-blur-sm transition-all duration-200 hover:shadow-md">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
        <BeforeAfterSlider
          beforeSrc={c.beforeSrc}
          afterSrc={c.afterSrc}
          beforeFilter={c.beforeFilter}
          afterFilter={c.afterFilter}
          beforeLabel={t('viewBefore')}
          className="h-full w-full"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-foreground text-sm leading-snug font-bold">
            {c.title}
          </h3>
          <span className="border-primary/20 bg-primary/10 text-primary rounded-full border px-2 py-0.5 text-[10px] font-semibold">
            {t(`categories.${c.categoryKey}`)}
          </span>
        </div>
        <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
          {c.description}
        </p>
      </div>
    </div>
  );
}
