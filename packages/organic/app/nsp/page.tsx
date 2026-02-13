import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import SeoSplitTestDataPusher from '@nrdy-marketing-engine/organic/app/components/seo-split-data';
import getSeoData from '@nrdy-marketing-engine/organic/app/components/seo-split-data/seo-data-fetch/get-seo-data';
import { PREFIXES_TO_NSP_LOCALES } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import { extractPathProps } from '@nrdy-marketing-engine/routing/src/extract-path-props';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import AbTestCookieSetter from '../ab-testing/ab-test-cookie-setter';
import DatoPlugins from '../components/dato-plugins';
import NspBody from '../components/nsp-body';
import nmePageFetch from '../nme-page-fetch';
export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

/**
 * This defines a page at /nsp/* that renders regular content from NSP.
 * Not only can we use this to test any NSP page, but we can also rewrite any path
 * to this folder or subfolders using a rewrite rule in routing/src/router/routes.ts
 *
 *     accessibility: {
 *       match: /^\/(?<slug>accessibility)$/,
 *       rewrite: '/nsp/call-now',
 *     }
 *
 * Note that the nsp slug is read from the headers (set in the middleware), not from `params`.
 */
export default async function Page({ locale }: { locale?: string } = {}) {
  const currentPath = headers().get('x-nme-path');
  const cleanedPath = currentPath?.replace('/nme', '');

  const seoSplitData = await getSeoData(currentPath);
  const intlPrefix = extractPathProps(cleanedPath).intlPrefix;

  const nspData = new NspDataWrapper(
    await nmePageFetch({ locale: PREFIXES_TO_NSP_LOCALES[intlPrefix] })
  );
  const { nmePage } = nspData?.nspData;
  if (!nspData.page?.body) return notFound();

  return (
    <>
      <NspBody nspData={nspData.nspData} />
      <AbTestCookieSetter nspData={nspData.nspData} />
      <SeoSplitTestDataPusher data={seoSplitData} />
      <DatoPlugins data={nmePage?.plugins} />
    </>
  );
}
