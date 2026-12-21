import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Internal pages (price book, admin dashboard) are behind HTTP Basic Auth.
// The password lives only on the server (PRIVATE_PAGES_PASSWORD). If it is not set,
// the pages stay locked instead of opening to everyone.
const REALM = 'Luxe Beauty Lounge (private)';

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function passwordFrom(request: NextRequest): string | null {
  const header = request.headers.get('authorization');
  if (!header?.startsWith('Basic ')) return null;
  try {
    const decoded = atob(header.slice(6));
    const colon = decoded.indexOf(':');
    return colon === -1 ? null : decoded.slice(colon + 1);
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const expected = process.env.PRIVATE_PAGES_PASSWORD;
  const given = passwordFrom(request);

  if (expected && given !== null && safeEqual(given, expected)) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}

export const config = {
  matcher: ['/price-book/:path*', '/admin/:path*'],
};
