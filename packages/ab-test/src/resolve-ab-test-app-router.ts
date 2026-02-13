import { matchAll } from '@nrdy-marketing-engine/match-helpers/src';
import { ReadonlyHeaders } from 'next/dist/server/web/spec-extension/adapters/headers';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import AbTestBase, { AbTestParams, VariantMetaData } from './AbTestBase';
import pickWeightedRandomVariant from './pick-weighted-random-variant';

interface Params {
  [key: string]: any;
  device: string;
  mobile: boolean;
  v?: string;
}

interface GetVariantResult {
  contentVersion: string;
  data: VariantMetaData;
  variantName: string;
}

export interface CookieData {
  cookieName: string;
  cookieValue: string;
  domain?: string;
  expires?: string;
  path?: string;
  secure?: boolean;
}

interface BucketResult extends GetVariantResult {
  cookieData?: CookieData;
}

export interface ResolveAbTestAppRouterResult extends BucketResult {
  abTestCookies?: CookieData[];
}

/**
 * Represents an AbTest loaded from a Dato object.
 */
export default class AbTestAppRouter extends AbTestBase {
  /**
   * Returns true if the AB Test is enabled for the current request
   */
  enabled(params: Params) {
    if (!this.enabledMobile && params.mobile) return false;
    if (!this.enabledDesktop && !params.mobile) return false;
    if (this.featureFlagParams && !matchAll(this.featureFlagParams, params)) return false;

    return true;
  }

  private getVariant(variantName: string): GetVariantResult {
    return {
      contentVersion: `${this.title}/${variantName}`,
      data: this.variants[variantName]?.data,
      variantName,
    };
  }

  private getPreviouslySetData(cookies: ReadonlyRequestCookies): GetVariantResult {
    const currentVariant = cookies.get(this.cookieName)?.value;
    if (this.variants[currentVariant]) {
      return this.getVariant(currentVariant);
    }
  }

  private bucketNewUserIntoVariant(): GetVariantResult {
    const variant = pickWeightedRandomVariant(this.variants) || Object.keys(this.variants)[0];

    return this.getVariant(variant);
  }

  private getCookieData(cookieValue = '', headers: Headers, expiresDays = 30): CookieData {
    const expires = new Date();
    expires.setDate(expires.getDate() + expiresDays);
    const host = headers.get('x-forwarded-host') || headers.get('host');
    const domainRegExp = /(?<=\.)[^.]+?\.[^.]+$/;
    const domain = host?.match(domainRegExp) ? `.${host.match(domainRegExp)[0]}` : undefined;
    const protocol = headers.get('x-forwarded-proto') ?? 'https';

    return {
      cookieName: this.cookieName,
      cookieValue,
      domain,
      expires: expires.toUTCString(),
      path: '/',
      secure: protocol === 'https',
    };
  }

  /**
   * Buckets the user based on the control (baseline) and variant
   */
  bucket(cookies: ReadonlyRequestCookies, headers: Headers, params: Params): BucketResult | null {
    const cookieName = this.cookieName;
    // Query parameters can overwrite the cookie
    if (params.v && this.variants[params.v]) {
      return {
        ...this.getVariant(params.v),
        cookieData: this.getCookieData(params.v, headers),
      };
    }

    // If a cookie already exists, you should get data from it
    if (cookies.has(cookieName)) {
      return this.getPreviouslySetData(cookies);
    }

    const newBucket = this.bucketNewUserIntoVariant();
    return { ...newBucket, cookieData: this.getCookieData(newBucket.variantName, headers) };
  }
}

/**
 * Fetches all matchable params from the request and page-level properties
 */
function getParams({
  headers,
  query,
}: {
  headers: ReadonlyHeaders;
  query: Record<string, string>;
}): Params {
  const mobile = !!headers
    .get('user-agent')
    ?.match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i);
  const device = mobile ? 'mobile' : 'desktop';

  return {
    device,
    mobile,
    ...query,
  };
}

interface resolveAbTestAppRouterProps {
  abTests: AbTestParams[];
  cookies: ReadonlyRequestCookies;
  headers: ReadonlyHeaders;
  query: Record<string, string>;
}

/**
 * Looks for any AB Test information on the given NSP object, and if it finds it, picks a variant
 * and returns the data to be saved the in the user's cookies alongside any relevant metadata
 * such as the contentversion.
 *
 * @param page - The payload page received from DatoCMS
 * @param headers - The request headers
 * @param cookies - The request cookies
 * @param query - Any query params or extra fields for looking up conditions
 */
export async function resolveAbTestAppRouter({
  abTests,
  headers,
  cookies,
  query,
}: resolveAbTestAppRouterProps): Promise<Partial<ResolveAbTestAppRouterResult>> {
  const abTestCookies = [] as CookieData[];
  let abTestResults = {} as ResolveAbTestAppRouterResult;

  if (!Array.isArray(abTests) || abTests.length === 0) return {};

  for (const abTestData of abTests) {
    const abTest = new AbTestAppRouter(abTestData);

    const params = getParams({ headers, query });

    if (!abTest.enabled(params)) continue;

    const bucketResult = abTest.bucket(cookies, headers, params);

    if (bucketResult) {
      if (bucketResult.cookieData) {
        abTestCookies.push(bucketResult.cookieData);
        abTestResults.contentVersion = bucketResult.contentVersion;
      }

      if (!bucketResult.data?._modelApiKey) continue;

      return {
        ...abTestResults,
        abTestCookies,
        contentVersion: bucketResult.contentVersion,
        data: bucketResult.data,
        variantName: bucketResult.variantName,
      };
    }
  }

  return { ...abTestResults, ...(abTestCookies.length > 0 && { abTestCookies }) };
}
