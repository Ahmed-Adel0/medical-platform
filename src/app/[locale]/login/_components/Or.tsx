import { useTranslations } from 'next-intl'
import React from 'react'

function Or() {

    const t = useTranslations('auth.login')

    return (
        <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">{t('or')}</span>
            <div className="flex-grow border-t border-gray-300"></div>
        </div>
    )
}

export default Or