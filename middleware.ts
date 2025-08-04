import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const { data: { session } } = await supabase.auth.getSession();
  const { pathname } = req.nextUrl;

  // 🔒 Redirect unauthenticated users away from protected routes
  if (pathname.startsWith('/dashboard') && !session) {
    const loginUrl = new URL('/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  // 🚪 Redirect logged-in users away from login/signup pages
  if ((pathname.startsWith('/login') || pathname.startsWith('/signup')) && session) {
    const dashboardUrl = new URL('/dashboard', req.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return res;
}

// ✅ Applies to all routes except API/static/image
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
