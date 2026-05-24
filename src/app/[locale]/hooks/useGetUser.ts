'use client'

import { supabaseBrowser } from '@/lib/api/client'
import { useQuery } from '@tanstack/react-query'
import { fetchUserProfile } from '@/lib/services/users/fetch-user.service'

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
        queryFn: () => userId ? fetchUserProfile(supabaseBrowser, userId) : null,
        enabled: !!userId,
        staleTime: 1000 * 60 * 5,
    });

    return {
        user: profileQuery.data,
        isLoading: isAuthLoading || profileQuery.isLoading,
        isError: profileQuery.isError,
        error: profileQuery.error,
        refetch: profileQuery.refetch
    };
}

export default useUser;