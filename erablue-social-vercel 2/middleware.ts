import { NextRequest, NextResponse } from 'next/server';
export function middleware(req: NextRequest) {
  const user = process.env.DASHBOARD_USERNAME;
  const pass = process.env.DASHBOARD_PASSWORD;
  if (!user || !pass) return new NextResponse('Dashboard access is not configured. Set DASHBOARD_USERNAME and DASHBOARD_PASSWORD in Vercel.', { status: 503 });
  const auth = req.headers.get('authorization');
  if (auth?.startsWith('Basic ')) {
    try {
      const decoded = atob(auth.slice(6));
      const separator = decoded.indexOf(':');
      const suppliedUser = decoded.slice(0, separator);
      const suppliedPass = decoded.slice(separator + 1);
      if (separator >= 0 && suppliedUser === user && suppliedPass === pass) return NextResponse.next();
    } catch {}
  }
  return new NextResponse('Authentication required', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Erablue Marketing Dashboard", charset="UTF-8"' } });
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
