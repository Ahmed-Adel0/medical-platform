'use client';

import Image from 'next/image';
import { BadgeCheck } from 'lucide-react';

interface DoctorAvatarProps {
  image: string;
  name: string;
}

export default function DoctorAvatar({ image, name }: DoctorAvatarProps) {
  return (
    <div className="flex w-full justify-center lg:justify-start">
      <div className="group relative mx-auto aspect-square w-full max-w-sm lg:mx-0 lg:max-w-md">
        <div className="pointer-events-none absolute -inset-1.5 rounded-3xl border border-primary/30 opacity-0 shadow-lg shadow-primary/10 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative h-full w-full overflow-hidden rounded-3xl border-[3px] border-primary/15 bg-card shadow-xl shadow-primary/10 ring-1 ring-border/50">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 1024px) 384px, 448px"
            className="object-cover object-top"
            priority
          />
        </div>

        <div
          className="absolute -end-3 -bottom-3 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-card bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/30 ring-2 ring-primary/15 transition-transform duration-300 group-hover:scale-105"
          aria-hidden
        >
          <BadgeCheck className="h-7 w-7" strokeWidth={2.25} />
        </div>
      </div>
    </div>
  );
}
