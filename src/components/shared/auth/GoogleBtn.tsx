'use client'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

export type GoogleBtnProps = {
    onClick: () => void,
    disabled: boolean
}

function GoogleBtn({ onClick, disabled }: GoogleBtnProps) {
    const t = useTranslations('auth.login')
    return (
        <button
            disabled={disabled}
            onClick={onClick}
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded border border-border bg-background px-4 py-2.5 text-base font-medium text-foreground shadow-md transition-all duration-200 hover:bg-muted/30 hover:shadow-lg cursor-pointer"
        >
            <Image
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google logo"
                width={18}
                height={18}
            />

            <span className='text-foreground'>{t('google')}</span>
        </button>
    )
}

export default GoogleBtn