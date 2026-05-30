'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

interface DoctorCardComponentProps {
  doctor: DoctorCardProps;
  readMoreLabel: string;
}

export function DoctorCard({ doctor, readMoreLabel }: DoctorCardComponentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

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
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface-raised/70 text-center shadow-sm backdrop-blur-md transition-all duration-400 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Spotlight */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top gradient line on hover to match ServiceCard */}
      <div
        className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-brand-action to-interactive-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col items-center p-6 lg:p-8">
        <h3 className="relative z-10 mb-2 text-xl font-bold text-foreground transition-colors group-hover:text-brand-action lg:text-2xl">{doctor.name}</h3>
        <p className="text-text-muted relative z-10 mb-8 text-sm font-medium lg:text-base">{doctor.specialty}</p>
      
        <Button 
          asChild 
          variant="outline" 
          className="relative z-10 mt-auto h-12 w-full rounded-xl border-border bg-transparent text-foreground transition-all hover:bg-brand-action/10 hover:text-brand-action"
        >
          <Link href={`/doctors/${doctor.id}`}>{readMoreLabel}</Link>
        </Button>
      </div>
    </div>
  );
}

export function DoctorCardSkeleton() {
  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface-raised/50 text-center"
    >
      <Skeleton className="aspect-square w-full rounded-none bg-foreground/10" />
      <div className="flex flex-col items-center p-6 lg:p-8">
        <Skeleton className="mb-2 h-6 w-3/4 bg-foreground/10 lg:h-8" />
        <Skeleton className="mb-8 h-4 w-1/2 bg-foreground/10 lg:h-5" />
        <Skeleton className="h-12 w-full rounded-xl bg-foreground/10" />
      </div>
    </div>
  );
}
