import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from '@/i18n/navigation';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  index?: number;
  features?: string[];
  onClick?: () => void;
  href?: string;
}

export function ServiceCard({ title, description, icon: Icon, index, features, onClick, href }: ServiceCardProps) {
  const CardContent = (
    <div
      onClick={onClick}
      className="group relative bg-card rounded-3xl p-8 border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/8 transition-all duration-400 cursor-pointer overflow-hidden flex flex-col h-full"
    >
      {/* Top gradient line that expands on hover */}
      <div className="absolute top-0 start-0 end-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Numbering (Optional) */}
      {index !== undefined && (
        <span className="absolute top-8 end-8 text-6xl font-black text-slate-50 group-hover:text-blue-50/50 transition-colors duration-400 pointer-events-none select-none z-0">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}

      {/* Icon Area */}
      <div className="relative z-10 w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary transition-all duration-400 group-hover:shadow-lg group-hover:shadow-blue-500/30">
        <Icon size={32} className="text-primary group-hover:text-white transition-colors duration-400" />
      </div>

      {/* Content */}
      <h3 className="relative z-10 text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="relative z-10 text-muted-foreground leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* Optional Features List */}
      {features && features.length > 0 && (
        <ul className="relative z-10 space-y-3 border-t border-border pt-6 mt-auto">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center text-sm text-muted-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-muted0 me-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Bottom action indicator */}
      <div className="relative z-10 mt-6 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-400">
        <span className="me-2">المزيد من التفاصيل</span>
        <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href} className="block h-full">{CardContent}</Link>;
  }

  return CardContent;
}

export function ServiceCardSkeleton() {
  return (
    <div className="relative bg-card rounded-3xl p-8 border border-border flex flex-col h-full overflow-hidden">
      {/* Icon Skeleton */}
      <Skeleton className="w-16 h-16 rounded-2xl mb-8" />
      
      {/* Title Skeleton */}
      <Skeleton className="h-6 w-3/4 mb-4" />
      
      {/* Description Skeletons */}
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-6" />
      
      <div className="mt-auto pt-6 border-t border-border space-y-3">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  );
}
