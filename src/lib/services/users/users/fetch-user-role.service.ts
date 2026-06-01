'use server'

import { createClient } from '@/lib/api/server';

export async function fetchUserRole() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        console.error('User is not authenticated');
        return { role: null, error: 'Unauthorized' };
    }

    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (profileError) {
        console.error('Error fetching role:', profileError.message);
        return { role: null, error: profileError.message };
    }

    return {
        role: profile?.role || null,
        error: null
    };
}