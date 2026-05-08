'use client'

import {
    FormControl,
    FormField,
    FormItem,
    FormLabel
} from '@/components/ui/form'

import { Input } from '@/components/ui/input'
import { registerPayload } from '@/app/[locale]/register/schema/register.schema'

import type { Control } from 'react-hook-form'

type Props = {
    control: Control<registerPayload>
    name: keyof registerPayload
    label: string
    type?: string
    placeholder?: string
    error?: string
    getError: (msg?: string) => string
}

export default function FormComponent({
    control,
    name,
    label,
    type = 'text',
    placeholder,
    error,
    getError,
}: Props) {
    return (
        <FormField
            control={control}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <FormLabel className='text-foreground'>
                        {label}
                    </FormLabel>

                    <FormControl>
                        <Input
                            {...field}
                            type={type}
                            placeholder={placeholder}
                        />
                    </FormControl>

                    {error && (
                        <p className="text-red-500 text-sm">
                            {getError(error)}
                        </p>
                    )}

                </FormItem>
            )}
        />
    )
}