import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge?: string;
  title: string | React.ReactNode;
  subtitle?: string;
  description?: string;
  theme?: 'dark' | 'light';
  as?: 'h1' | 'h2';
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  description,
  theme = 'light',
  as: Tag = 'h2',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  const badgeText = isDark ? 'text-white' : 'text-slate-400';
  const badgeBg = isDark
    ? 'bg-white/10 border border-white/20'
    : 'bg-accent/10 border border-accent/20';
  const subtitleColor = isDark ? 'text-white/80' : 'text-muted-foreground';
  const descriptionColor = isDark ? 'text-white/60' : 'text-accent/80';


  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center space-y-3',
        className
      )}
    >
      {/* {badge && (
        <span
          className={cn(
            'inline-block text-xs font-bold uppercase tracking-widest rounded-full mb-5 px-4 py-1.5',
            badgeText,
            badgeBg
          )}
        >
          {badge}
        </span>
      )} */}

      <Tag
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary',
        )}
      >
        {title}
      </Tag>

      {subtitle && (
        <p className={cn('text-base sm:text-lg font-medium max-w-xl mt-2', subtitleColor)}>
          {subtitle}
        </p>
      )}

      {/* Description */}
      {description && (
        <p className={cn('text-sm font-medium text-center max-w-xl px-4', descriptionColor)}>
          {description}
        </p>
      )}
    </div>
  );
}
