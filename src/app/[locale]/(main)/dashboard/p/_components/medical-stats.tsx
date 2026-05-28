'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowLeft } from 'lucide-react';

interface MedicalStatsProps {
  variants: any;
  visitsCount?: number;
  status?: string;
}

export default function MedicalStats({
  variants,
  visitsCount = 0,
  status = 'Stable',
}: MedicalStatsProps) {
  return (
    <motion.div
      variants={variants}
      className="md:col-span-2 flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-primary/20 bg-primary/10 p-2.5 text-primary">
              <Activity className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold text-foreground">الملف الصحي</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-secondary p-4">
            <span className="mb-1 block text-xs text-muted-foreground">زيارات الشهر</span>
            <span className="text-lg font-bold text-foreground">{visitsCount} زيارات</span>
          </div>
          <div className="col-span-2 rounded-xl bg-secondary p-4 sm:col-span-1">
            <span className="mb-1 block text-xs text-muted-foreground">الحالة الطبية</span>
            <span className="text-sm font-semibold text-primary">{status}</span>
          </div>
        </div>
      </div>

      <p className="mt-5 border-t border-border pt-4 text-xs italic text-muted-foreground">
        آخر تحديث: اليوم
      </p>
    </motion.div>
  );
}