'use server';

import { supabaseAdmin } from '@/lib/api/admin';
import { createClient } from '@/lib/api/server';

export async function createUserService(data: any) {
  const supabase = await createClient();

  // Auth check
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
    return { success: false, error: 'ليس لديك صلاحية للقيام بهذا الإجراء' };
  }

  // Check duplicate email
  console.log('1');
  const { data: existingEmail, error: emailError } = await supabaseAdmin
    .from('profiles')
    .select('id')
    .eq('email', data.email)
    .maybeSingle();

  console.log('emailError', emailError);
  if (existingEmail)
    return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };

  // Check duplicate license (doctor only)
  if (data.role === 'DOCTOR') {
    const { data: existingLicense } = await supabaseAdmin
      .from('doctors')
      .select('id')
      .eq('license_number', data.doctorProfile.licenseNumber)
      .maybeSingle();
    if (existingLicense)
      return { success: false, error: 'رقم الترخيص مستخدم بالفعل' };
  }

  // Create auth user
  // Create auth user
  // Create auth user
  // 1. في كود createUser:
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
        specialties: data.doctorProfile?.specialties || [],
        license_number: data.doctorProfile?.licenseNumber ?? null,
        experience_years: data.doctorProfile?.experienceYears ?? 0,
        department_id: data.doctorProfile?.department_id ?? null,
      },
    });

  console.log('authError', authError);
  if (authError) {
    if (authError.message.toLowerCase().includes('already registered')) {
      return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
    }
    return { success: false, error: authError.message };
  }

  const newUserId = authData.user?.id;
  if (!newUserId) return { success: false, error: 'فشل إنشاء الحساب' };

  // Small delay to ensure the trigger (handle_new_user_signup) has completed
  await new Promise((r) => setTimeout(r, 500));

  // Update profile with full_name + img_url
  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .update({
      full_name: data.fullName ?? null,
      img_url: data.imgUrl ?? null,
    })
    .eq('id', newUserId);

  if (profileError) {
    console.error('Error updating user profile:', profileError);
    await supabaseAdmin.auth.admin.deleteUser(newUserId);
    return { success: false, error: 'فشل تهيئة ملف الحساب الرئيسي: ' + profileError.message };
  }

  // ── DOCTOR ──────────────────────────────────────────────────────────────────
  if (data.role === 'DOCTOR') {
    const specialties =
      data.doctorProfile?.specialties ||
      (data.doctorProfile?.specialty ? [data.doctorProfile.specialty] : []);

    const { error } = await supabaseAdmin
      .from('doctors')
      .update({
        specialties,
        license_number: data.doctorProfile.licenseNumber,
        experience_years: data.doctorProfile.experienceYears,
        department_id: data.doctorProfile.department_id ?? null,
        bio: data.doctorProfile.bio ?? null,
      })
      .eq('id', newUserId);

    if (error) {
      console.error('Error updating doctor profile:', error);
      await supabaseAdmin.auth.admin.deleteUser(newUserId);
      return { success: false, error: 'فشل حفظ بيانات الطبيب: ' + error.message };
    }
  }

  // ── PATIENT ─────────────────────────────────────────────────────────────────
  if (data.role === 'PATIENT') {
    const { error } = await supabaseAdmin
      .from('patients')
      .update({
        phone: data.patientProfile.phone,
        date_of_birth: data.patientProfile.dateOfBirth ?? null,
      })
      .eq('id', newUserId);

    if (error) {
      console.error('Error updating patient profile:', error);
      await supabaseAdmin.auth.admin.deleteUser(newUserId);
      return { success: false, error: 'فشل حفظ بيانات المريض' };
    }
  }

  // ── RECEPTIONIST ─────────────────────────────────────────────────────────────
  if (data.role === 'RECEPTIONIST') {
    // لو عندك جدول receptionists أضف هنا
    // في الوقت الحالي بيتحفظ في profiles بس
  }

  // ── ADMIN ────────────────────────────────────────────────────────────────────
  if (data.role === 'ADMIN') {
    // superAdmin flag ممكن تحفظه في profiles أو جدول منفصل
  }

  return { success: true, userId: newUserId };
}
