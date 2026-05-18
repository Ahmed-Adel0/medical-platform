'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

interface DashboardAlertsProps {
    variants: any;
}

export default function DashboardAlerts({ variants }: DashboardAlertsProps) {
    return (
        <motion.div
            variants={variants}
            whileHover={{ y: -4 }}
            className="md:col-span-3 p-6 rounded-3xl bg-gradient-to-r from-emerald-950/20 via-slate-900/40 to-slate-900/40 border border-emerald-500/10 backdrop-blur-xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
            <div className="flex items-start sm:items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                    <Bell className="h-5 w-5 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div className="space-y-0.5">
                    <h4 className="font-bold text-sm text-slate-200">توصية أمنية من المنصة</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                        تأكد من مراجعة وتحديث بياناتك بانتظام لضمان دقة وتزامن السجل الطبي الرقمي الموحد الخاص بك.
                    </p>
                </div>
            </div>
            <button className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 px-4 py-2.5 rounded-xl transition-all shrink-0 self-end sm:self-center">
                فحص البيانات الآمنة
            </button>
        </motion.div>
    );
}