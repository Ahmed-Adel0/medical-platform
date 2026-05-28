'use server'

import { supabaseAdmin } from "@/lib/api/admin";
import { createClient } from "@/lib/api/server";
import { User } from "@/lib/schema/users/user.schema";

export async function createUserService(data: User) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { success: false, error: 'غير مسجل الدخول' };

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (!profile || !['ADMIN', 'RECEPTIONIST'].includes(profile.role)) {
        return { success: false, error: 'ليس لديك صلاحية للقيام بهذا الإجراء' };
    }

    const { data: existingEmail } = await supabaseAdmin
        .from('profiles')
        .select('id')
        .eq('email', data.email)
        .maybeSingle();

    if (existingEmail) return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };

    if (data.role === 'DOCTOR') {
        const { data: existingLicense } = await supabaseAdmin
            .from('doctors')
            .select('id')
            .eq('license_number', data.doctorProfile.licenseNumber)
            .maybeSingle();

        if (existingLicense) return { success: false, error: 'رقم الترخيص مستخدم بالفعل' };
    }

    const baseMetadata: Record<string, unknown> = {
        username: data.username,
        role: data.role,
        img_url: data.imgUrl ?? null,
    };

    if (data.role === 'DOCTOR') {
        baseMetadata.license_number = data.doctorProfile.licenseNumber;
        baseMetadata.specialties = data.doctorProfile.specialties || (data.doctorProfile.specialty ? [data.doctorProfile.specialty] : []);
        baseMetadata.experience_years = data.doctorProfile.experienceYears;
    }

    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password: 'TemporaryPassword123!',
        email_confirm: true,
        user_metadata: baseMetadata,
    });

    if (authError) {
        if (authError.message.toLowerCase().includes('already registered')) {
            return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
        }
        return { success: false, error: authError.message };
    }

    const newUserId = authData.user?.id;
    if (!newUserId) return { success: false, error: 'فشل إنشاء الحساب' };

    if (data.role === 'PATIENT') {
        const { error } = await supabaseAdmin
            .from('patients')
            .update({
                phone: data.patientProfile.phone,
                date_of_birth: data.patientProfile.dateOfBirth ?? null,
            })
            .eq('id', newUserId);

        if (error) {
            await supabaseAdmin.auth.admin.deleteUser(newUserId);
            return { success: false, error: 'فشل حفظ بيانات المريض، تم حذف الحساب' };
        }
    }

    if (data.role === 'DOCTOR') {
        const { error } = await supabaseAdmin
            .from('doctors')
            .update({
                specialties: data.doctorProfile.specialties || (data.doctorProfile.specialty ? [data.doctorProfile.specialty] : []),
                experience_years: data.doctorProfile.experienceYears,
            })
            .eq('id', newUserId);

        if (error) {
            await supabaseAdmin.auth.admin.deleteUser(newUserId);
            return { success: false, error: 'فشل حفظ بيانات الطبيب، تم حذف الحساب' };
        }
    }

    return { success: true, userId: newUserId };
}