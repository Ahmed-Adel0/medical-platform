import React from 'react';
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
  return (
    <div className="group relative bg-card/50 backdrop-blur-sm border border-white/10 hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/10 rounded-3xl p-6 lg:p-8 flex flex-col items-center text-center transition-all duration-400 overflow-hidden cursor-pointer">
      {/* Top gradient line on hover to match ServiceCard */}
      <div className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-6 border-4 border-primary/20 group-hover:border-primary/50 group-hover:scale-105 group-hover:shadow-md transition-all duration-400">
        <Image src={doctor.image} alt={doctor.name} fill sizes="(max-width: 768px) 128px, 160px" className="object-cover" />
      </div>
      
      <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-blue-100 transition-colors relative z-10">{doctor.name}</h3>
      <p className="text-secondary text-sm lg:text-base font-medium mb-8 relative z-10">{doctor.specialty}</p>
      
      <Button 
        asChild 
        variant="outline" 
        className="mt-auto w-full rounded-xl border-primary/30 bg-transparent hover:bg-primary/20 text-white hover:text-white transition-all h-12 relative z-10"
      >
        <Link href={`/doctors/${doctor.id}`}>{readMoreLabel}</Link>
      </Button>
    </div>
  );
}

export function DoctorCardSkeleton() {
  return (
    <div className="relative bg-card/30 backdrop-blur-sm border border-white/5 rounded-3xl p-6 lg:p-8 flex flex-col items-center text-center overflow-hidden">
      <Skeleton className="w-32 h-32 lg:w-40 lg:h-40 rounded-full mb-6 bg-white/10" />
      <Skeleton className="h-6 lg:h-8 w-3/4 mb-2 bg-white/10" />
      <Skeleton className="h-4 lg:h-5 w-1/2 mb-8 bg-white/10" />
      <Skeleton className="h-12 w-full rounded-xl bg-white/10" />
    </div>
  );
}
