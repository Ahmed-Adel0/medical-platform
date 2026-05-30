'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Plus } from 'lucide-react';
import { mockReviews } from '@/lib/mock/dashboard.mock';
import type { Review } from '@/types/dashboard';
import { Button } from '@/components/ui/button';

interface PatientReviewsProps {
  variants: any;
  userId?: string;
}

export default function PatientReviews({ variants, userId }: PatientReviewsProps) {
  const initialReviews = mockReviews
    .filter((r) => r.patientId === 'p1' || !userId)
    .slice(0, 3);

  const [reviews, setReviews] = useState<Review[]>(
    initialReviews.length > 0 ? initialReviews : mockReviews.slice(0, 2),
  );

  return (
    <motion.div
      variants={variants}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-accent/30 bg-accent/10 p-2.5 text-accent-foreground">
            <Star className="h-4 w-4 text-accent" />
          </div>
          <h3 className="text-lg font-bold text-foreground">تقييماتي</h3>
        </div>
        <Button variant="default" size="sm" className="flex items-center gap-1.5">
          <Plus className="h-3.5 w-3.5" />
          إضافة تقييم
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AnimatePresence>
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/40 p-5 transition-colors hover:border-primary/20 hover:bg-secondary/70"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-foreground">
                  د. {(review.doctorName || '').replace('Dr ', '')}
                </h4>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${
                        star <= review.rating
                          ? 'fill-accent text-accent'
                          : 'text-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-50" />
                <p className="leading-relaxed">"{review.comment}"</p>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-xs text-muted-foreground">{review.createdAt}</span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-xs font-medium ${
                    review.status === 'APPROVED'
                      ? 'border-green-200 bg-green-50 text-green-800 dark:border-green-800/40 dark:bg-green-900/20 dark:text-green-300'
                      : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/40 dark:bg-amber-900/20 dark:text-amber-300'
                  }`}
                >
                  {review.status === 'APPROVED' ? 'مُعتمد' : 'قيد المراجعة'}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {reviews.length === 0 && (
          <p className="col-span-1 py-8 text-center text-sm text-muted-foreground md:col-span-2">
            لم تقم بإضافة أي تقييمات حتى الآن.
          </p>
        )}
      </div>
    </motion.div>
  );
}