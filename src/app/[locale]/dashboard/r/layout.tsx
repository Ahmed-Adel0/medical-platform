// src/app/[locale]/dashboard/r/layout.tsx
import { createClient } from '@/lib/api/server';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';
import DashboardShell from '@/components/dashboard/layout/DashboardShell';

interface ReceptionistLayoutProps {
  children: ReactNode;
}

export default async function ReceptionistLayout({ children }: ReceptionistLayoutProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!['RECEPTIONIST', 'ADMIN'].includes(profile?.role)) {
    redirect('/');
  }

  return <DashboardShell>{children}</DashboardShell>;
}
