'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, User, XCircle, Loader2 } from 'lucide-react';
import useBooking from '../../../booking/hooks/useBooking';

interface PatientBookingsProps {
  variants: any;
}

const statusStyles = {
  pending:     'bg-amber-50   text-amber-800   border-amber-200   dark:bg-amber-900/20  dark:text-amber-300  dark:border-amber-800/40',
  confirmed:   'bg-blue-50    text-blue-800    border-blue-200    dark:bg-blue-900/20   dark:text-blue-300   dark:border-blue-800/40',
  completed:   'bg-green-50   text-green-800   border-green-200   dark:bg-green-900/20  dark:text-green-300  dark:border-green-800/40',
  cancelled:   'bg-red-50     text-red-800     border-red-200     dark:bg-red-900/20    dark:text-red-300    dark:border-red-800/40',
  rescheduled: 'bg-purple-50  text-purple-800  border-purple-200  dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800/40',
};

const statusLabels = {
  pending:     'قيد الانتظار',
  confirmed:   'مؤكد',
  completed:   'مكتمل',
  cancelled:   'ملغي',
  rescheduled: 'مُعاد جدولته',
};

export default function PatientBookings({ variants }: PatientBookingsProps) {
  const { bookings, cancelBooking, isLoading, isUpdating } = useBooking();

  return (
    <motion.div
      variants={variants}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-primary/20 bg-primary/10 p-2.5 text-primary">
            <CalendarDays className="h-4 w-4" />
          </div>
          <h3 className="text-lg font-bold text-foreground">سجل الحجوزات</h3>
        </div>
        {isLoading && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {bookings.map((booking: any) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-secondary/40 p-4 transition-colors hover:border-primary/20 hover:bg-secondary/70 md:flex-row md:items-center"
            >
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-foreground">{booking.service}</h4>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      statusStyles[booking.status as keyof typeof statusStyles] ?? statusStyles.pending
                    }`}
                  >
                    {statusLabels[booking.status as keyof typeof statusLabels] ?? booking.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    {booking.doctor_name || 'طبيب'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {booking.booking_date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {booking.time_slot}
                  </span>
                </div>
              </div>

              {booking.status === 'pending' && (
                <button
                  disabled={isUpdating}
                  onClick={() => cancelBooking(booking.id)}
                  className="flex items-center gap-1.5 rounded-xl border border-destructive/20 bg-destructive/5 px-3 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  إلغاء
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {!isLoading && bookings.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            لا توجد حجوزات لعرضها.
          </p>
        )}
      </div>
    </motion.div>
  );
}