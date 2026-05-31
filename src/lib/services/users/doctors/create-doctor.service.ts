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

  // ─── FIX: department_id must be passed as null explicitly, not undefined ───
  const departmentId = data.doctorProfile?.department_id
    ? String(data.doctorProfile.department_id).trim() || null
    : null;

  // Create auth user — NOT passing department_id in user_metadata
  // (the trigger handle_new_user_signup creates the doctors row but doesn't
  //  know about department_id — we handle it in the upsert below)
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
        specialties: specialties,
        license_number: data.doctorProfile?.licenseNumber ?? null,
        experience_years: data.doctorProfile?.experienceYears ?? 0,
        department_id: departmentId ?? null,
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

  // Small delay — give the DB trigger time to create the doctors row
  await new Promise((r) => setTimeout(r, 800));

  // Update profile with full_name + img_url + role
  await supabaseAdmin
    .from('profiles')
    .update({
      full_name: data.fullName ?? null,
      img_url: data.imgUrl ?? null,
      role: data.role,
    })
    .eq('id', newUserId);

  // ─── DOCTOR ────────────────────────────────────────────────────────────────
  if (data.role === 'DOCTOR') {
    // Use UPSERT so it works whether the trigger already created the row or not
    const { error: doctorError } = await supabaseAdmin
      .from('doctors')
      .upsert(
        {
          id: newUserId,
          specialties,
          license_number: data.doctorProfile.licenseNumber,
          experience_years: data.doctorProfile.experienceYears,
          bio: data.doctorProfile.bio ?? null,
          qualifications: data.doctorProfile.qualifications ?? null,
          avatar_url: data.imgUrl ?? null,
          // ✅ KEY FIX: always set department_id — never let it be undefined
          department_id: departmentId,
        },
        { onConflict: 'id' },
      );

    if (doctorError) {
      console.error('Doctor Upsert Error:', doctorError);
      await supabaseAdmin.auth.admin.deleteUser(newUserId);
      return { success: false, error: 'فشل حفظ بيانات الطبيب: ' + doctorError.message };
    }

    // Insert certificates
    const certUrls: string[] = data.doctorProfile.certificateUrls ?? [];
    if (certUrls.length > 0) {
      await supabaseAdmin
        .from('doctor_certificates')
        .insert(certUrls.map((url: string) => ({ doctor_id: newUserId, url })));
    }
  }

  // ─── PATIENT ───────────────────────────────────────────────────────────────
  if (data.role === 'PATIENT') {
    await supabaseAdmin
      .from('patients')
      .upsert(
        {
          id: newUserId,
          phone: data.patientProfile.phone,
          date_of_birth: data.patientProfile.dateOfBirth ?? null,
        },
        { onConflict: 'id' },
      );
  }

  return { success: true, userId: newUserId };
}