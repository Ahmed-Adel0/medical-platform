'use client'

import fetchPatientService from '@/lib/services/users/patients/fetch-patient.service'
import { useQuery } from '@tanstack/react-query'

export default function usePatients() {
    const {
        data,
        error,
        isLoading,
        isFetching,
        refetch
    } = useQuery({
        queryKey: ['patients'],
        queryFn: () => fetchPatientService(),
        staleTime: 1000 * 60 * 5,
        retry: 2,
    })

    return {
        patients: data ?? [],
        error,
        isLoading,
        isFetching,
        refetch
    }
}