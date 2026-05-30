'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  Users,
  CalendarCheck,
  MapPin,
  Star,
  Stethoscope,
  Award,
} from 'lucide-react';
import { data } from '../../../../../public/data/data';

/* ── Icon map ──────────────────────────────────────────────────────────────── */
const ICONS = {
  patients: <Users className="h-7 w-7" />,
  experience: <CalendarCheck className="h-7 w-7" />,
  branches: <MapPin className="h-7 w-7" />,
  satisfaction: <Star className="h-7 w-7" />,
  specialists: <Stethoscope className="h-7 w-7" />,
  awards: <Award className="h-7 w-7" />,
} as const;

type StatKey = keyof typeof ICONS;

/* ── Animated number ────────────────────────────────────────────────────────── */
function AnimatedNumber({
  value,
  suffix = '',
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frameId = requestAnimationFrame(tick);
      else setCount(value);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  const formatted =
    count >= 1000 ? `${(count / 1000).toFixed(1)}K` : `${count}`;

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

/* ── Single stat card ───────────────────────────────────────────────────────── */
function StatCard({
  statKey,
  value,
  label,
  suffix,
  index,
}: {
  statKey: StatKey;
  value: number;
  label: string;
  suffix: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group bg-card border-border/60 hover:border-primary/40 hover:shadow-primary/10 relative flex flex-col items-center gap-3 rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Glow on hover */}
      <div className="from-primary/5 to-accent/5 pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br via-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Icon badge */}
      <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground relative hidden h-14 w-14 items-center justify-center rounded-xl transition-all duration-300 lg:flex">
        {ICONS[statKey]}
      </div>

      {/* Number */}
      <p className="from-primary to-primary/70 bg-gradient-to-br bg-clip-text text-3xl leading-none font-black text-transparent sm:text-4xl">
        <AnimatedNumber value={value} suffix={suffix} />
      </p>

      {/* Label */}
      <p className="text-muted-foreground max-w-[120px] text-sm leading-snug font-medium">
        {label}
      </p>
    </motion.div>
  );
}

/* ── Main export ────────────────────────────────────────────────────────────── */
export default function ClinicStatsSection() {
  const t = useTranslations('clinic_stats');
  const stats = data.clinic_stats;

  const items: { key: StatKey; value: number }[] = [
    { key: 'patients', value: stats.patients },
    { key: 'experience', value: stats.experience },
    { key: 'branches', value: stats.branches },
    { key: 'satisfaction', value: stats.satisfaction },
    { key: 'specialists', value: stats.specialists },
    { key: 'awards', value: stats.awards },
  ];

  return (
    <section className="relative z-30 -mt-10 mb-4 w-full px-4 sm:-mt-16 xl:px-20">
      <div className="container mx-auto max-w-6xl">
        {/* Card wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-background/90 border-border/50 relative overflow-hidden rounded-3xl border p-8 shadow-2xl shadow-black/10 backdrop-blur-xl md:p-12 dark:shadow-black/40"
        >
          {/* Subtle background blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="bg-primary/5 absolute -start-20 -top-20 h-64 w-64 rounded-full blur-3xl" />
            <div className="bg-accent/5 absolute -end-20 -bottom-20 h-64 w-64 rounded-full blur-3xl" />
          </div>

          {/* Header */}
          <div className="relative mb-10 text-center">
            <span className="text-primary bg-primary/10 mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
              {t('badge')}
            </span>
            <h2 className="text-foreground mb-2 text-2xl font-black sm:text-3xl">
              {t('title')}
            </h2>
            <p className="text-muted-foreground mx-auto max-w-xl text-sm sm:text-base">
              {t('subtitle')}
            </p>
          </div>

          {/* Stats grid */}
          <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {items.map(({ key, value }, i) => (
              <StatCard
                key={key}
                statKey={key}
                value={value}
                label={t(`${key}.label`)}
                suffix={t(`${key}.suffix`)}
                index={i}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
