import { NextRequest } from 'next/server';

/**
 * These headers are sent to the app for all requests and can be read by server components
 * using next/headers, but they won't be sent out to the client. This allows us to send
 * information about the current request to components without exposing it to the client.
 */
function requestHeaders(request: NextRequest): HeadersInit {
  const url = request.nextUrl;

  const headers = {
    'x-nme-params': url.search.replace(/^\?/, ''),
    'x-nme-path': url.pathname,
    'x-nme-url': url.href,
  };

  // for each query param, set x-nme-param-{name} header
  url.searchParams.forEach((value, name) => {
    headers[`x-nme-param-${name}`] = value;
  });

  return headers;
}

export default requestHeaders;
