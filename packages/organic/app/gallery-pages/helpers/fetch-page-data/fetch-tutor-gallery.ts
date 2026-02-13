import type { TutorGalleryResult } from '@nrdy-marketing-engine/organic/app/types/tutor-gallery-result';

import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';

const path = '/vtwa/v1/tutor_galleries/lookup';

export const SUBJECT_GALLERY_PAGE_SIZE = 20;

interface Params {
  country_code?: string;
  locale_id?: number;
  page?: number;
  subject?: string;
}

const fetchTutorGallery = async (params: Params): Promise<TutorGalleryResult> =>
  apiFetch<{ data: TutorGalleryResult }>(
    `${path}?${Object.entries(params)
      .filter(([, value]) => value != null && value !== undefined)
      .map(([key, value]) => `${key}=${value}`)
      .join('&')}&per_page=${SUBJECT_GALLERY_PAGE_SIZE}`
  )
    .then((res) => res.data)
    .catch(() => null);

export default fetchTutorGallery;
