import React from 'react';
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
  title,
  subtitle,
  description,
  theme = 'light',
  as: Tag = 'h2',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  const subtitleColor = isDark ? 'text-foreground/90' : 'text-foreground/80';
  const descriptionColor = isDark ? 'text-foreground/70' : 'text-foreground/70';

  const renderTitle = () => {
    // If caller already provided JSX (e.g. highlighted <span>), keep it as-is.
    if (typeof title !== 'string') return title;

    const raw = title.trim();
    if (!raw) return title;

    const words = raw.split(/\s+/);
    if (words.length < 2) return title;

    // Highlight the middle word by default (mimics the "Top services we offer" style idea).
    const highlightIndex = Math.floor(words.length / 2);

    return (
      <>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            {idx === highlightIndex ? (
              <span className="text-primary">{word}</span>
            ) : (
              word
            )}
            {idx !== words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </>
    );
  };

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center space-y-3 text-center',
        className,
      )}
    >
      <Tag
        className={cn(
          'text-foreground text-3xl font-extrabold sm:text-4xl md:text-5xl',
        )}
      >
        {renderTitle()}
      </Tag>

      {subtitle && (
        <p
          className={cn(
            'mt-2 max-w-xl text-base font-medium sm:text-lg',
            subtitleColor,
          )}
        >
          {subtitle}
        </p>
      )}

      {/* Description */}
      {description && (
        <p
          className={cn(
            'max-w-xl px-4 text-center text-sm font-medium',
            descriptionColor,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
