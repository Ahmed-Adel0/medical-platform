'use server';

import { supabaseAdmin } from '@/lib/api/admin';
import { createClient } from '@/lib/api/server';

export async function createDoctorService(data: any) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: 'غير مسجل الدخول' };

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || !['ADMIN', 'RECEPTIONIST'].includes(profile.role)) {
    return { success: false, error: 'ليس لديك صلاحية' };
  }

  // Check email
  const { data: existingEmail } = await supabaseAdmin
    .from('profiles')
    .select('id')
    .eq('email', data.email)
    .maybeSingle();
  if (existingEmail)
    return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };

  // Check license (doctor only)
  if (data.role === 'DOCTOR') {
    const { data: existingLicense } = await supabaseAdmin
      .from('doctors')
      .select('id')
      .eq('license_number', data.doctorProfile.licenseNumber)
      .maybeSingle();
    if (existingLicense)
      return { success: false, error: 'رقم الترخيص مستخدم بالفعل' };
  }

  const specialties =
    data.doctorProfile?.specialties ||
    (data.doctorProfile?.specialty ? [data.doctorProfile.specialty] : []);

  // Create auth user
  const { data: authData, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: 'TemporaryPassword123!',
      email_confirm: true,
      user_metadata: {
        username: data.username,
        full_name: data.fullName ?? null,
        role: data.role,
        img_url: data.imgUrl ?? null,
      },
    });

  if (authError) {
    if (authError.message.toLowerCase().includes('already registered')) {
      return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
    }
    return { success: false, error: authError.message };
  }

  const newUserId = authData.user?.id;
  if (!newUserId) return { success: false, error: 'فشل إنشاء الحساب' };

  // Update profile with full_name + img_url
  await supabaseAdmin
    .from('profiles')
    .update({
      full_name: data.fullName ?? null,
      img_url: data.imgUrl ?? null,
      role: data.role,
    })
    .eq('id', newUserId);

  // Doctor-specific updates
  if (data.role === 'DOCTOR') {
    const { error: doctorError } = await supabaseAdmin
      .from('doctors')
      .update({
        specialties,
        license_number: data.doctorProfile.licenseNumber,
        experience_years: data.doctorProfile.experienceYears,
        bio: data.doctorProfile.bio ?? null,
        qualifications: data.doctorProfile.qualifications ?? null,
        avatar_url: data.imgUrl ?? null,
        department_id: data.doctorProfile.departmentId ?? null,
      })
      .eq('id', newUserId);

    if (doctorError) {
      await supabaseAdmin.auth.admin.deleteUser(newUserId);
      return { success: false, error: 'فشل حفظ بيانات الطبيب' };
    }

    // Insert certificates
    const certUrls: string[] = data.doctorProfile.certificateUrls ?? [];
    if (certUrls.length > 0) {
      await supabaseAdmin
        .from('doctor_certificates')
        .insert(certUrls.map((url: string) => ({ doctor_id: newUserId, url })));
    }
  }

  return { success: true, userId: newUserId };
}
