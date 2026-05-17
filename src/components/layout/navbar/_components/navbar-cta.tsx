'use client'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl';
import React from 'react'

function CTA() {
    const t = useTranslations('auth');

    return (
        <div className="flex items-center gap-2 ms-2 border-s border-border ps-4">
            {/* Auth Buttons */}
            <Button asChild variant="ghost">
                <Link href="/login">{t('login.title')}</Link>
            </Button>
            <button
                className="w-full sm:w-auto px-5 py-2 text-sm bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold shadow-lg shadow-blue-700/30 transition-all hover:opacity-90 animate-cta-pulse"
            >
                <Link href="/register">{t('register.title')}</Link>
            </button>
        </div>
    )
}

export default CTA
