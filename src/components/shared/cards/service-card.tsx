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

export function ServiceCard({ title, description, icon, index, features, onClick, href }: ServiceCardProps) {
  const Icon = (LucideIcons[icon as keyof typeof LucideIcons] || LucideIcons.Stethoscope) as React.ComponentType<any>;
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
      className="group relative rounded-3xl p-8 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full bg-card hover:bg-secondary/40 border border-border/50 hover:border-primary/20 dark:bg-card/40 dark:hover:bg-secondary/10 hover:-translate-y-1.5 shadow-xs hover:shadow-md backdrop-blur-md"
    >
      {/* Spotlight */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top primary line that expands on hover */}
      <div className="absolute top-0 start-0 end-0 h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      {/* Numbering (Optional) */}
      {index !== undefined && (
        <span className="absolute top-8 end-8 text-5xl font-black text-border/40 transition-colors duration-300 pointer-events-none select-none z-0">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      {/* Icon Area */}
      <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-secondary text-primary dark:bg-secondary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-105 group-hover:shadow-md">
        <Icon size={26} className="transition-colors duration-300" />
      </div>

      {/* Content */}
      <h3 className="relative z-10 text-[20px] font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
        {title}
      </h3>
      
      <p className="relative z-10 text-[15px] leading-relaxed text-muted-foreground mb-4 flex-grow">
        {description}
      </p>

      {/* Optional Features List */}
      {features && features.length > 0 && (
        <ul className="relative z-10 space-y-2.5 pt-4 mt-auto border-t border-border/40">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center text-[13px] text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full me-2 flex-shrink-0 bg-primary/80" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Bottom action indicator */}
      <div className="relative z-10 mt-5 flex items-center text-[14px] font-bold text-primary opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300">
        <span className="me-1.5">المزيد من التفاصيل</span>
        <svg className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}

export function ServiceCardSkeleton() {
  return (
    <div className="relative rounded-3xl p-8 border border-border/60 flex flex-col h-full overflow-hidden bg-card/60">
      {/* Icon Skeleton */}
      <Skeleton className="w-14 h-14 rounded-2xl mb-6 bg-muted/60" />
      
      {/* Title Skeleton */}
      <Skeleton className="h-6 w-3/4 mb-3 bg-muted/60" />
      
      {/* Description Skeletons */}
      <Skeleton className="h-4 w-full mb-2 bg-muted/60" />
      <Skeleton className="h-4 w-5/6 mb-6 bg-muted/60" />
      
      <div className="mt-auto pt-4 border-t border-border/40 space-y-2">
        <Skeleton className="h-3.5 w-1/2 bg-muted/60" />
        <Skeleton className="h-3.5 w-2/3 bg-muted/60" />
      </div>
    </div>
  );
}