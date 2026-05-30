'use client';

import Image from 'next/image';
import { useState } from 'react';
import { BadgeCheck, X } from 'lucide-react';

interface DoctorCertificationsProps {
  certifications: string[];
  title: string;
}

export default function DoctorCertifications({
  certifications,
  title,
}: DoctorCertificationsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
        <BadgeCheck className="h-4 w-4" />
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {certifications.map((src, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            className="relative h-20 w-20 overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/20 sm:h-24 sm:w-24"
            aria-label={`Certification ${index + 1}`}
          >
            <Image
              src={src}
              alt={`Certification ${index + 1}`}
              fill
              sizes="(max-width: 640px) 80px, 96px"
              className="object-contain p-2"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={certifications[activeIndex]}
              alt={`Certification ${activeIndex + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-contain p-4"
            />
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 end-3 rounded-full bg-foreground/70 p-1.5 text-background transition-colors hover:bg-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
