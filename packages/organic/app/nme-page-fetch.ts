import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import type { CmsQuery, CmsResult, Page } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import buildNavigationCmsQuery from '@nrdy-marketing-engine/server/src/build-navigation-cms-query';
import buildPageCmsQuery from '@nrdy-marketing-engine/server/src/build-page-cms-query';
import { UserContextInterface } from '@nrdy-marketing-engine/server/src/user/context';
import { headers } from 'next/headers';
import 'server-only';
import reactCachedGetAbTesting from './ab-testing/react-cached-get-ab-testing';
import getRequestNspModelSlug from './helpers/get-request-nsp-model-slug';
import UserContextFetch from './helpers/user-context-fetch';
export interface CmsData {
  results: [{ cache: string; data: CmsResult }];
}

type CacheStatus = 'hit' | 'miss' | 'skip' | 'miss-some';

function cacheStatus(results: { cache: string }[]): CacheStatus {
  const allCaches = [...new Set(results.map((r) => r.cache?.toLocaleLowerCase() as CacheStatus))];
  return allCaches.length > 1 ? 'miss-some' : allCaches[0];
}

interface NmePageFetchProps {
  locale?: string;
  modelSlugTuple?: string[];
  queries?: CmsQuery[];
}

function buildAllQueries(
  modelSlugTuple: string[],
  userContext: UserContextInterface,
  queries: CmsQuery[],
  locale = ''
): CmsQuery[] {
  return [
    buildPageCmsQuery({ locale, model: modelSlugTuple.at(0), slug: modelSlugTuple.at(1) }),
    buildNavigationCmsQuery(true, userContext),
    ...queries,
  ].filter((x) => x);
}

async function fetchCmsData(allQueries: CmsQuery[]): Promise<CmsResult> {
  return apiFetch<CmsData>(process.env.NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT, {
    body: JSON.stringify({
      environment: process.env.NEXT_PUBLIC_DATOCMS_ENVIRONMENT || undefined,
      preview: process.env.NEXT_PUBLIC_DATOCMS_PREVIEW == '1' ? true : undefined,
      queries: allQueries,
    }),
    method: 'POST',
  }).then(
    (data) =>
      ({
        cache: cacheStatus(data.results),
        ...data.results.reduce((memo, result) => ({ ...memo, ...result.data }), {}),
      } as CmsResult)
  );
}

function getPage(cmsResult: CmsResult) {
  return cmsResult.nmePage || cmsResult.ppcPage || cmsResult.page;
}

async function pageWithAbTestHandling(
  page: Page,
  modelSlugTuple: string[],
  userContext: UserContextInterface,
  queries: CmsQuery[],
  cmsResult: CmsResult
): Promise<CmsResult> {
  if (!page?.abTests?.length) return cmsResult;

  const abTestsString = JSON.stringify(page.abTests);
  const searchParamsString = headers().get('x-nme-params');
  const abTestResults = await reactCachedGetAbTesting(abTestsString, searchParamsString);

  if (abTestResults) {
    const { abTestCookies, contentVersion, data: variantMetaData } = abTestResults;

    let variantCmsResult = cmsResult;
    if (variantMetaData) {
      const variantModelSlugTuple = [modelSlugTuple.at(0), variantMetaData.slug];
      const allQueries = buildAllQueries(variantModelSlugTuple, userContext, queries);
      variantCmsResult = await fetchCmsData(allQueries);
    }

    const abTestMetaData = { abTestCookies, contentVersion };

    return {
      abTestMetaData,
      ...variantCmsResult,
    };
  }

  return cmsResult;
}

export async function lightweightNmePageFetch({
  modelSlugTuple = getRequestNspModelSlug(),
}: NmePageFetchProps = {}): Promise<String> {
  // TODO: Modify this function to make it available for different use cases
  if (!modelSlugTuple) return '';
  modelSlugTuple[1] = `${modelSlugTuple[1].replace(
    /hotmath_help\/(spanish\/)?/,
    'hotmath_help/spanish/'
  )}`;
  const allQueries = buildAllQueries(modelSlugTuple, null, [], '');
  const cmsResult = await fetchCmsData(allQueries);
  return cmsResult.hasOwnProperty('hotmathPage') ? modelSlugTuple[1] : '';
}

export default async function nmePageFetch({
  locale = '',
  modelSlugTuple = getRequestNspModelSlug(),
  queries = [],
}: NmePageFetchProps = {}): Promise<CmsResult> {
  if (!modelSlugTuple) return {};
  const userContext = await new UserContextFetch().userContext;

  const allQueries = buildAllQueries(modelSlugTuple, userContext, queries, locale);
  const cmsResult = await fetchCmsData(allQueries);
  const page = getPage(cmsResult);

  return pageWithAbTestHandling(page, modelSlugTuple, userContext, queries, cmsResult);
}
