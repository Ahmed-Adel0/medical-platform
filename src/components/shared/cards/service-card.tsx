'use client';

import React, { useRef } from 'react';
import * as LucideIcons from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from '@/i18n/navigation';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  index?: number;
  features?: string[];
  onClick?: () => void;
  href?: string;
}

export function ServiceCard({
  title,
  description,
  icon,
  index,
  features,
  onClick,
  href,
}: ServiceCardProps) {
  const Icon = (LucideIcons[icon as keyof typeof LucideIcons] ||
    LucideIcons.Stethoscope) as React.ComponentType<any>;
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rootRef.current || !spotRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotRef.current.style.background = `radial-gradient(
      circle at ${x}% ${y}%,
      rgba(11, 99, 229, 0.08) 0%,
      transparent 65%
    )`;
  };

  const CardContent = (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className="group bg-card hover:bg-secondary/40 border-border/50 hover:border-primary/20 dark:bg-card/40 dark:hover:bg-secondary/10 relative flex h-full min-h-full flex-1 flex-col overflow-hidden rounded-3xl border p-8 shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md"
    >
      {/* Spotlight */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top primary line that expands on hover */}
      <div className="bg-primary absolute inset-s-0 inset-e-0 top-0 h-0.75 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />

      {/* Numbering (Optional) */}
      {index !== undefined && (
        <span className="text-border/40 pointer-events-none absolute inset-e-8 top-8 z-0 text-5xl font-black transition-colors duration-300 select-none">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      {/* Icon Area */}
      <div className="bg-secondary text-primary dark:bg-secondary/20 group-hover:bg-primary group-hover:text-primary-foreground relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
        <Icon size={26} className="transition-colors duration-300" />
      </div>

      {/* Content */}
      <h3 className="text-foreground group-hover:text-primary relative z-10 mb-3 text-[20px] font-bold transition-colors duration-300">
        {title}
      </h3>

      <p className="text-muted-foreground relative z-10 mb-4 grow text-[15px] leading-relaxed">
        {description}
      </p>

      {/* Optional Features List */}
      {features && features.length > 0 && (
        <ul className="border-border/40 relative z-10 mt-auto space-y-2.5 border-t pt-4">
          {features.map((feature, i) => (
            <li
              key={i}
              className="text-muted-foreground flex items-center text-[13px]"
            >
              <div className="bg-primary/80 me-2 h-1.5 w-1.5 shrink-0 rounded-full" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="flex h-full min-h-full flex-col">
        {CardContent}
      </Link>
    );
  }

  return <div className="flex h-full min-h-full flex-col">{CardContent}</div>;
}

export function ServiceCardSkeleton() {
  return (
    <div className="border-border/60 bg-card/60 relative flex h-full flex-col overflow-hidden rounded-3xl border p-8">
      {/* Icon Skeleton */}
      <Skeleton className="bg-muted/60 mb-6 h-14 w-14 rounded-2xl" />

      {/* Title Skeleton */}
      <Skeleton className="bg-muted/60 mb-3 h-6 w-3/4" />

      {/* Description Skeletons */}
      <Skeleton className="bg-muted/60 mb-2 h-4 w-full" />
      <Skeleton className="bg-muted/60 mb-6 h-4 w-5/6" />

      <div className="border-border/40 mt-auto space-y-2 border-t pt-4">
        <Skeleton className="bg-muted/60 h-3.5 w-1/2" />
        <Skeleton className="bg-muted/60 h-3.5 w-2/3" />
      </div>
    </div>
  );
}
