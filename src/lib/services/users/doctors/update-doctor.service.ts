'use server'

import { supabaseAdmin } from "@/lib/api/admin";
import { createClient } from "@/lib/api/server";
import { DoctorUser } from "@/lib/schema/users/user.schema";

export async function updateDoctorById(id: string, data: Partial<DoctorUser>) {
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
        return { success: false, error: 'ليس لديك صلاحية للقيام بهذا الإجراء' };
    }

    const profilePayload: Record<string, unknown> = {};
    if (data.username !== undefined) profilePayload.username = data.username;
    if (data.fullName !== undefined) profilePayload.full_name = data.fullName;
    if (data.email !== undefined) profilePayload.email = data.email;
    if (data.imgUrl !== undefined) profilePayload.img_url = data.imgUrl;

    const doctorPayload: Record<string, unknown> = {};
    if (data.doctorProfile?.licenseNumber !== undefined) doctorPayload.license_number = data.doctorProfile.licenseNumber;
    if (data.doctorProfile?.specialties !== undefined) doctorPayload.specialties = data.doctorProfile.specialties;
    if (data.doctorProfile?.experienceYears !== undefined) doctorPayload.experience_years = data.doctorProfile.experienceYears;

    if (Object.keys(profilePayload).length > 0) {
        const { error } = await supabaseAdmin
            .from('profiles')
            .update(profilePayload)
            .eq('id', id);

        if (error) return { success: false, error: error.message };
    }

    if (Object.keys(doctorPayload).length > 0) {
        const { error } = await supabaseAdmin
            .from('doctors')
            .update(doctorPayload)
            .eq('id', id);

        if (error) return { success: false, error: error.message };
    }

    return { success: true };
}