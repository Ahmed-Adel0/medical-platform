'use client'

import { toast } from "sonner"
import { registerPayload } from "../schema/register.schema"
import { supabaseBrowser } from "@/lib/api/client"
import { useMutation } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/navigation"

// error translator
const mapAuthResponseToKey = (statusOrMessage: string, isSuccess = false): string => {
    if (isSuccess) {
        return 'success.account_created';
    }

    const msg = statusOrMessage.toLowerCase();

    if (msg.includes('user already exists') || msg.includes('already registered')) {
        return 'errors.email_taken';
    }
    if (msg.includes('network') || msg.includes('fetch')) {
        return 'errors.network_error';
    }

    return 'errors.generic_register_error';
};

function useRegister() {
    const router = useRouter()
    const t = useTranslations("auth.register")

    // done
    const signUpWithPassword = useMutation({
        mutationFn: async (data: registerPayload) => {

            // auth.users
            const { data: authData, error: authError } = await supabaseBrowser.auth.signUp({
                email: data.email,
                password: data.password,
                options: {
                    data: {
                        full_name: data.fullName,
                        phone: data.phone,
                    },
                },
            });

            if (authError) throw authError;

            const userId = authData.user?.id;
            if (!userId) throw new Error('Failed to retrieve user ID.');

            // trigger
            const { error: profileError } = await supabaseBrowser
                .from('profiles')
                .insert([
                    {
                        id: userId,
                        username: data.email.split('@')[0],
                        email: data.email,
                        role: data.role || 'PATIENT',
                        status: 'ACTIVE',
                    },
                ]);

            if (profileError) throw profileError;

            if (data.role === 'DOCTOR') {
                const { error: doctorError } = await supabaseBrowser
                    .from('doctors')
                    .insert([
                        {
                            id: userId,
                            specialty: 'General',
                            license_number: 'PENDING_' + userId.slice(0, 5),
                            experience_years: 0,
                        },
                    ]);

                if (doctorError) throw doctorError;
            } else {
                const { error: patientError } = await supabaseBrowser
                    .from('patients')
                    .insert([
                        {
                            id: userId,
                            date_of_birth: new Date().toISOString().split('T')[0],
                        },
                    ]);

                if (patientError) throw patientError;
            }
            return authData;
        },

        onSuccess: () => {
            const successKey = mapAuthResponseToKey('', true);
            toast.success(t(successKey as any));
            router.push('/login');
        },

        onError: (error: any) => {
            // console.error("ERROR:", error)
            const translationKey = mapAuthResponseToKey(error?.message);
            toast.error(t(translationKey as any));
        },
    });

    const signUpWithProvider = async (providerName: string) => {
    }

    return {
        signUpWithProvider,
        signUpWithPassword: signUpWithPassword.mutate,
        isLoading: signUpWithPassword.isPending,
        isError: signUpWithPassword.isError,
        errorMessage: signUpWithPassword.error
            ? t(mapAuthResponseToKey(signUpWithPassword.error.message) as any)
            : null,
    }
}

export default useRegister