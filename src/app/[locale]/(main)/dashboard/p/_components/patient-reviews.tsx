'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Plus } from 'lucide-react';
import { mockReviews } from '@/lib/mock/dashboard.mock';
import type { Review } from '@/types/dashboard';
interface PatientReviewsProps {
  variants: any;
  userId?: string;
}
export default function PatientReviews({
  variants,
  userId,
}: PatientReviewsProps) {
  const initialReviews = mockReviews
    .filter((r) => r.patientId === 'p1' || !userId)
    .slice(0, 3);
  const [reviews, setReviews] = useState<Review[]>(
    initialReviews.length > 0 ? initialReviews : mockReviews.slice(0, 2),
  );
  return (
    <motion.div
      variants={variants}
      className="mt-6 rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
            <Star className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-200">تقييماتي وآرائي</h3>
        </div>
        <button className="flex items-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-500/20">
          <Plus className="h-4 w-4" />
          إضافة تقييم
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AnimatePresence>
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-3 rounded-2xl border border-slate-800/50 bg-slate-950/50 p-5 transition-colors hover:border-slate-700/60"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200">
                  د. {review.doctorName.replace('Dr ', '')}
                </h4>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${star <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm text-slate-400">
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
                <p className="leading-relaxed">"{review.comment}"</p>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-slate-800/50 pt-3">
                <span className="text-xs text-slate-500">
                  {review.createdAt}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${review.status === 'approved' ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border border-amber-500/20 bg-amber-500/10 text-amber-400'}`}
                >
                  {review.status === 'approved' ? 'مُعتمد' : 'قيد المراجعة'}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {reviews.length === 0 && (
          <div className="col-span-1 py-8 text-center text-slate-500 md:col-span-2">
            لم تقم بإضافة أي تقييمات حتى الآن.
          </div>
        )}
      </div>
    </motion.div>
  );
}
