import { fetchNspData } from '@nrdy-marketing-engine/nsp';
import { Page } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import AbTest, { resolveAbTest } from './resolve-ab-test';
jest.mock('@nrdy-marketing-engine/nsp/src/fetch-nsp-data');
const mockGetDato = fetchNspData as jest.MockedFunction<typeof fetchNspData>;

describe('AbTest', () => {
  it('requires a title', () => {
    expect(() => new AbTest({ controlName: '', title: '' })).toThrow('title is required');
  });

  it('has default props', () => {
    const abTest = new AbTest({ controlName: '', title: 'test' });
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
    const abTest = new AbTest({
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

describe('resolveAbTest', () => {
  const req = { cookies: {}, headers: {} };
  const res = { setHeader: jest.fn() };
  const query = {};

  beforeEach(() => {
    req.cookies = {};
    req.headers = {};
  });

  it('without abtests does nothing', async () => {
    const nspData = {};
    expect(await resolveAbTest(nspData, { req, res, query })).toEqual(nspData);
  });

  it('with inactive abtests does nothing', async () => {
    req.headers['user-agent'] = 'Android';

    const nspData = {
      abTests: [{ title: 'test', enabledMobile: false, enabledDesktop: false }],
    };

    expect(await resolveAbTest(nspData, { req, res, query })).toEqual(nspData);
  });

  describe('with active abtests', () => {
    it('buckets new users', async () => {
      req.headers['user-agent'] = 'Android';

      const nspData = {
        foo: 'bar',
        abTests: [
          {
            title: 'test',
            enabledMobile: true,
            enabledDesktop: false,
            variantPercent: 100,
            variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
          },
        ],
      };

      mockGetDato.mockReturnValue(Promise.resolve({ nmePage: { foo: 'new' } } as any));
      const output = await resolveAbTest(nspData, { req, res, query });
      expect(res.setHeader).toHaveBeenCalledWith(
        'Set-Cookie',
        expect.stringContaining('abtest-test=variant')
      );
      expect(mockGetDato).toHaveBeenCalledWith({
        model: 'nme_page',
        slug: 'variant-page',
        process: [{ fn: 'first' }],
      });
      expect(output.foo).toEqual('new');
    });

    it('rebuckets existing users', async () => {
      req.headers['user-agent'] = 'Android';
      req.cookies['abtest-test'] = 'control';

      const nspData = {
        foo: 'bar',
        abTests: [
          {
            title: 'test',
            enabledMobile: true,
            enabledDesktop: false,
            variantPercent: 100,
            variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
          },
        ],
      };

      mockGetDato.mockReturnValue(Promise.resolve({ page: { foo: 'new' } } as any));
      const output = await resolveAbTest(nspData, { req, res, query });
      expect(res.setHeader).not.toHaveBeenCalled();
      expect(mockGetDato).not.toHaveBeenCalled();
      expect(output.foo).toEqual('bar');
    });

    it('merges leadForms into leadForm attribute', async () => {
      req.headers['user-agent'] = 'Android';

      const nspData = {
        foo: 'bar',
        leadForm: { foo: 'form' },
        abTests: [
          {
            title: 'test',
            enabledMobile: true,
            enabledDesktop: false,
            variantPercent: 100,
            variant: { _modelApiKey: 'lead_form', slug: 'variant-form' },
          },
        ],
      };

      mockGetDato.mockReturnValue(Promise.resolve({ leadForm: { foo: 'new' } }));
      const output = await resolveAbTest(nspData, { req, res, query });
      expect(mockGetDato).toHaveBeenCalledWith({
        model: 'lead_form',
        slug: 'variant-form',
        process: [{ fn: 'first' }],
      });
      expect(output).toEqual(expect.objectContaining({ foo: 'bar', leadForm: { foo: 'new' } }));
    });
  });
  describe('AB tests query parameters', () => {
    it('Resets cookie when correct urlParam is present', async () => {
      req.headers['user-agent'] = 'Android';
      req.cookies['abtest-test'] = 'control';

      const query = { v: 'variant' };

      const nspData = {
        foo: 'bar',
        abTests: [
          {
            title: 'test',
            enabledMobile: true,
            enabledDesktop: false,
            variantPercent: 100,
            variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
          },
        ],
      };

      mockGetDato.mockReturnValue(Promise.resolve({ page: { foo: 'new' } } as any));
      const output: Page = await resolveAbTest(nspData, { req, res, query });
      expect(res.setHeader).toHaveBeenCalled();
      expect(output._contentVersion).toBe('test/variant');
    });
    it('Ignores ab tests when variant is control', async () => {
      req.headers['user-agent'] = 'Android';
      req.cookies['abtest-test'] = 'variant';

      const query = { v: 'control' };

      const nspData = {
        foo: 'bar',
        abTests: [
          {
            title: 'test',
            enabledMobile: true,
            enabledDesktop: false,
            variantPercent: 100,
            variant: { _modelApiKey: 'nme_page', slug: 'variant-page' },
          },
        ],
      };

      mockGetDato.mockReturnValue(Promise.resolve({ page: { foo: 'new' } } as any));
      const output: Page = await resolveAbTest(nspData, { req, res, query });
      expect(res.setHeader).toHaveBeenCalled();
      expect(output._contentVersion).toBe('test/control');
    });
  });
});
