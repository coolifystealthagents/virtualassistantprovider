import { isPruned } from './lib/approved-pruning';
import { NextResponse, type NextRequest } from 'next/server';
export function proxy(request: NextRequest) {
  return isPruned(request.nextUrl.pathname) ? new Response(null, { status: 410 }) : NextResponse.next();
}
export const config = { matcher: ["/blog/:path*", "/research/:path*"] };
