import { createServerClient } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/navigation';

const intlMiddleware = createMiddleware(routing);

const RECEPTIONIST_ROUTES = ['/dashboard/r'];
const PATIENT_ROUTES = ['/dashboard/p'];

function getCleanPath(pathname: string): string {
  return pathname.replace(/^\/(ar|en)/, '') || '/';
}

function redirectToLogin(pathname: string, request: NextRequest) {
  const loginUrl = new URL(
    pathname.startsWith('/ar') ? '/ar/login' : '/en/login',
    request.url,
  );
  loginUrl.searchParams.set('next', pathname);
  return NextResponse.redirect(loginUrl);
}

export async function middleware(request: NextRequest) {
  // 1. Get the base response from next-intl (handles locales)
  const intlResponse = intlMiddleware(request);

  // 2. Create the Supabase SSR client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // Update request cookies for downstream access
            request.cookies.set({ name, value, ...options });
            // Apply new cookies (e.g. refreshed session) to the response
            intlResponse.cookies.set({ name, value, ...options });
          });
        },
      },
    },
  );

  const pathname = request.nextUrl.pathname;
  const cleanPath = getCleanPath(pathname);

  const isReceptionistRoute = RECEPTIONIST_ROUTES.some((r) =>
    cleanPath.startsWith(r),
  );
  const isPatientRoute = PATIENT_ROUTES.some((r) => cleanPath.startsWith(r));
  const isProtectedRoute = isReceptionistRoute || isPatientRoute;

  // IMPORTANT: ALWAYS call getUser() so that auth session refresh happens automatically via SSR cookies!
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 3. Authorization Checks
  if (isProtectedRoute) {
    if (!user) {
      return redirectToLogin(pathname, request);
    }

    if (isReceptionistRoute) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      const allowedRoles = ['RECEPTIONIST', 'ADMIN'];
      if (!profile || !allowedRoles.includes(profile.role)) {
        const fallback = new URL(
          pathname.startsWith('/ar') ? '/ar/dashboard/p' : '/en/dashboard/p',
          request.url,
        );
        return NextResponse.redirect(fallback);
      }
    }
  }

  // Return the internationalized response, which now also contains any updated auth cookies
  return intlResponse;
}

export const config = {
  // Correct Matcher: Apply to all paths EXCEPT api, static files, images, etc.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
