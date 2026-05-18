'use client'
import useUser from '../../../hooks/useGetUser';
import Avatar from '@/components/layout/navbar/_components/navbar-avatar';
import SignOutBtn from './_components/dashboard.signout';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Shield, HeartPulse } from 'lucide-react';
import MedicalStats from './_components/medical-stats';
import AppointmentsSchedule from './_components/appointments-schedule';
import DashboardAlerts from './_components/dashboard-alerts';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring" as const,
            stiffness: 100
        }
    }
};

export default function PatientDashboard() {
    const { user, isLoading, isError } = useUser();
    const t = useTranslations("auth.user");
    console.log(user)
    if (isLoading) {
        return (
            <div className="relative flex items-center justify-center min-h-[85vh] bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_60%)]" />
                <div className="flex flex-col items-center gap-4 z-10">
                    <HeartPulse className="h-10 w-10 text-emerald-500 animate-pulse" />
                    <div className="text-slate-400 font-medium tracking-wide text-sm animate-pulse">
                        جاري تهيئة البيئة الطبية الذكية...
                    </div>
                </div>
            </div>
        );
    }
    if (isError || !user) {
        return (
            <div className="flex items-center justify-center min-h-[85vh] bg-slate-950 text-rose-400 font-medium">
                <div className="p-6 bg-rose-500/5 border border-rose-500/10 rounded-2xl backdrop-blur-md">
                    حدث خطأ أثناء مزامنة البيانات الطبية. يرجى إعادة المحاولة.
                </div>
            </div>
        );
    }

    return (
        <main className="relative min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 overflow-hidden" dir="rtl">
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className=" "
            >
                <motion.div
                    variants={itemVariants}
                    className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6 p-8 rounded-3xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-xl shadow-2xl overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <Avatar
                                imgUrl={user.avatar_url}
                                name={user.username}
                                size={72}
                                role={user.role}
                                className="ring-4 ring-emerald-500/20 border border-emerald-500/30 transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute bottom-0 right-0 h-4 w-4 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse" />
                        </div>
                        <div className="space-y-1.5">
                            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-l from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                                {t("welcome")}، {user.username || t('guest')}
                            </h1>
                            <div className="flex items-center gap-2 text-xs text-emerald-400/90 font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit">
                                <Shield className="h-3 w-3" />
                                {t(`profile.${user.role}`)} الحساب موثق
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 self-end md:self-center">
                        <SignOutBtn />
                    </div>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MedicalStats
                        variants={itemVariants}
                        bloodType={user.blood_type}
                        visitsCount={user.monthly_visits}
                        status={user.health_status}
                    />
                    <AppointmentsSchedule
                        variants={itemVariants}
                        role={user.role}
                        hasAppointments={user.has_appointments_today}
                    />
                    <DashboardAlerts variants={itemVariants} />
                </div>
            </motion.div>
        </main>
    );
}