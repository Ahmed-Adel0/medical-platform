'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowLeft } from 'lucide-react';

interface MedicalStatsProps {
    variants: any;
    bloodType?: string;
    visitsCount?: number;
    status?: string;
}

export default function MedicalStats({ variants, bloodType = "N/A", visitsCount = 0, status = "Stable" }: MedicalStatsProps) {
    return (
        <motion.div
            variants={variants}
            whileHover={{ y: -4 }}
            className="md:col-span-2 p-8 rounded-3xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between group transition-colors hover:border-slate-700/60"
        >
            <div>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                            <Activity className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-lg text-slate-200">الملف الصحي الرقمي</h3>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors flex items-center gap-1 cursor-pointer">
                        استعراض الكل <ArrowLeft className="h-3 w-3" />
                    </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                    <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/50">
                        <span className="text-xs text-slate-500 block mb-1">فصيلة الدم</span>
                        <span className="text-lg font-bold text-slate-200">{bloodType}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/50">
                        <span className="text-xs text-slate-500 block mb-1">الزيارات هذا الشهر</span>
                        <span className="text-lg font-bold text-slate-200">{visitsCount} زيارات</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/50 col-span-2 sm:col-span-1">
                        <span className="text-xs text-slate-500 block mb-1">الحالة الطبية</span>
                        <span className="text-sm font-semibold text-emerald-400">{status}</span>
                    </div>
                </div>
            </div>
            <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-800/60 italic">
                آخر تحديث تلقائي للملف الذكي: اليوم
            </p>
        </motion.div>
    );
}