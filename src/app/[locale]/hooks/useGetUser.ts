'use client'

import { supabaseBrowser } from '@/lib/api/client'
import { useQuery } from '@tanstack/react-query'
import { fetchUserProfile } from '@/lib/services/users/users/fetch-user.service'

function useUser(initialUser?: any) {

    const { data: authUser, isLoading: isAuthLoading } = useQuery({
        queryKey: ['auth-user-session'],
        queryFn: async () => {
            const { data, error } = await supabaseBrowser.auth.getUser();
            if (error) throw error;
            return data.user;
        },
        staleTime: 1000 * 60 * 10,
        initialData: initialUser === null ? null : (initialUser ? (initialUser as any) : undefined),
    });

    const userId = authUser?.id;

    const profileQuery = useQuery({
        queryKey: ['user-profile', userId],
        queryFn: () => userId ? fetchUserProfile(supabaseBrowser, userId) : null,
        enabled: !!userId,
        staleTime: 1000 * 60 * 5,
        initialData: initialUser && userId === initialUser.id ? initialUser : undefined,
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