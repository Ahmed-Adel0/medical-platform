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

  if (isLoading) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <HeartPulse className="h-10 w-10 animate-pulse text-primary" />
          <p className="text-sm font-medium text-muted-foreground">
            جاري تهيئة لوحة التحكم...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center bg-background">
        <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6">
          <p className="font-medium text-destructive">
            حدث خطأ أثناء تحميل البيانات. يرجى إعادة المحاولة.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-background px-4 py-32 md:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-7xl space-y-6"
      >
        {/* Header Card */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar
                imgUrl={user.avatar_url}
                name={user.username}
                size={64}
                role={user.role}
                className="border-2 border-primary/20 ring-2 ring-primary/10"
              />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-card bg-green-500" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl font-bold text-foreground md:text-2xl">
                {t('welcome')}، {user.username || t('guest')}
              </h1>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                <Shield className="h-3 w-3" />
                {t(`profile.${user.role}`)} — حساب موثق
              </div>
            </div>
          </div>
          <div className="self-end md:self-center">
            <SignOutBtn />
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <MedicalStats
            variants={itemVariants}
            visitsCount={user.monthly_visits}
            status={user.health_status}
          />
          <AppointmentsSchedule
            variants={itemVariants}
            role={user.role}
            hasAppointments={user.has_appointments_today}
          />
        </div>

        {/* Bookings & Reviews */}
        <PatientBookings variants={itemVariants} />
        <PatientReviews variants={itemVariants} userId={user.id} />
      </motion.div>
    </main>
  );
}