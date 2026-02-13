import clsx from 'clsx';
import * as styles from './page.css';

import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';

import FormWithContext from '@nrdy-marketing-engine/form-wizard/src/form-with-context';
import SeoSplitTestDataPusher from '@nrdy-marketing-engine/organic/app/components/seo-split-data';
import getSeoData from '@nrdy-marketing-engine/organic/app/components/seo-split-data/seo-data-fetch/get-seo-data';
import { headers } from 'next/headers';
import BottomCta from '../../../app/gallery-pages/components/bottom-cta';
import AbTestCookieSetter from '../../ab-testing/ab-test-cookie-setter';
import ComponentGroup from '../../component-group';
import DatoPlugins from '../../components/dato-plugins';
import StickyPhoneNumber from '../../components/sticky-phone-number';
import generateGalleryMetadata from '../../gallery-pages/generate-gallery-metadata';
import ReadmeMoreText from '../components/read-more-text';
import ThemedGridContainer from '../components/themed-grid-container';
import ThemedPressBar from '../components/themed-press-bar';
import fetchPageData from '../helpers/fetch-page-data';
import getPhoneNumber from '../helpers/get-phone-number';
export const generateMetadata = generateGalleryMetadata;

export default async function Page() {
  const { localeData, ppcPageNmeData, subjectData } = await fetchPageData();

  const currentPath = headers().get('x-nme-path');
  const seoSplitData = await getSeoData(currentPath);

  const nspData = new NspDataWrapper(ppcPageNmeData);
  const { nmePage } = nspData?.nspData;
  const nspLocaleData = {
    fallback: 'Everywhere',
    in_city_state: localeData?.display ? `in ${localeData?.display}` : '',
  };
  const phoneNumber = getPhoneNumber({ localeData, nspData });
  const leadForm = nspData?.leadForm;

  return (
    <NspProvider locale={nspLocaleData} value={ppcPageNmeData}>
      <AbTestCookieSetter nspData={ppcPageNmeData} />
      <SeoSplitTestDataPusher data={seoSplitData} />
      <DatoPlugins data={nmePage?.plugins} />

      <StickyPhoneNumber phoneNumber={phoneNumber} />

      <ComponentGroup>
        {leadForm?.steps && (
          <FormWithContext leadForm={leadForm} showLeadImage steps={leadForm.steps} />
        )}
        <ThemedPressBar {...nspData?.page.body.at(1)} />
      </ComponentGroup>

      <ThemedGridContainer {...nspData?.page.body.at(2)} />

      <BottomCta
        phoneNumber={phoneNumber}
        showIcon={false}
        subject={subjectData?.display_name}
        {...nspData?.page.body.at(4)}
        className={clsx(styles.bottomCta, nspData?.page.body.at(4)?.className)}
      >
        <ReadmeMoreText {...nspData?.page.body.at(3)} />
      </BottomCta>
    </NspProvider>
  );
}
