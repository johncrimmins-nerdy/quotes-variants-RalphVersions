import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';

import FormWithContext from '@nrdy-marketing-engine/form-wizard/src/form-with-context';
import AbTestCookieSetter from '@nrdy-marketing-engine/organic/app/ab-testing/ab-test-cookie-setter';
import getSeoData from '@nrdy-marketing-engine/organic/app/components/seo-split-data/seo-data-fetch/get-seo-data';
import { LOCALE_TO_PHONE_NUMBER } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import PressBar from '@nrdy-marketing-engine/press-bar/src/press-bar';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import ComponentGroup from '../../../component-group';
import DatoPlugins from '../../../components/dato-plugins';
import SeoSplitTestDataPusher from '../../../components/seo-split-data';
import { TutorGalleryResult } from '../../../types/tutor-gallery-result';
import BreadcrumbsBox from '../../components/breadcrumbs-box';
import generateGalleryMetadata from '../../generate-gallery-metadata';
import { buildBreadcrumbsArray } from '../../helpers/breadcrumbs/breadcrumbs-helper';
import fetchPageData, {
  PageDataReturnType,
  SUBJECT_GALLERY_PAGE_SIZE,
} from '../../helpers/fetch-page-data';
import noTutors from '../../helpers/no-tutors';
import LazyDynamicPageContent from './lazy-dynamic-page-content';

// TODO: Pull subject-specific data from NSP

interface PageProps {
  params?: { [key: string]: string | string[] | undefined };
  searchParams?: { [key: string]: string | string[] | undefined };
}

export const generateMetadata = () => generateGalleryMetadata();

const computeTotalPages = (tutorGallery: TutorGalleryResult) => {
  if (noTutors(tutorGallery)) return 0;
  return Math.ceil(tutorGallery?.tutor_ids_total / SUBJECT_GALLERY_PAGE_SIZE);
};

export default async function Page({ searchParams = {}, params = {} }: PageProps = {}) {
  const intlLocale = headers().get('x-nme-route-intl');
  const countryCode = intlLocale ? intlLocale.replace(/^\/?/, '') : '';
  const subject = String(params.subject);
  const currentPage = parseInt(String(searchParams.page)) || 1;
  const pageData: PageDataReturnType = await fetchPageData({ locale: countryCode, subject });
  const currentPath = headers().get('x-nme-path');
  const seoSplitData = await getSeoData(currentPath);

  const { cms, linkList, sessionReviews, tutorGallery, subjectData } = pageData;

  const noSubject = !subjectData?.display_name;
  const notPublished = !subjectData?.publish_tutoring_page;
  const noCmsContent = !cms.mceContent?.subjectBody && !cms.mceContent?.seoFooter;
  const noContent = noCmsContent && noTutors(tutorGallery);
  const totalPages = computeTotalPages(tutorGallery);
  const missingAllContent = noSubject || notPublished || noContent;
  const tutorsPresent = !noTutors(tutorGallery);
  const pastTheEnd = currentPage > totalPages && tutorsPresent;
  const hasLocaleSubMenu = tutorGallery?.locale_sub_menu !== null;

  if (missingAllContent) return redirect('/tutors');
  if (pastTheEnd) return redirect(currentPath);

  const nspData = new NspDataWrapper(cms);
  const { nmePage } = nspData?.nspData;
  const leadForm = nspData?.leadForm;

  const phoneNumber =
    cookies().get('sticky_phone_number_')?.value || LOCALE_TO_PHONE_NUMBER[intlLocale];

  const lazyDynamicPageContentProps = {
    cms,
    currentPage,
    currentPath,
    gridContainerProps: nspData.page.body[2],
    hasLocaleSubMenu,
    linkList,
    phoneNumber,
    sessionReviews,
    subject: tutorGallery?.subject_display_name,
    totalPages,
    tutorGallery,
  };

  const breadcrumbsArray = buildBreadcrumbsArray(currentPath, tutorGallery, subject);

  return (
    <NspProvider value={cms}>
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
