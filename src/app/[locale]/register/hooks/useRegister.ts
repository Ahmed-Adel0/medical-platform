'use client'
import { useState } from "react"
import { registerPayload } from "../schema/register.schema"
import { toast, Toaster } from "sonner"
import { AuthState } from "../../login/types"

function useRegister() {
    const [state, setState] = useState<AuthState>({
        status: 'idle',
        message: '',
    })

    const isLoading = state.status === 'loading'
    const isSuccess = state.status === 'success'
    const isError = state.status === 'error'

    const signUpWithPassword = async ({
        email,
        password,
    }: registerPayload) => {
        if (!email || !password) {
            toast.error('invalid')
            return
        }
        try {
            setState({
                status: 'loading',
                message: 'Connecting provider...',
            })
            // await providerSignUp(providerName)
            setState({
                status: 'success',
                message: 'Provider login successful',
            })
            toast.success('done')
        } catch (error: any) {
            toast.success('invalid', error)
        }
    }

    const signUpWithProvider = async (providerName: string) => {
        try {
            // await providerLogin(providerName)
        } catch (error: any) {
            toast.success('invalid', error)
        }
    }

    return { signUpWithProvider, signUpWithPassword, isLoading, isSuccess, isError }
}

export default useRegister
