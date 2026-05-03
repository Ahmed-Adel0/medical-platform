'use client'
import React, { useState } from 'react'
import { LoginPayload, LoginSchema } from './schema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'

function page() {

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginPayload>({ resolver: zodResolver(LoginSchema) })
    const router = useRouter()
    const onSubmit = async (data: LoginPayload) => {
        console.log(data)
        //-> calling Api
    }

    return (
        <main className='flex justify-center items-center min-h-screen'>
            <section className="w-full max-w-sm mx-auto flex flex-col justify-center">
                <div className="space-y-5">

                    <h1 className="text-center text-2xl font-semibold">
                        Login
                    </h1>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                        {/* Email */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Email</label>
                            <Input
                                {...register('email')}
                                type="email"
                                placeholder="Enter your email"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Password</label>
                            <Input
                                {...register('password')}
                                type="password"
                                placeholder="Enter your password"
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Button */}
                        <Button className="w-full mt-2" disabled={isSubmitting}>
                            {isSubmitting ? 'Loading...' : 'Login'}
                        </Button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-sm text-gray-600">
                        Don’t have an account?{' '}
                        <span
                            onClick={() => router.push('/register')}
                            className="text-blue-600 cursor-pointer hover:underline"
                        >
                            SignUp
                        </span>
                    </p>

                </div>
            </section>
        </main>
    )
}

export default page
