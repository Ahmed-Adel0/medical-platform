'use client'

import useLogin from '@/app/[locale]/(auth)/login/hooks/useLogin'
import { Button } from '@/components/ui/button'
import { Loader2, LogOut } from 'lucide-react'

function SignOutBtn() {
    const { signOut, isLoggingOut } = useLogin()

    return (
        <Button
            variant="destructive"
            className="bg-red-500 hover:bg-red-600 text-white font-medium gap-2 rounded-xl transition-all active:scale-95 disabled:opacity-70 p-5"
            onClick={() => signOut()}
            disabled={isLoggingOut}
        >
            {isLoggingOut ? (
                <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>جاري الخروج...</span>
                </>
            ) : (
                <>
                    <LogOut className="h-4 w-4" />
                    <span>تسجيل الخروج</span>
                </>
            )}
        </Button>
    )
}

export default SignOutBtn