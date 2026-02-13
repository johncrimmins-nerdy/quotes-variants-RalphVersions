import { matchAll } from '@nrdy-marketing-engine/match-helpers/src';
import fetchNspData, { Page } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import { camelCase } from '@s-libs/micro-dash';
import { serialize } from 'cookie';
import AbTestBase from './AbTestBase';
import pickWeightedRandomVariant from './pick-weighted-random-variant';

type VariantData = {
  _modelApiKey?: string;
  slug?: string;
};

interface SimpleRequest {
  cookies: { [key: string]: string };
  headers: { [key: string]: string };
}

interface SimpleResponse {
  setHeader: Function;
}

interface Params {
  [key: string]: any;
  device: string;
  mobile: boolean;
  v: string;
}

type ResolveAbTestResponse = {
  contentVersion: string;
  data: VariantData;
};

/**
 * Merges properties from a new Dato object into an old Dato object, paying attention to the
 * idea that they may be different types (newDato could be a lead form)
 */
function mergeDato(page, newDato, model) {
  if (model === 'leadForm') {
    return { ...page, [model]: newDato };
  }

  return { ...page, ...newDato };
}

function mutatePageInfo(page: Page, contentVersion: string): Page {
  page._contentVersion = contentVersion;
  return page;
}

function setSiteCookie(
  req: SimpleRequest,
  res: SimpleResponse,
  name: string,
  value: string,
  expiresDays: number = 30
) {
  const expires = new Date();
  expires.setDate(expires.getDate() + expiresDays);
  const host = req.headers['host'] || '';
  const domain = host.match(/^\w\.+/) ? host.replace(/^\w\.+/, '.') : undefined;
  res.setHeader(
    'Set-Cookie',
    serialize(name, value, { domain, secure: true, httpOnly: true, expires })
  );
}

/**
 * Represents an AbTest loaded from a Dato object.
 */
export default class AbTest extends AbTestBase {
  /**
   * Returns true if the AB Test is enabled for the current request
   */
  enabled(params: Params) {
    if (!this.enabledMobile && params.mobile) return false;
    if (!this.enabledDesktop && !params.mobile) return false;
    if (this.featureFlagParams && !matchAll(this.featureFlagParams, params)) return false;

    return true;
  }

  private getVariant(variantName: string): ResolveAbTestResponse {
    return {
      contentVersion: `${this.title}/${variantName}`,
      data: this.variants[variantName]?.data,
    };
  }

  private overWriteAbTestWithParam(
    req: SimpleRequest,
    res: SimpleResponse,
    params: Params
  ): ResolveAbTestResponse {
    setSiteCookie(req, res, this.cookieName, params.v);

    return this.getVariant(params.v);
  }

  private getPreviouslySetData(req: SimpleRequest): ResolveAbTestResponse {
    const currentVariant = req.cookies[this.cookieName];
    if (this.variants[currentVariant]) {
      return this.getVariant(currentVariant);
    }
  }

  private bucketNewUserIntoVariant(req: SimpleRequest, res: SimpleResponse): ResolveAbTestResponse {
    const variant = pickWeightedRandomVariant(this.variants) || Object.keys(this.variants)[0];
    setSiteCookie(req, res, this.cookieName, variant);

    return this.getVariant(variant);
  }

  /**
   * Buckets the user based on the control (baseline) and variant
   */
  bucket(req: SimpleRequest, res: SimpleResponse, params: Params): ResolveAbTestResponse {
    // Query parameters can overwrite the cookie
    if (params.v && this.variants[params.v]) return this.overWriteAbTestWithParam(req, res, params);

    // If a cookie already exists, you should get data from it
    if (req.cookies[this.cookieName]) return this.getPreviouslySetData(req);

    return this.bucketNewUserIntoVariant(req, res);
  }
}

/**
 * Fetches all matchable params from the request and page-level properties
 * TODO: supply all params here (form fields, query params, route, etc)
 */
function getParams({ req, query }): Params {
  const mobile = !!req.headers['user-agent'].match(
    /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
  );

  return {
    mobile,
    device: mobile ? 'mobile' : 'desktop',
    ...query,
  };
}

/**
 * Looks for any AB Test information on the given NSP object, and if it finds it, picks a variant
 * and remembers the choice in the user's cookies. Returns the Dato object with any variant applied.
 *
 * @param page - The payload page received from DatoCMS
 * @param options - Extra options
 * @param options.req - The request object from getServerSideProps
 * @param options.res - The response object from getServerSideProps
 * @param options.query - Any query params or extra fields for looking up conditions
 */
export async function resolveAbTest(
  page: any,
  { req, res, query }: { query: any; req: SimpleRequest; res: SimpleResponse }
) {
  if (page && page.abTests?.length) {
    for (const abTestData of page.abTests) {
      const abTest = new AbTest(abTestData);
      const params = getParams({ req, query });
      if (!abTest.enabled(params)) continue;

      const { data: variant, contentVersion } = abTest.bucket(req, res, params);
      mutatePageInfo(page, contentVersion);
      if (!variant || !variant._modelApiKey) continue;

      const model = variant._modelApiKey;
      const variantDato = await fetchNspData({
        model,
        slug: variant.slug,
        process: [{ fn: 'first' }],
      });
      return mergeDato(page, variantDato[camelCase(model)], camelCase(model));
    }
  }
  return page;
}
