'use client'

import { supabaseBrowser } from '@/lib/api/client'
import { useQuery } from '@tanstack/react-query'

const ROLE_TABLE_MAP: Record<string, string> = {
    'DOCTOR': 'doctors',
    'CLIENT': 'patients',
    'ADMIN': 'admins',
};

function useUser() {

    const { data: authUser, isLoading: isAuthLoading } = useQuery({
        queryKey: ['auth-user-session'],
        queryFn: async () => {
            const { data, error } = await supabaseBrowser.auth.getUser();
            if (error) throw error;
            return data.user;
        },
        staleTime: 1000 * 60 * 10,
    });

    const userId = authUser?.id;

    const profileQuery = useQuery({
        queryKey: ['user-profile', userId],
        queryFn: async () => {
            if (!userId) return null;

            const { data: profile, error: profileError } = await supabaseBrowser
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

            const { data: extraDetails, error: extraError } = await supabaseBrowser
                .from(targetTable)
                .select('*')
                .eq('id', userId)
                .single();

            if (extraError && extraError.code !== 'PGRST116') throw extraError;

            return {
                ...profile,
                roleDetails: extraDetails || null
            };
        },
        enabled: !!userId,
        staleTime: 1000 * 60 * 5,
    });

    return {
        user: profileQuery.data, //-> user data
        isLoading: isAuthLoading || profileQuery.isLoading, //-> status
        isError: profileQuery.isError, //-> status
        error: profileQuery.error, //-> message
        refetch: profileQuery.refetch
    };
}

export default useUser;