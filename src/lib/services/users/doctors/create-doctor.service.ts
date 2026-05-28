'use server'

import { supabaseAdmin } from "@/lib/api/admin";
import { createClient } from "@/lib/api/server";
import { DoctorUser } from "@/lib/schema/users/user.schema";

export async function createDoctorService(data: DoctorUser) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { success: false, error: 'غير مسجل الدخول' };

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    const allowedRoles = ['ADMIN', 'RECEPTIONIST'];
    if (!profile || !allowedRoles.includes(profile.role)) {
        return { success: false, error: 'ليس لديك صلاحية' };
    }

    const { data: existingEmail } = await supabaseAdmin
        .from('profiles')
        .select('id')
        .eq('email', data.email)
        .maybeSingle();

    if (existingEmail) {
        return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
    }

    const { data: existingLicense } = await supabaseAdmin
        .from('doctors')
        .select('id')
        .eq('license_number', data.doctorProfile.licenseNumber)
        .maybeSingle();

    if (existingLicense) {
        return { success: false, error: 'رقم الترخيص مستخدم بالفعل' };
    }

    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password: 'TemporaryPassword123!',
        email_confirm: true,
        user_metadata: {
            username: data.username,
            role: 'DOCTOR',
            img_url: data.imgUrl ?? null,
            license_number: data.doctorProfile.licenseNumber,
            specialties: data.doctorProfile.specialties || (data.doctorProfile.specialty ? [data.doctorProfile.specialty] : []),
            experience_years: data.doctorProfile.experienceYears,
        }
    });

    if (authError) {
        if (authError.message.toLowerCase().includes('already registered')) {
            return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
        }
        return { success: false, error: authError.message };
    }

    const newUserId = authData.user?.id;
    if (!newUserId) {
        return { success: false, error: 'فشل إنشاء الحساب' };
    }

    const { error: updateError } = await supabaseAdmin
        .from('doctors')
        .update({
            specialties: data.doctorProfile.specialties || (data.doctorProfile.specialty ? [data.doctorProfile.specialty] : []),
            experience_years: data.doctorProfile.experienceYears,
        })
        .eq('id', newUserId);

    if (updateError) {
        await supabaseAdmin.auth.admin.deleteUser(newUserId);
        return { success: false, error: 'فشل حفظ بيانات الطبيب، تم حذف الحساب' };
    }

    return { success: true, userId: newUserId };
}