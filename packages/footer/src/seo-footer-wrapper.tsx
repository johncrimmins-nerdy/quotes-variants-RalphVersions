import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import getRequestPath from '@nrdy-marketing-engine/organic/app/helpers/get-request-path';
import { PREFIXES_TO_NSP_LOCALES } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { extractPathProps } from '@nrdy-marketing-engine/routing/src/extract-path-props';
import SeoFooter from './seo-footer';

async function SeoFooterWrapper({ userLoggedIn = false }: { userLoggedIn?: boolean }) {
  const path = getRequestPath();
  const locale = extractPathProps(path)?.intlPrefix;
  const nspData = await nmePageFetch({ locale: PREFIXES_TO_NSP_LOCALES[locale] });
  const locales = new NspDataWrapper(nspData)?.locales;

  return (
    <>
      <SeoFooter locales={locales} userLoggedIn={userLoggedIn} />
    </>
  );
}

export default SeoFooterWrapper;
