import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import router from '../router';
import requestHeaders from './request-headers';
import responseHeaders from './response-headers';

const removeNulls = (headers: HeadersInit) =>
  Object.fromEntries(
    Object.entries(headers).filter(([, value]) => value !== undefined && value !== null)
  );

/**
 * Handles basic middleware functionality for NME, including routing, rewriting, and
 * adding request and response headers.
 */

export default function middleware(request: NextRequest) {
  // step 1: routing/rewriting
  const routerHeaders = router(request);

  // step 2: add extra request headers to send to the app
  const headers = new Headers(
    removeNulls({
      ...Object.fromEntries(request.headers.entries()),
      ...routerHeaders,
      ...requestHeaders(request),
    })
  );

  if (request.nextUrl.pathname === '/nme/logout') {
    if (request.nextUrl.searchParams.has('redirect_to')) {
      const redirectTo = request.nextUrl.searchParams.get('redirect_to');
      const response = NextResponse.redirect(new URL(redirectTo));
      response.cookies.set('vt_authentication_token', '', {
        expires: new Date(0),
        path: '/',
        domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN,
      });
      return response;
    }
  }

  // step 3: perform the actual response
  if (routerHeaders['x-middleware-rewrite']) {
    return NextResponse.rewrite(routerHeaders['x-middleware-rewrite'], {
      headers: removeNulls(responseHeaders(request, headers)),
      request: { ...request, headers },
    });
  }

  return NextResponse.next({
    headers: removeNulls(responseHeaders(request, headers)),
    request: { ...request, headers },
  });
}
