'use client'
import { toast } from "sonner"
import { LoginPayload } from "../schemas/login.schema"
import { supabaseBrowser } from "@/lib/api/client"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

const mapLoginResponseToKey = (statusOrMessage: string, isSuccess = false): string => {
    if (isSuccess) {
        return 'success.logged_in';
    }
    const msg = statusOrMessage.toLowerCase();

    if (msg.includes('invalid login credentials') || msg.includes('invalid email or password')) {
        return 'errors.invalid_credentials';
    }
    if (msg.includes('email_not_confirmed') || msg.includes('confirm your email')) {
        return 'errors.email_not_confirmed';
    }
    if (msg.includes('network') || msg.includes('fetch')) {
        return 'errors.network_error';
    }

    return 'errors.generic_login_error';
};

function useLogin() {
    const router = useRouter()
    const t = useTranslations("auth.login")

    const signInWithPassword = useMutation({
        mutationFn: async ({ email, password }: LoginPayload) => {
            const { data, error } = await supabaseBrowser.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            const successKey = mapLoginResponseToKey('', true);
            toast.success(t(successKey as any));

            router.push('/');
            router.refresh();
        },
        onError: (error: any) => {
            // console.error("Supabase Login Error:", error);
            const translationKey = mapLoginResponseToKey(error?.message || '');
            toast.error(t(translationKey as any));
        },
    });

    const signInWithProvider = useMutation({
        // mutationFn: async () => {
        //     const { data, error } = await supabaseBrowser.auth.signInWithOAuth({
        //         provider: 'google',
        //         options: {
        //             redirectTo: `${window.location.origin}/auth/callback`,
        //             queryParams: {
        //                 access_type: 'offline',
        //                 prompt: 'select_account',
        //             },
        //         },
        //     });

        //     if (error) throw error;
        //     return data;
        // },
        // onError: (error: any) => {
        //     console.error("Google Auth Error:", error);
        //     toast.error(t('errors.generic_login_error' as any));
        // },
    })

    const signOut = useMutation({
        mutationFn: async () => {
            const { error } = await supabaseBrowser.auth.signOut();
            if (error) throw error;
        },
        onSuccess: () => {
            toast.success(t('success.logged_out' as any));
            router.push('/');
            router.refresh();
        },
        onError: (error: any) => {
            console.error("Logout Error:", error);
            toast.error(t('errors.generic_logout_error' as any));
        }
    });

    return {
        signInWithPassword: signInWithPassword.mutate,
        signOut: signOut.mutate,
        signInWithProvider: signInWithProvider.mutate,

        isLoading: signInWithPassword.isPending || signInWithProvider.isPending,
        isSuccess: signInWithPassword.isSuccess,
        isError: signInWithPassword.isError,

        errorMessage: signInWithPassword.error
            ? t(mapLoginResponseToKey(signInWithPassword.error.message) as any)
            : null,

        isLoggingOut: signInWithPassword.isPending,
    }
}

export default useLogin