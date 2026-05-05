import { useTranslations } from 'next-intl'
import React from 'react'

function Or() {

    const t = useTranslations('auth.login')

    return (
        <div className="flex items-center my-6 text-sm text-gray-500 
                    before:content-[''] before:flex-1 before:h-px before:bg-gray-300
                    after:content-[''] after:flex-1 after:h-px after:bg-gray-300">
            <span className="px-4">{t('or')}</span>
        </div>
    )
}

export default Or