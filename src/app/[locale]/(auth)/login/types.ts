// ------------- useLogin -------------- //

type AuthStatus = 'idle' | 'loading' | 'success' | 'error'

export type AuthState = {
    status: AuthStatus
    message: string
}