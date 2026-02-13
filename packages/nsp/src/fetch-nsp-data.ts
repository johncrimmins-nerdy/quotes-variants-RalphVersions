import { CookieData } from '@nrdy-marketing-engine/ab-test/src/resolve-ab-test-app-router';
import logError from '@nrdy-marketing-engine/error-handling/src/log-error';
import type { HotmathPage } from '@nrdy-marketing-engine/hotmath/@types/hotmath-page';
import { httpsFetch } from '@nrdy-marketing-engine/https-fetch';
import type { NSPLocales } from '@nrdy-marketing-engine/organic/app/helpers/i18n';
import type { ThemeProps } from '@nrdy-marketing-engine/theming';

interface Navigation {
  menus: NavigationRoot[];
  showCart: boolean;
  showSearch: boolean;
  slug?: string;
}

export interface CmsQuery {
  allPages?: boolean;
  authorImgixParams?: any;
  limit?: number;
  locale?: string;
  mediaImgixParams?: any;
  model: string;
  process?: { [key: string]: any; fn: string }[];
  skip?: number;
  slug?: string;
}

export interface Page {
  _contentVersion?: string;
  _locales?: NSPLocales[];
  abTests: any;
  body: any;
  hero?: any;
  indexable: boolean;
  leadForm?: Record<string, any>;
  navigation?: Navigation;
  phoneNumber?: string;
  plugins?: Plugins;
  seoMetadata: {
    description: string;
    image?: any;
    title: string;
  };
  slug: string;
  theme?: ThemeProps;
  vars?: Record<string, string>;
}

export interface MceContent {
  seoBody: string;
  seoFooter: string;
  subjectBody: string;
  subjectFooter: string;
}

export interface MexBlogArticle {
  author: {
    avatar: {
      responsiveImage: any;
    };
    name: string;
  };
  content: any;
  postedAt: string;
  slug: string;
  title: string;
}

export interface Subject {
  display_name: string;
  short_name: string;
}

type CacheStatus = 'hit' | 'miss' | 'skip' | 'miss-some';

interface AbTestMetaData {
  abTestCookies: CookieData[];
  contentVersion: string;
}

interface Plugins {
  script: {
    html: string;
    title: string;
  };
}

export interface CmsResult {
  abTestMetaData?: AbTestMetaData;
  allHotmathPages?: HotmathPage[];
  allMexBlogArticles?: MexBlogArticle[];
  allRoutes?: Record<string, any>;
  cache?: CacheStatus;
  hotmathPage?: HotmathPage;
  leadForm?: Record<string, any>;
  mceContent?: MceContent;
  mexBlogArticle?: MexBlogArticle;
  navigation?: Navigation;
  nmePage?: Page;
  page?: Page;
  ppcPage?: Page;
  subject?: Subject;
}

function cacheStatus(results: { cache: string }[]): CacheStatus {
  const allCaches = [...new Set(results.map((r) => r.cache?.toLocaleLowerCase() as CacheStatus))];
  return allCaches.length > 1 ? 'miss-some' : allCaches[0];
}

/**
 * Request DatoCMS content from our internal proxy API, using one or more queries.
 *
 * @param queries Array of queries, each having `{ model, slug, locale, ...}`
 */
export default async function fetchNspData(...queries: CmsQuery[]): Promise<CmsResult> {
  if (queries.every((q) => !q)) return {};

  return httpsFetch<{ results: [{ cache: string; data: CmsResult }] }>(
    process.env.NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT,
    {
      method: 'POST',
    },
    {
      environment: process.env.NEXT_PUBLIC_DATOCMS_ENVIRONMENT || undefined,
      preview: process.env.NEXT_PUBLIC_DATOCMS_PREVIEW == '1' ? true : undefined,
      queries: queries.filter((q) => q),
    }
  )
    .then((data) => ({
      cache: cacheStatus(data.results),
      ...data.results.reduce((memo, result) => ({ ...memo, ...result.data }), {}),
    }))
    .catch((err) => {
      logError(err);
      return {};
    });
}
