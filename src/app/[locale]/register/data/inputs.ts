import { registerPayload } from '../schema/register.schema'

type FieldName = keyof registerPayload

export const registerFields = (t: any): {
    name: FieldName
    type: string
    label: string
    placeholder: string
    col: 'full' | 'half'
}[] => [
        {
            name: 'fullName',
            type: 'text',
            label: t('fullName'),
            placeholder: t('placeholders.fullName'),
            col: 'half',
        },
        {
            name: 'phone',
            type: 'text',
            label: t('phone'),
            placeholder: t('placeholders.phone'),
            col: 'half',
        },
        {
            name: 'email',
            type: 'email',
            label: t('email'),
            placeholder: t('placeholders.email'),
            col: 'full',
        },
        {
            name: 'password',
            type: 'password',
            label: t('password'),
            placeholder: t('placeholders.password'),
            col: 'full',
        },
        {
            name: 'confirmPassword',
            type: 'password',
            label: t('confirmPassword'),
            placeholder: t('placeholders.confirmPassword'),
            col: 'full',
        },
    ]