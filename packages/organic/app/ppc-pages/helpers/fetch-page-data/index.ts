import { CmsResult } from '@nrdy-marketing-engine/nsp';
import fetchLocale from '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-locale';
import fetchSubject from '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { headers } from 'next/headers';
import type { LocaleDirectoryResult } from '../../../types/locale-directory-result';
import type { SubjectDirectoryResult } from '../../../types/subject-directory-result';

export type PageDataReturnType = {
  localeData: LocaleDirectoryResult | null;
  ppcPageNmeData: CmsResult;
  subjectData: SubjectDirectoryResult | null;
};

export default async function fetchPageData(): Promise<PageDataReturnType> {
  const subjectName = headers().get('x-nme-route-subject');
  const [subjectData, localeData, ppcPageNmeData] = await Promise.all([
    fetchSubject(subjectName),
    fetchLocale(),
    nmePageFetch().catch(() => ({})),
  ]);

  return {
    localeData,
    ppcPageNmeData,
    subjectData,
  };
}
