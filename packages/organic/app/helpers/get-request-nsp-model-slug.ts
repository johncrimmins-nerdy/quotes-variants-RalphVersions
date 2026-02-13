import { headers } from 'next/headers';

const getRequestNspModelSlug = (): string[] =>
  headers()
    .get('x-nsp-slug')
    ?.split(/\/(.*)/)
    ?.slice(0, 2);

export default getRequestNspModelSlug;
