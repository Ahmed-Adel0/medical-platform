import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/navigation';

// ─── intl middleware instance ────────────────────────────────────────────────
const intlMiddleware = createIntlMiddleware(routing);

// ─── Route definitions ───────────────────────────────────────────────────────
/** Accessible only when NOT authenticated */
const AUTH_ROUTES = ['/login', '/register', '/forgot-password'];

/** Requires authentication — any role */
const PROTECTED_ROUTES = ['/dashboard'];

/** Only PATIENT can access this prefix */
const PATIENT_DASHBOARD = '/dashboard/p';

/** Only ADMIN / RECEPTIONIST / DOCTOR can access this prefix */
const STAFF_DASHBOARD = '/dashboard/r';

// ─── Helpers ─────────────────────────────────────────────────────────────────
function stripLocale(pathname: string, locales: readonly string[]): string {
    for (const locale of locales) {
        if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
            return pathname.slice(locale.length + 1) || '/';
        }
    }
    return pathname;
}

function matchesAny(path: string, patterns: string[]): boolean {
    return patterns.some((p) => path === p || path.startsWith(`${p}/`));
}

// ─── Main Proxy Middleware ────────────────────────────────────────────────────
export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const locales = routing.locales as readonly string[];
    const defaultLocale = routing.defaultLocale;

    // Strip locale prefix to get the "clean" path for route matching
    const cleanPath = stripLocale(pathname, locales);

    // ── 1. Let Next.js static files / API routes pass through immediately ──────
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/auth') ||
        pathname.includes('.')
    ) {
        return NextResponse.next();
    }

    // ── 2. Initialize Supabase Client with Next.js 16 compatible response ─────
    let response = NextResponse.next({ request });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) =>
                        request.cookies.set(name, value)
                    );
                    response = NextResponse.next({ request });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        response.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    // ── 3. Securely fetch user session from Supabase ─────────────────────────
    const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    const isAuthenticated = !userError && !!user;
    const locale = locales.find((l) => pathname.startsWith(`/${l}`)) ?? defaultLocale;

    // ── 4. Authenticated user hitting auth pages → redirect to home ───────────
    if (isAuthenticated && matchesAny(cleanPath, AUTH_ROUTES)) {
        return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }

    // ── 5. Unauthenticated user hitting protected pages → redirect to login ────
    if (!isAuthenticated && matchesAny(cleanPath, PROTECTED_ROUTES)) {
        const loginUrl = new URL(`/${locale}/login`, request.url);
        loginUrl.searchParams.set('next', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // ── 6. Role-based dashboard guard ─────────────────────────────────────────
    if (isAuthenticated && matchesAny(cleanPath, PROTECTED_ROUTES)) {
        // Fetch the user's role from profiles table
        const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user!.id)
            .single();

        // If we can't read the role, sign out and bounce to login (safe default)
        if (profileError || !profile?.role) {
            await supabase.auth.signOut();
            return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
        }

        const role = profile.role as string;
        const isPatient = role === 'PATIENT';
        const isStaff = role === 'ADMIN' || role === 'RECEPTIONIST' || role === 'DOCTOR';

        // PATIENT trying to access staff/doctor dashboard
        if (isPatient && matchesAny(cleanPath, [STAFF_DASHBOARD])) {
            return NextResponse.redirect(
                new URL(`/${locale}${PATIENT_DASHBOARD}`, request.url),
            );
        }

        // STAFF / ADMIN / DOCTOR trying to access patient dashboard
        if (isStaff && matchesAny(cleanPath, [PATIENT_DASHBOARD])) {
            return NextResponse.redirect(
                new URL(`/${locale}${STAFF_DASHBOARD}`, request.url),
            );
        }

        // Unknown role → kick to home
        if (!isPatient && !isStaff) {
            return NextResponse.redirect(new URL(`/${locale}`, request.url));
        }
    }

    // ── 7. Run next-intl middleware (locale detection + redirect) ─────────────
    const intlResponse = intlMiddleware(request);

    // Sync any cookies modified or refreshed by Supabase into the intl response
    response.cookies.getAll().forEach((cookie) => {
        intlResponse.cookies.set(cookie.name, cookie.value);
    });

    return intlResponse;
}

// ─── Matcher ─────────────────────────────────────────────────────────────────
export const config = {
    matcher: [
        /*
         * Match everything except:
         * - _next/static  (static files)
         * - _next/image   (image optimisation)
         * - favicon.ico, sitemap.xml, robots.txt
         * - public assets (png, jpg, svg, …)
         */
        '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)',
    ],
};