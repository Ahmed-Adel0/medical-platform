'use client';
import useUser from '../../../hooks/useGetUser';
import Avatar from '@/components/layout/navbar/_components/navbar-avatar';
import SignOutBtn from './_components/dashboard.signout';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Shield, HeartPulse } from 'lucide-react';
import MedicalStats from './_components/medical-stats';
import AppointmentsSchedule from './_components/appointments-schedule';
import DashboardAlerts from './_components/dashboard-alerts';
import PatientBookings from './_components/patient-bookings';
import PatientReviews from './_components/patient-reviews';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
    },
  },
};

export default function PatientDashboard() {
  const { user, isLoading, isError } = useUser();
  const t = useTranslations('auth.user');
  console.log(user);
  if (isLoading) {
    return (
      <div className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_60%)]" />
        <div className="z-10 flex flex-col items-center gap-4">
          <HeartPulse className="h-10 w-10 animate-pulse text-emerald-500" />
          <div className="animate-pulse text-sm font-medium tracking-wide text-slate-400">
            جاري تهيئة البيئة الطبية الذكية...
          </div>
        </div>
      </div>
    );
  }
  if (isError || !user) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center bg-slate-950 font-medium text-rose-400">
        <div className="rounded-2xl border border-rose-500/10 bg-rose-500/5 p-6 backdrop-blur-md">
          حدث خطأ أثناء مزامنة البيانات الطبية. يرجى إعادة المحاولة.
        </div>
      </div>
    );
  }

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-slate-950 p-4 text-slate-100 md:p-8"
      dir="rtl"
    >
      <div className="pointer-events-none absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className=" "
      >
        <motion.div
          variants={itemVariants}
          className="group relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl md:flex-row md:items-center md:justify-between"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar
                imgUrl={user.avatar_url}
                name={user.username}
                size={72}
                role={user.role}
                className="border border-emerald-500/30 ring-4 ring-emerald-500/20 transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-0 bottom-0 h-4 w-4 animate-pulse rounded-full border-2 border-slate-900 bg-emerald-500" />
            </div>
            <div className="space-y-1.5">
              <h1 className="bg-gradient-to-l from-white via-slate-200 to-slate-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent md:text-3xl">
                {t('welcome')}، {user.username || t('guest')}
              </h1>
              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400/90">
                <Shield className="h-3 w-3" />
                {t(`profile.${user.role}`)} الحساب موثق
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 self-end md:self-center">
            <SignOutBtn />
          </div>
        </motion.div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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

        {/* Patient Bookings and Reviews */}
        <PatientBookings variants={itemVariants} userId={user.id} />
        <PatientReviews variants={itemVariants} userId={user.id} />
      </motion.div>
    </main>
  );
}
