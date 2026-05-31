'use server';

import { supabaseAdmin } from '@/lib/api/admin';
import { DoctorUser } from '@/lib/schema/users/user.schema';

export async function fetchDoctorsWithServices(): Promise<
  (DoctorUser & { fullName: string | null })[]
> {
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('*, doctors (*)')
    .eq('role', 'DOCTOR');

  if (error) {
    console.error('Error:', error.message);
    return [];
  }

  return (data || []).map((p: any) => ({
    id: p.id,
    username: p.username,
    fullName: p.full_name ?? null,
    email: p.email,
    status: p.status,
    createdAt: new Date(p.created_at),
    imgUrl: p.img_url ?? p.doctors?.avatar_url ?? null,
    role: 'DOCTOR' as const,
    doctorProfile: {
      licenseNumber: p.doctors?.license_number || 'N/A',
      specialties: p.doctors?.specialties || [],
      experienceYears: p.doctors?.experience_years || 0,
      bio: p.doctors?.bio ?? null,
      qualifications: p.doctors?.qualifications ?? null,
      department_id: p.doctors?.department_id ?? null,
    },
  }));
}
