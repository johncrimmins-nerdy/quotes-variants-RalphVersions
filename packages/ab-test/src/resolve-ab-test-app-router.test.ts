import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import { RequestCookies } from 'next/dist/server/web/spec-extension/cookies';
import AbTestAppRouter, { resolveAbTestAppRouter } from './resolve-ab-test-app-router';
jest.mock('@nrdy-marketing-engine/nsp/src/fetch-nsp-data');

describe('AbTest', () => {
  it('requires a title', () => {
    expect(() => new AbTestAppRouter({ title: '' })).toThrow('title is required');
  });

  it('has default props', () => {
    const abTest = new AbTestAppRouter({ title: 'test' });
    expect(abTest.enabledMobile).toBe(false);
    expect(abTest.enabledDesktop).toBe(false);
    expect(abTest.featureFlagParams).toEqual([]);
    expect(abTest.variants).toEqual({
      control: { percent: 50, data: {} },
      variant: { percent: 50, data: {} },
    });
    expect(abTest.cookieName).toEqual('abtest-test');
  });

  it('receives NSP props', () => {
    const abTest = new AbTestAppRouter({
      title: 'test',
      enabledMobile: true,
      enabledDesktop: false,
      featureFlagParams: [{ foo: { eq: 'bar' } }],
      controlName: 'default',
      variantName: 'alternate',
      variant2Name: 'alternate2',
      threeWayTest: true,
      fourWayTest: false,
      variantPercent: 30,
      variant2Percent: 60,
      variant: { _modelApiKey: 'page', slug: 'variant-page' },
      variant2: { _modelApiKey: 'page', slug: 'variant2-page' },
    });

    expect(abTest.enabledMobile).toBe(true);
    expect(abTest.enabledDesktop).toBe(false);
    expect(abTest.featureFlagParams).toEqual([{ foo: { eq: 'bar' } }]);
    expect(abTest.variants).toEqual({
      default: { percent: 10, data: {} },
      alternate: { percent: 30, data: { _modelApiKey: 'page', slug: 'variant-page' } },
      alternate2: { percent: 60, data: { _modelApiKey: 'page', slug: 'variant2-page' } },
    });
    expect(abTest.cookieName).toEqual('abtest-test');
  });
});

describe('resolveAbTestAppRouter', () => {
  const headers = new Headers();
  const requestCookies = new RequestCookies(headers);
  const cookies = requestCookies as unknown as ReadonlyRequestCookies;
  const query = {};

  beforeEach(() => {
    requestCookies.clear();
  });

  it('without abtests does nothing', async () => {
    const abTests = [];

    const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

    expect(result).toEqual({});
  });

  it('with inactive abtests does nothing', async () => {
    headers.set('user-agent', 'Android');
    const abTests = [{ enabledDesktop: false, enabledMobile: false, title: 'test' }];

    const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

    expect(result).toEqual({});
  });

  describe('with active abtests', () => {
    it('buckets new users', async () => {
      headers.set('user-agent', 'Android');
      const abTests = [
        {
          enabledDesktop: false,
          enabledMobile: true,
          title: 'test',
          variant: {
            _modelApiKey: 'nme_page',
            slug: 'variant-page',
          },
          variantPercent: 100,
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(result.abTestCookies[0].cookieName).toEqual('abtest-test');
      expect(result.abTestCookies[0].cookieValue).toEqual('variant');
      expect(result.contentVersion).toEqual('test/variant');
      expect(result.data).toEqual({ _modelApiKey: 'nme_page', slug: 'variant-page' });
    });

    it('sets the correct cookies', async () => {
      headers.set('user-agent', 'Android');
      headers.set('host', 'www.asd.com');
      headers.set('x-forwarded-proto', 'http');
      const abTests = [
        {
          enabledDesktop: false,
          enabledMobile: true,
          title: 'test',
          variant: {
            _modelApiKey: 'nme_page',
            slug: 'variant-page',
          },
          variantPercent: 100,
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(result.contentVersion).toEqual('test/variant');
      expect(result.data).toEqual({ _modelApiKey: 'nme_page', slug: 'variant-page' });
      expect(result.abTestCookies[0].cookieName).toEqual('abtest-test');
      expect(result.abTestCookies[0].cookieValue).toEqual('variant');
      expect(result.abTestCookies[0].domain).toEqual('.asd.com');
      expect(result.abTestCookies[0].secure).toEqual(false);
      expect(result.abTestCookies[0].expires).toBeTruthy();
      expect(result.abTestCookies[0].path).toEqual('/');

      headers.set('x-forwarded-proto', 'https');

      const result2 = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(result2.abTestCookies[0].secure).toEqual(true);
    });

    it('returns no new cookies and no variant data when there is a control cookie', async () => {
      headers.set('user-agent', 'Android');
      cookies.set('abtest-test', 'control');
      const cookiesGetSpy = jest.spyOn(cookies, 'get').mockImplementation((name) => {
        if (name === 'abtest-test') {
          return { name: '', value: 'control' };
        }
      });
      const abTests = [
        {
          enabledDesktop: false,
          enabledMobile: true,
          title: 'test',
          variant: {
            _modelApiKey: 'nme_page',
            slug: 'variant-page',
          },
          variantPercent: 100,
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(cookiesGetSpy).toHaveBeenCalledWith('abtest-test');
      expect(result).toEqual({});
    });

    it('returns the previously set data when we have a variant cookie', async () => {
      headers.set('user-agent', 'Android');
      cookies.set('abtest-test', 'variant');
      const cookiesGetSpy = jest.spyOn(cookies, 'get').mockImplementation((name) => {
        if (name === 'abtest-test') {
          return { name: '', value: 'variant' };
        }
      });
      const abTests = [
        {
          enabledDesktop: false,
          enabledMobile: true,
          title: 'test',
          variant: {
            _modelApiKey: 'nme_page',
            slug: 'variant-page',
          },
          variantPercent: 100,
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(cookiesGetSpy).toHaveBeenCalledWith('abtest-test');
      expect(result).toEqual({
        abTestCookies: [],
        contentVersion: 'test/variant',
        data: {
          _modelApiKey: 'nme_page',
          slug: 'variant-page',
        },
        variantName: 'variant',
      });
    });
  });

  describe('AB tests query parameters', () => {
    it('Resets cookie when correct variant urlParam is present', async () => {
      headers.set('user-agent', 'Android');
      cookies.set('abtest-test', 'control');
      const query = { v: 'variant' };
      const abTests = [
        {
          title: 'test',
          enabledMobile: true,
          enabledDesktop: false,
          variantPercent: 100,
          variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(result.abTestCookies[0].cookieName).toEqual('abtest-test');
      expect(result.abTestCookies[0].cookieValue).toEqual('variant');
      expect(result.contentVersion).toEqual('test/variant');
      expect(result.data).toEqual({ _modelApiKey: 'nme_page', slug: 'variant-page' });
    });

    it('Resets cookie when correct control urlParam is present', async () => {
      headers.set('user-agent', 'Android');
      cookies.set('abtest-test', 'variant');
      const query = { v: 'control' };
      const abTests = [
        {
          title: 'test',
          enabledMobile: true,
          enabledDesktop: false,
          variantPercent: 100,
          variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
        },
      ];

      const result = await resolveAbTestAppRouter({ abTests, cookies, headers, query });

      expect(result.abTestCookies[0].cookieName).toEqual('abtest-test');
      expect(result.abTestCookies[0].cookieValue).toEqual('control');
      expect(result.contentVersion).toEqual('test/control');
    });
  });
});
