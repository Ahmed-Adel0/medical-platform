'use client'
import { useState } from "react"
import { toast } from "sonner"
import { registerPayload } from "../schema/register.schema"
import { AuthState } from "../../login/types"

function useRegister() {
    const [state, setState] = useState<AuthState>({
        status: 'idle',
        message: '',
    })

    const isLoading = state.status === 'loading'
    const isSuccess = state.status === 'success'
    const isError = state.status === 'error'

    const signUpWithPassword = async (data: registerPayload) => {
        try {
            setState({
                status: 'loading',
                message: 'Creating account...',
            })
            // API call here
            // await api.register(data)

            setState({
                status: 'success',
                message: 'Account created successfully',
            })

            toast.success('Account created successfully')

        } catch (error: any) {
            setState({
                status: 'error',
                message: error?.message || 'Something went wrong',
            })
        }
    }

    const signUpWithProvider = async (providerName: string) => {
        try {
            setState({
                status: 'loading',
                message: 'Redirecting...',
            })

            // await providerLogin(providerName)

        } catch (error: any) {
            setState({
                status: 'error',
                message: error?.message || 'Something went wrong',
            })
        }
    }

    return {
        signUpWithProvider,
        signUpWithPassword,
        isLoading,
        isSuccess,
        isError,
        state,
    }
}

export default useRegister