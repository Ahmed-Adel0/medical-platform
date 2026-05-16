import { StarRating } from '@/components/shared/star-rating';
import { Testimonial } from '@/lib/types/testimonials/testimonials';
import { useLocale } from 'next-intl';

export const TestimonialCard = ({
  testimonial,
  onMouseEnter,
  onMouseLeave,
}: {
  testimonial: Testimonial;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  // Translation
  const locale = useLocale();

  const formattedDate = new Date(testimonial.created_at).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
  );

  return (
    <div className="relative flex h-full flex-col pt-10 min-[400px]:pt-12 sm:pt-14 md:pt-16">
      {/* Avatar */}
      <div
        className="absolute top-0 left-1/2 z-10 flex -translate-x-1/2 justify-center"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="flex size-16 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br from-primary to-[#0ea5e9] text-2xl font-bold text-white shadow-lg min-[400px]:size-20 min-[400px]:border-4 sm:size-28 md:size-24">
          {testimonial.name?.charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Card */}
      <div
        className="relative flex flex-1 flex-col rounded-xl bg-card px-3 pt-12 pb-3 min-[400px]:rounded-2xl sm:rounded-3xl sm:pt-16 md:pt-12 lg:rounded-[32px] border border-border/60 shadow-sm"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {/* Name */}
        <h3 className="mb-3 text-center text-base font-semibold text-foreground min-[400px]:mb-4 min-[400px]:text-sm sm:mb-6 sm:text-lg md:mb-4">
          {testimonial.name}
        </h3>

        {/* Rating */}
        <div className="mb-2 flex justify-center md:mb-2.5">
          <StarRating rating={testimonial.rating} />
        </div>

        {/* Message */}
        <p className="wrap-break-words mb-2 flex-1 text-center leading-relaxed font-medium whitespace-normal text-foreground min-[400px]:mb-3 sm:mb-4 lg:mb-7">
          {testimonial.message}
        </p>

        {/* Date */}
        <p className="text-center text-[10px] text-muted-foreground min-[400px]:text-xs sm:text-sm">
          {formattedDate}
        </p>
      </div>
    </div>
  );
};
