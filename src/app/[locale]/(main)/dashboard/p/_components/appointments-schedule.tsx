'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface AppointmentsScheduleProps {
    variants: any;
    role: string;
    hasAppointments?: boolean;
}

export default function AppointmentsSchedule({ variants, role, hasAppointments = false }: AppointmentsScheduleProps) {
    return (
        <motion.div
            variants={variants}
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between transition-colors hover:border-slate-700/60"
        >
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                        <Calendar className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-lg text-slate-200">الجدول الزمني</h3>
                </div>

                <div className="relative min-h-[110px] flex items-center justify-center border border-dashed rounded-2xl border-slate-800 bg-slate-950/30 p-4 transition-all hover:bg-slate-950/50">
                    <p className="text-xs text-slate-400 text-center leading-relaxed">
                        {hasAppointments
                            ? 'لديك مواعيد مجدولة اليوم.'
                            : role === 'DOCTOR'
                                ? 'لا توجد استشارات قادمة اليوم'
                                : 'أجندتك الطبية فارغة، لا توجد مواعيد مجدولة حالياً'
                        }
                    </p>
                </div>
            </div>
        </motion.div>
    );
}