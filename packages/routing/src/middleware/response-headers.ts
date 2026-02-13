import { NextRequest } from 'next/server';

const NO_CACHE_PATHS = /(quote)|(checkout)|(signup)|(membership)/g;

/**
 * Sets any response headers that we want to make available to the browser, or
 * to services like Cheetah which may be inspecting the response headers for caching.
 */
function responseHeaders(_request: NextRequest, headers: Headers): HeadersInit {
  const outputHeaders = {
    'x-nsp-slug': headers.get('x-nsp-slug'),
  };
  if (_request.nextUrl.href.match(NO_CACHE_PATHS)) {
    outputHeaders['Cache-Control'] = 'private, no-cache, no-store, max-age=0, must-revalidate';
  }
  return outputHeaders;
}

export default responseHeaders;
