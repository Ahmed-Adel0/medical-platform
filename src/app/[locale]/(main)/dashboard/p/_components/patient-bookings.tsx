'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, User, XCircle, RefreshCw, Loader2 } from 'lucide-react';
import useBooking from '../../../booking/hooks/useBooking';

interface PatientBookingsProps {
  variants: any;
}

// الـ Status Mapping خليه زي ما هو
const statusColors = {
  pending: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  confirmed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  completed: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  cancelled: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
  rescheduled: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
};

const statusTranslation = {
  pending: 'قيد الانتظار',
  confirmed: 'مؤكد',
  completed: 'مكتمل',
  cancelled: 'ملغي',
  rescheduled: 'مُعاد جدولته',
};

export default function PatientBookings({ variants }: PatientBookingsProps) {
  // استخدام البيانات الحقيقية من السيرفر
  const { bookings, cancelBooking, isLoading, isUpdating } = useBooking();

  return (
    <motion.div
      variants={variants}
      className="mt-6 rounded-3xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400">
            <CalendarDays className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-bold text-slate-200">سجل المواعيد والحجوزات</h3>
        </div>
        {isLoading && <Loader2 className="h-5 w-5 animate-spin text-blue-400" />}
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {bookings.map((booking: any) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/50 bg-slate-950/50 p-5 transition-colors hover:border-slate-700/60 md:flex-row md:items-center"
            >
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="font-bold text-slate-200">{booking.service}</h4>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[booking.status as keyof typeof statusColors] || statusColors.pending}`}>
                    {statusTranslation[booking.status as keyof typeof statusTranslation] || booking.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <User className="h-4 w-4 text-slate-500" />
                    {booking.doctor_name || 'طبيب'}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-slate-500" />
                    {booking.booking_date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-500" />
                    {booking.time_slot}
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center gap-2 md:mt-0">
                {booking.status === 'pending' && (
                  <button
                    disabled={isUpdating}
                    onClick={() => cancelBooking(booking.id)}
                    className="flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm font-medium text-rose-400 transition-all hover:bg-rose-500/20 disabled:opacity-50"
                  >
                    <XCircle className="h-4 w-4" />
                    إلغاء
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {!isLoading && bookings.length === 0 && (
          <div className="py-8 text-center text-slate-500">لا توجد حجوزات لعرضها.</div>
        )}
      </div>
    </motion.div>
  );
}