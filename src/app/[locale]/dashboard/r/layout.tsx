// src/app/[locale]/dashboard/r/layout.tsx
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';
import DashboardShell from '@/components/dashboard/layout/DashboardShell';
import { fetchUserRole } from '@/lib/services/users/users/fetch-user-role.service';

interface ReceptionistLayoutProps {
  children: ReactNode;
}

export default async function ReceptionistLayout({ children }: ReceptionistLayoutProps) {
  const { role, error } = await fetchUserRole();

  if (error || !role || !['RECEPTIONIST', 'ADMIN'].includes(role)) {
    redirect('/');
  }

  return <DashboardShell>{children}</DashboardShell>;
}