export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

import { headers } from 'next/headers';
import BasePage from '../nsp/page';
import extractHomepageLocale from './helpers/extract-homepage-locale';
import mapLocaleLanguage from './helpers/map-locale-language';

export default function Page() {
  const currentPath = headers().get('x-nme-path');
  const homepageLocale = extractHomepageLocale(currentPath);
  const locale = mapLocaleLanguage(homepageLocale);

  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <BasePage locale={locale} />
    </>
  );
}
