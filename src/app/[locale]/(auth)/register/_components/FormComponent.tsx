'use client'

import {
    FormControl,
    FormField,
    FormItem,
    FormLabel
} from '@/components/ui/form'

import { Input } from '@/components/ui/input'
import type { Control } from 'react-hook-form'
import { registerPayload } from '../schema/register.schema'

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
                    <FormLabel className='text-muted-foreground font-medium text-sm'>
                        {label}
                    </FormLabel>

                    <FormControl>
                        <Input
                            {...field}
                            type={type}
                            placeholder={placeholder}
                            className="h-11 bg-background border-border/70 focus-visible:ring-primary/30 focus-visible:border-primary transition-all"
                        />
                    </FormControl>

                    {error && (
                        <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                            <span className="inline-block w-1 h-1 rounded-full bg-destructive" />
                            {getError(error)}
                        </p>
                    )}

                </FormItem>
            )}
        />
    )
}