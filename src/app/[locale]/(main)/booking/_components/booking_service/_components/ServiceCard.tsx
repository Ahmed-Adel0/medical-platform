'use client'

import { FormLabel } from '@/components/ui/form'
import { CheckCircle2 } from 'lucide-react'

interface MedicalService {
    id: string;
    name_ar: string;
    name_en: string;
    price: number;
    category?: string;
    [key: string]: any;
}

interface ServiceCardProps {
    service: MedicalService
    isChecked: boolean
    onSelect: (id: string) => void
}

export function ServiceCard({ service, isChecked, onSelect }: ServiceCardProps) {
    return (
        <div
            onClick={() => onSelect(service.id)}
            className={`flex items-center gap-3 border rounded-xl p-4 leading-none cursor-pointer transition-all duration-200 ${isChecked
                ? 'border-primary/60 bg-primary/5 shadow-sm shadow-primary/10'
                : 'border-border/60 hover:border-primary/30 hover:bg-muted/40'
                }`}
        >
            <FormLabel className="font-medium cursor-pointer leading-none flex-1 flex items-center gap-2 m-0">
                {isChecked && <CheckCircle2 size={14} className="text-primary shrink-0" />}
                {service.name_ar}
            </FormLabel>
            <span className="text-xs font-semibold text-muted-foreground">
                {service.price} ج.م
            </span>
        </div>
    )
}