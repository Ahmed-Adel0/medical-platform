'use client'
import React, { useState } from 'react'
import { LoginPayload, LoginSchema } from './schema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'
import GoogleBtn from './components/GoogleBtn'
import useLogin from './hooks/useLogin'
import Or from './components/Or'
import Link from 'next/link'

function page() {

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginPayload>({ resolver: zodResolver(LoginSchema) })

    const { signInWithPassword, signInWithProvider, state, isLoading } = useLogin()

    const onSubmit = async (data: LoginPayload) => {
        console.log(data)
        signInWithPassword(data)
    }

    const handleGoogleLogin = () => {
        console.log('submitted')
        signInWithProvider('google')
    };


    return (
        <main className='flex justify-center items-center min-h-screen'>
            <section className="w-full max-w-sm mx-auto flex flex-col justify-center">
                <div className="space-y-5">

                    <h1 className="text-center text-2xl font-semibold">
                        Login
                    </h1>

                    {state.status === 'error' && (
                        <p className="text-red-500 text-sm text-center">
                            {state.message}
                        </p>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        {/* Email */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="email" className="text-sm text-gray-600">Email</label>
                            <Input
                                autoComplete="email"
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                {...register('email')}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password" className="text-sm text-gray-600">Password</label>
                            <Input
                                id="password"
                                autoComplete="current-password"
                                type="password"
                                placeholder="Enter your password"
                                {...register('password')}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Button */}
                        <Button className="w-full mt-2 cursor-pointer" disabled={isSubmitting || isLoading}>
                            {isSubmitting || isLoading ? 'Loading...' : 'Login'}
                        </Button>
                    </form>
                    <Or />
                    {/* google provider */}
                    <GoogleBtn disabled={isLoading} onClick={handleGoogleLogin} />

                    {/* Footer */}
                    <p className="text-center text-sm text-gray-600">
                        Don’t have an account?{' '}
                        <Link
                            href='/register'
                            className="text-blue-600 cursor-pointer hover:underline"
                        >
                            SignUp
                        </Link>
                    </p>

                </div>
            </section>
        </main>
    )
}

export default page
