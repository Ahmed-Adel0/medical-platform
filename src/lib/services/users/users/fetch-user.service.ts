import { SupabaseClient } from '@supabase/supabase-js';

const ROLE_TABLE_MAP: Record<string, string> = {
    'DOCTOR': 'doctors',
    'CLIENT': 'patients',
    'ADMIN': 'admins',
};

export async function fetchUserProfile(supabase: SupabaseClient, userId: string) {
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    if (profileError) throw profileError;
    if (!profile) return null;

    const targetTable = ROLE_TABLE_MAP[profile.role];
    if (!targetTable) {
        return { ...profile, roleDetails: null };
    }

    const { data: extraDetails, error: extraError } = await supabase
        .from(targetTable)
        .select('*')
        .eq('id', userId)
        .single();

    if (extraError && extraError.code !== 'PGRST116') throw extraError;

    return {
        ...profile,
        roleDetails: extraDetails || null
    };
}