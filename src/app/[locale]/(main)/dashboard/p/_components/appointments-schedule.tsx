'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface AppointmentsScheduleProps {
  variants: any;
  role: string;
  hasAppointments?: boolean;
}

export default function AppointmentsSchedule({
  variants,
  role,
  hasAppointments = false,
}: AppointmentsScheduleProps) {
  return (
    <motion.div
      variants={variants}
      className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div>
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl border border-primary/20 bg-primary/10 p-2.5 text-primary">
            <Calendar className="h-4 w-4" />
          </div>
          <h3 className="text-base font-bold text-foreground">الجدول الزمني</h3>
        </div>

        <div className="flex min-h-[100px] items-center justify-center rounded-xl border border-dashed border-border bg-secondary/50 p-4">
          <p className="text-center text-sm leading-relaxed text-muted-foreground">
            {hasAppointments
              ? 'لديك مواعيد مجدولة اليوم.'
              : role === 'DOCTOR'
                ? 'لا توجد استشارات قادمة اليوم'
                : 'لا توجد مواعيد مجدولة حالياً'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}