import React from 'react';
import { cn } from '@/lib/utils';

interface PageContentProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContent({ children, className }: PageContentProps) {
  return (
    <div
      className={cn(
        'container mx-auto px-4 py-10 md:py-12 lg:py-14 xl:px-20',
        className,
      )}
    >
      {children}
    </div>
  );
}
