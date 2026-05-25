'use client'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import React from 'react'

function AuthBtns() {

    const t = useTranslations("auth")
    return (
        <div className='flex gap-3'>
            {/* Login Link */}
            <Link
                href="/login"
                className="text-[15px] shrink-0 font-medium text-foreground/75 hover:text-primary transition-colors px-3 py-2"
            >
                {t('login.title')}
            </Link>

            {/* Join Us (Register) CTA Button */}
            <Link
                href="/register"
                className="px-6 py-2.5 text-[15px] shrink-0 font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 flex items-center justify-center"
            >
                {t('register.title')}
            </Link>
        </div>
    )
}

export default AuthBtns
