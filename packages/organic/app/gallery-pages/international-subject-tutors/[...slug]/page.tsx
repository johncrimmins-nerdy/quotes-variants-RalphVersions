import FormWithContext from '@nrdy-marketing-engine/form-wizard/src/form-with-context';
import { CmsResult } from '@nrdy-marketing-engine/nsp';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';
import AbTestCookieSetter from '@nrdy-marketing-engine/organic/app/ab-testing/ab-test-cookie-setter';
import getSeoData from '@nrdy-marketing-engine/organic/app/components/seo-split-data/seo-data-fetch/get-seo-data';
import { LOCALE_TO_PHONE_NUMBER } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import PressBar from '@nrdy-marketing-engine/press-bar/src/press-bar';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import ComponentGroup from '../../../component-group';
import DatoPlugins from '../../../components/dato-plugins';
import SeoSplitTestDataPusher from '../../../components/seo-split-data';
import { SubjectDirectoryResult } from '../../../types/subject-directory-result';
import { TutorGalleryResult } from '../../../types/tutor-gallery-result';
import BreadcrumbsBox from '../../components/breadcrumbs-box';
import generateGalleryMetadata from '../../generate-gallery-metadata';
import { buildBreadcrumbsArray } from '../../helpers/breadcrumbs/breadcrumbs-helper';
import fetchPageData, { SUBJECT_GALLERY_PAGE_SIZE } from '../../helpers/fetch-page-data';
import noTutors from '../../helpers/no-tutors';
import snakeCaseToTitlizedString from '../../helpers/snakecase-to-titlized-string';
import LazyDynamicPageContent from './lazy-dynamic-page-content';

interface PageProps {
  params?: { [key: string]: string | string[] | undefined };
  searchParams?: { [key: string]: string | string[] | undefined };
}

export const generateMetadata = () => generateGalleryMetadata();

const computeTotalPages = (tutorGallery: TutorGalleryResult) => {
  if (noTutors(tutorGallery)) return 0;
  return Math.ceil(tutorGallery?.tutor_ids_total / SUBJECT_GALLERY_PAGE_SIZE);
};

const redirectToIndex = (
  subjectData: SubjectDirectoryResult,
  cms: CmsResult,
  tutorGallery: TutorGalleryResult
) => {
  const noSubject = !subjectData?.display_name;
  const notPublished = !subjectData?.publish_tutoring_page;
  const noCmsContent = !cms.mceContent?.subjectBody && !cms.mceContent?.seoFooter;
  const noContent = noCmsContent && noTutors(tutorGallery);
  return noSubject || notPublished || noContent;
};

const redirectToFirstPage = (page: number, tutorGallery: TutorGalleryResult) => {
  const totalPages = computeTotalPages(tutorGallery);
  return page > totalPages;
};

export default async function Page({ searchParams = {}, params = {} }: PageProps = {}) {
  const [locale, subject] = params?.slug || [];
  const currentPage = parseInt(String(searchParams.page)) || 1;
  const { cms, subjectData, tutorGallery, localeData, linkList } = await fetchPageData({
    locale,
    subject,
  });

  const currentPath = headers().get('x-nme-path');
  const intlLocale = headers().get('x-nme-route-intl');
  const seoSplitData = await getSeoData(currentPath);

  if (redirectToIndex(subjectData, cms, tutorGallery)) return redirect('/tutors');
  if (redirectToFirstPage(currentPage, tutorGallery)) return redirect(headers().get('x-nme-path'));

  // handle redirect for missing gallery
  if (!tutorGallery?.subject_display_name) return redirect('/tutors');

  const nspData = new NspDataWrapper(cms);
  const { nmePage } = nspData?.nspData;
  const plainTextCity = locale ? snakeCaseToTitlizedString(locale.split('-')[0]) : '';
  const totalPages = computeTotalPages(tutorGallery);
  const leadForm = nspData?.leadForm;
  const phoneNumber =
    LOCALE_TO_PHONE_NUMBER[intlLocale] || cookies().get('sticky_phone_number_')?.value;

  const lazyDynamicPageContentProps = {
    cms,
    currentPage,
    gridContainerProps: nspData.page.body[2],
    linkList,
    locale,
    localeId: localeData.id,
    phoneNumber,
    searchParams,
    subject: tutorGallery?.subject_display_name,
    totalPages,
    tutorGallery,
  };

  const breadcrumbsArray = buildBreadcrumbsArray(
    currentPath,
    tutorGallery,
    subject,
    locale,
    plainTextCity
  );

  return (
    <NspProvider locale={{ in_city_state: `in ${localeData.display}:` }} value={cms}>
      <SeoSplitTestDataPusher data={seoSplitData} />
      <AbTestCookieSetter nspData={nspData.nspData} />
      <DatoPlugins data={nmePage?.plugins} />
      <BreadcrumbsBox breadCrumbItems={breadcrumbsArray} />
      <ComponentGroup>
        {leadForm?.steps && (
          <FormWithContext leadForm={leadForm} showLeadImage steps={leadForm.steps} />
        )}
        <PressBar {...nspData.page.body[1]} />
      </ComponentGroup>

      <LazyDynamicPageContent {...lazyDynamicPageContentProps} />
    </NspProvider>
  );
}
