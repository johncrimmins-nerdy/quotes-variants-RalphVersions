import { apiFetch } from '@nrdy-marketing-engine/api-fetch';

const getSeoData = (slug: string) => apiFetch(`/v1/seo-read/route-lookup/lookup?slug=${slug}`);

export default getSeoData;
