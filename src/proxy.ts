import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/navigation';
import { updateSession } from './lib/middleware';
import type { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware(routing);

export async function proxy(request: NextRequest) {
  // 1. Refresh supabase session / handle auth cookies
  const supabaseResponse = await updateSession(request);

  // If updateSession returned a redirect (e.g. to /auth/login), honour it
  if (supabaseResponse.status !== 200) {
    return supabaseResponse;
  }

  // 2. Run next-intl locale routing on top
  const intlResponse = intlMiddleware(request);

  // Copy supabase auth cookies into the intl response so the session
  // is never lost when next-intl rewrites the URL
  supabaseResponse.cookies.getAll().forEach(({ name, value }) => {
    intlResponse.cookies.set(name, value);
  });

  return intlResponse;
}

export const config = {
  matcher: ['/', '/(ar|en)/:path*'],
};
