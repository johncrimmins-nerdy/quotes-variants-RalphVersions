import { NextRequest } from 'next/server';
import ROUTES from './routes';

const REGEX_GROUP = /\$(\w+)/g; // e.g. $1 or $slug

const replaceMatches = (match: RegExpMatchArray) => (_, m: string) =>
  m.match(/^\d+$/) ? match[parseInt(m)] : match.groups[m];

/**
 * Responsible for all rewrite-routing within Nextjs, and allows us to define custom
 * headers to be sent to the app for specific routes, such as NSP slug.
 */
function router(request: NextRequest): HeadersInit {
  const url = new URL(request.nextUrl);

  for (const [name, route] of Object.entries(ROUTES)) {
    const match = url.pathname.match(route.match);
    if (!match) continue;

    // you can explicitly define the nsp slug, or use the "slug" match group from the path
    const nspSlug =
      route.nspSlug?.replace(REGEX_GROUP, replaceMatches(match)) || match.groups?.slug;

    const headers = {
      'x-nme-route': name,
      'x-nsp-slug': nspSlug && `${route.nspModel || 'nme_page'}/${nspSlug}`,
    };

    // for each named match group, set x-nme-route-{n} header
    Object.entries(match.groups || {}).forEach(([key, value]) => {
      headers[`x-nme-route-${key}`] = value || '';
    });

    // rewrite if we have defined a rewrite path
    if (route.rewrite) {
      url.pathname = route.rewrite.replace(REGEX_GROUP, replaceMatches(match));
      headers['x-middleware-rewrite'] = url.toString();
    }

    return headers;
  }

  return {};
}

export default router;
