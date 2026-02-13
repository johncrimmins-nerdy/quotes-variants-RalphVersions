import { headers } from 'next/headers';
import Interpolation from './interpolation';

/**
 * Generates an interpolation instance that can be used in Server Components,
 * with the most basic set of variables that are available to the server.
 */
export default function serverSideInterpolation(extraArgs = {}) {
  const h = headers();
  return new Interpolation({
    locale: h.get('x-nme-route-locale'),
    path: h.get('x-nme-path'),
    slug: h.get('x-nsp-slug'),
    subject: h.get('x-nme-route-subject'),
    ...extraArgs,
  });
}
