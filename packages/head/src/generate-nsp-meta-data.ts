import type { CmsResult } from '@nrdy-marketing-engine/nsp';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import getRequestPath from '@nrdy-marketing-engine/organic/app/helpers/get-request-path';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { extractPathProps } from '@nrdy-marketing-engine/routing/src/extract-path-props';
import { Metadata } from 'next';
import { AlternateURLs } from 'next/dist/lib/metadata/types/alternative-urls-types';
import { Icons } from 'next/dist/lib/metadata/types/metadata-types';
import { headers } from 'next/headers';
interface GenerateNspMetaDataProps {
  language?: string;
  multilocale?: boolean;
  nspData?: CmsResult | Promise<CmsResult>;
  path?: string;
}

const NOINDEX = 'noindex, nofollow';

const getIcon = (name: string) => {
  const assetsHost = process.env.NEXT_PUBLIC_ASSETS_DOMAIN?.match(/^(https?:\/\/[^/]+)/)?.[1] ?? '';
  return `${assetsHost}/vt-ecom/images/basics/favicons/varsity-tutors/${name}`;
};

const getIcons = (): Icons => ({
  apple: getIcon('apple-touch-icon.png'),
  icon: [getIcon('favicon.ico'), getIcon('favicon.png')],
});

function getAlternateLanguages(canonical: string): Record<string, string> {
  const nmePrefix = canonical.startsWith('/nme') ? '/nme' : '';
  const cleanedPath = canonical.replace(nmePrefix, '');
  return {
    'en-CA': `${nmePrefix}${cleanedPath.replace(extractPathProps(cleanedPath).intlPrefix, '/ca')}`,
    'en-GB': `${nmePrefix}${cleanedPath.replace(extractPathProps(cleanedPath).intlPrefix, '/gb')}`,
    'x-default': `${nmePrefix}${cleanedPath.replace(extractPathProps(cleanedPath).intlPrefix, '')}`,
  };
}

const getAlternates = (canonical: string, multilocale?: boolean): AlternateURLs => ({
  canonical,
  languages: multilocale ? getAlternateLanguages(canonical) : undefined,
});

const getRobots = (indexable: boolean, productionMeta?: boolean) => {
  const indexingEnabled = Boolean(process.env.NEXT_PUBLIC_INDEXABLE);
  if (productionMeta && indexingEnabled) return undefined; // hide production-robots meta on prod
  if (productionMeta) return indexable ? '' : NOINDEX; // use production-robots to show indexability on prod
  return !indexable || !indexingEnabled ? NOINDEX : ''; // index page or not (never on staging)
};

/**
 * This is a generic function to fetch the NSP data for the current page, and generate the
 * metadata for it. It should not have any specific knowledge about the page it is rendering.
 *
 * Any functionality specific to known pages should be implemented in the page folder.
 */
export default async function generateNspMetadata({
  language = 'en',
  multilocale = typeof headers().get('x-nme-route-intl') === 'string',
}: GenerateNspMetaDataProps = {}): Promise<Metadata> {
  const path = getRequestPath();
  const data = new NspDataWrapper(await nmePageFetch());
  if (!data.page) return;
  const indexable = Boolean(data.page.indexable);

  const alternates = getAlternates(path, multilocale);
  const icons = getIcons();
  const robots = getRobots(indexable);

  return {
    alternates,
    description: data.page.seoMetadata.description,
    icons,
    metadataBase: new URL(process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT),
    openGraph: {
      images: data.page.seoMetadata.image ? [data.page.seoMetadata.image.url] : undefined,
      title: data.page.seoMetadata.title,
      type: 'website',
      url: path,
    },
    other: {
      'content-version': data.nspData.abTestMetaData?.contentVersion,
      language,
      'msapplication-TileImage': getIcon('msapplication-tile.png'),
      'nsp-slug': data.page.slug,
      'nsp-slug-type': data.model,
      'production-robots': getRobots(indexable, true),
    },
    robots,
    title: data.page.seoMetadata.title,
  } as Metadata;
}
