'use client'

import { useState } from 'react'
import { AuthState } from '../types'
import { LoginPayload } from '../schemas/login.schema'
import { toast } from 'sonner'


function useLogin() {
    const [state, setState] = useState<AuthState>({
        status: 'idle',
        message: '',
    })

    const isLoading = state.status === 'loading'
    const isSuccess = state.status === 'success'
    const isError = state.status === 'error'

    const signInWithPassword = async ({
        email,
        password,
    }: LoginPayload) => {
        if (!email || !password) {
            setState({
                status: 'error',
                message: 'Email or password missing',
            })

            return
        }

        try {
            setState({
                status: 'loading',
                message: 'Signing in...',
            })
            // const res = await loginApi({ email, password })
            // dispatch(login(res.data))
            setState({
                status: 'success',
                message: 'Authentication successful',
            })
            toast.success('Logged In')
        } catch (error) {
            const err =
                error instanceof Error
                    ? error.message
                    : 'Something went wrong'

            setState({
                status: 'error',
                message: err,
            })
        }
    }

    const signInWithProvider = async (providerName: string) => {
        try {
            setState({
                status: 'loading',
                message: 'Connecting provider...',
            })

            // await providerLogin(providerName)

            setState({
                status: 'success',
                message: 'Provider login successful',
            })
        } catch (error) {
            const err =
                error instanceof Error
                    ? error.message
                    : 'Provider login failed'

            setState({
                status: 'error',
                message: err,
            })
        }
    }

    const signOut = async () => {
        try {
            setState({
                status: 'loading',
                message: 'Logging out...',
            })

            // await logoutApi()

            // dispatch(logout())

            setState({
                status: 'idle',
                message: '',
            })
        } catch (error) {
            const err =
                error instanceof Error
                    ? error.message
                    : 'Failed to logout'

            setState({
                status: 'error',
                message: err,
            })
        }
    }

    const reset = () => {
        setState({
            status: 'idle',
            message: '',
        })
    }

    return {
        //-> response
        state,
        //-> stats
        isLoading,
        isSuccess,
        isError,
        //-> functions
        signInWithPassword,
        signInWithProvider,
        signOut,
        reset,
    }
}

export default useLogin