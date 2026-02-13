import type { LinkList } from '@nrdy-marketing-engine/internal-links';
import type { CmsResult } from '@nrdy-marketing-engine/nsp';
import type { LocaleDirectoryResult } from '../../../types/locale-directory-result';
import type { SubjectDirectoryResult } from '../../../types/subject-directory-result';
import type { TutorGalleryResult } from '../../../types/tutor-gallery-result';

import { headers } from 'next/headers';
import getRequestNspModelSlug from '../../../helpers/get-request-nsp-model-slug';
import fetchLocale from './fetch-locale';
import fetchNspGalleryPage from './fetch-nsp-gallery-page';
import fetchSessionReviews, { SessionReviewData } from './fetch-session-reviews';
import fetchSubject from './fetch-subject';
import fetchSubjectLinkBlocks from './fetch-subject-link-blocks';
import fetchSubjectLinkPack from './fetch-subject-link-pack';
import fetchTutorGallery, { SUBJECT_GALLERY_PAGE_SIZE } from './fetch-tutor-gallery';

export { SUBJECT_GALLERY_PAGE_SIZE };

export type PageDataReturnType = {
  cms: CmsResult;
  linkList: LinkList;
  localeData: LocaleDirectoryResult | null;
  sessionReviews: SessionReviewData[];
  subjectData: SubjectDirectoryResult | null;
  tutorGallery?: TutorGalleryResult;
};

interface Props {
  countryCode?: string;
  locale?: string;
  subject: string;
}

export default async function fetchPageData({
  locale,
  subject,
}: Props): Promise<PageDataReturnType> {
  const page = parseInt(headers().get('x-nme-param-page') || '1');
  const [, slug] = getRequestNspModelSlug();

  const [subjectData, localeData] = await Promise.all([
    fetchSubject(subject),
    fetchLocale({ locale }),
  ]);

  const [linkPack, linkBlocks, tutorGallery, cmsResult, sessionReviews] = await Promise.all([
    slug === 'intl-light' || locale ? { links: [] } : fetchSubjectLinkPack(subject),
    fetchSubjectLinkBlocks({ locale, locale_id: localeData?.id, subject }),
    fetchTutorGallery({
      country_code: locale,
      locale_id: localeData?.suburb_id || localeData?.id,
      page,
      subject,
    }),
    fetchNspGalleryPage({ locale, slug, subject }),
    fetchSessionReviews(subject),
  ]);

  const cms = {
    ...cmsResult,
    subject: tutorGallery
      ? {
          display_name: tutorGallery.subject_display_name,
          short_name: subject,
        }
      : undefined,
  };

  const linkList = {
    ...linkBlocks,
    international_ls_tutoring_title: linkBlocks.international_ls_tutoring_links?.length
      ? 'Top International Cities for Tutoring'
      : '',
    related_tutoring_subject_links: linkPack.links,
    related_tutoring_subject_title: linkPack.links?.length ? 'Related Tutoring Subjects' : '',
    subject_title: linkBlocks.subject_links?.length ? 'Subjects Near Me' : '',
  };

  return {
    cms,
    linkList,
    localeData,
    sessionReviews,
    subjectData,
    tutorGallery,
  };
}
