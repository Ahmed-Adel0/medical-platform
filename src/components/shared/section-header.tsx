import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  /** Optional badge pill — shown above the title */
  badge?: string;
  /** Main heading text */
  title: string;
  /** Subtitle rendered beneath the title */
  subtitle?: string;
  /** Longer description paragraph beneath the subtitle */
  description?: string;
  /**
   * Controls text colors only — layout, sizes, and spacing are always identical.
   * 'dark'  → white/cyan palette  (for dark-background sections)
   * 'light' → dark/blue palette   (for light-background sections)
   */
  theme?: 'dark' | 'light';
  /** HTML element for the title — defaults to 'h2' */
  as?: 'h1' | 'h2';
  /** Extra classes on the wrapper */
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

  const accent = isDark ? '#71eaff' : '#2980CE';
  const accentClass = isDark ? 'text-[#71eaff]' : 'text-[#2980CE]';
  const badgeBg = isDark
    ? 'bg-[#71eaff]/10 border border-[#71eaff]/20'
    : 'bg-[#2980CE]/10 border border-[#2980CE]/20';
  const titleColor = isDark ? 'text-white' : 'text-foreground';
  const subtitleColor = isDark ? 'text-white/70' : 'text-foreground/80';
  const descriptionColor = isDark ? 'text-white/50' : 'text-muted-foreground';

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center space-y-3',
        className
      )}
    >
      {/* Badge pill */}
      {badge && (
        <span
          className={cn(
            'inline-block text-xs font-semibold uppercase tracking-widest rounded-full px-4 py-1.5',
            accentClass,
            badgeBg
          )}
        >
          {badge}
        </span>
      )}

      {/* Main title — always same scale across all sections */}
      <Tag
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl font-extrabold',
          titleColor
        )}
      >
        {title}
      </Tag>

      {/* Subtitle — always same scale */}
      {subtitle && (
        <p className={cn('text-base sm:text-lg font-medium max-w-xl', subtitleColor)}>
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
