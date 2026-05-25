'use client'

import { FormLabel } from '@/components/ui/form'
import { CheckCircle2 } from 'lucide-react'
import { DoctorWithServices } from '@/lib/services/users/doctors/fetch-doctors.service'

interface DoctorCardProps {
    doctor: DoctorWithServices
    isChecked: boolean
    onSelect: (id: string) => void
}

export function DoctorCard({ doctor, isChecked, onSelect }: DoctorCardProps) {
    console.log(doctor)
    return (
        <div
            onClick={() => onSelect(doctor.id)}
            className={`flex flex-col gap-1 border rounded-xl p-4 cursor-pointer transition-all duration-200 ${isChecked
                ? 'border-primary/60 bg-primary/5 shadow-sm shadow-primary/10'
                : 'border-border/60 hover:border-primary/30 hover:bg-muted/40'
                }`}
        >
            <div className="flex items-center justify-between w-full">
                <FormLabel className="font-semibold cursor-pointer leading-none flex items-center gap-2 m-0 text-sm text-foreground">
                    {isChecked && <CheckCircle2 size={14} className="text-primary shrink-0" />}
                    {`Dr. ${doctor?.username}`}
                </FormLabel>
            </div>
            {/* <span className="text-xs text-muted-foreground mr-5">
                التخصص: {doctor.doctorProfile.specialties[0]}
            </span> */}
        </div>
    )
}