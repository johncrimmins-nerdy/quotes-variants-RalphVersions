import type { LinkPackResult } from '@nrdy-marketing-engine/organic/app/types/link-pack-result';

import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';

const path = '/v1/seo-read/link-pack';
const fetchSubjectLinkPack = async (subject: string) =>
  apiFetch<LinkPackResult>(`${path}/?slug=%2F${subject}-tutors`).catch(() => ({ links: [] }));

export default fetchSubjectLinkPack;
