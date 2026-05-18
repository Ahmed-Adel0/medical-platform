import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/'

    if (code) {
        const cookieStore = cookies()

        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    async get(name: string) {
                        const store = await cookieStore
                        return store.get(name)?.value
                    },
                    async set(name: string, value: string, options: any) {
                        const store = await cookieStore
                        store.set({ name, value, ...options })
                    },
                    async remove(name: string, options: any) {
                        const store = await cookieStore
                        store.set({ name, value: '', ...options })
                    },
                },
            }
        )

        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!error) {
            return NextResponse.redirect(`${origin}${next}`)
        }

        console.error("Auth Code Exchange Error:", error)
    }

    return NextResponse.redirect(`${origin}/login`)
}