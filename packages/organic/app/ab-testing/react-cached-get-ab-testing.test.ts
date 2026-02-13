import { resolveAbTestAppRouter } from '@nrdy-marketing-engine/ab-test/src/resolve-ab-test-app-router';
import { RequestCookies } from 'next/dist/server/web/spec-extension/cookies';
import reactCachedGetAbTesting from './react-cached-get-ab-testing';

jest.mock('@nrdy-marketing-engine/ab-test/src/resolve-ab-test-app-router', () => ({
  resolveAbTestAppRouter: jest.fn().mockResolvedValue({ some: 'result' }),
}));

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => new RequestCookies(new Headers())),
  headers: jest.fn(() => new Headers()),
}));

describe('reactCachedGetAbTesting', () => {
  const abTestsJSON =
    '[{"variant":{"_modelApiKey":"nme_page","slug":"future-quote-2"},"enabledMobile":true,"enabledDesktop":true,"title":"quote_collateral_ab_test","controlName":"control","variantName":"variant","variantPercent":80,"threeWayTest":false,"fourWayTest":false}]';
  const searchParamsString = 'lead_id=3e79b0df-2650-4414-bc06-f60278ee4b50';

  it('parses arguments and calls resolveAbTestAppRouter with correct parameters', async () => {
    await reactCachedGetAbTesting(abTestsJSON, searchParamsString);

    expect(resolveAbTestAppRouter).toHaveBeenCalledWith({
      abTests: expect.any(Array),
      cookies: expect.anything(),
      headers: expect.anything(),
      query: { lead_id: '3e79b0df-2650-4414-bc06-f60278ee4b50' },
    });

    const abTestsArg = (resolveAbTestAppRouter as jest.Mock).mock.calls[0][0].abTests;
    expect(abTestsArg[0]).toMatchObject({
      controlName: 'control',
      enabledDesktop: true,
      enabledMobile: true,
      fourWayTest: false,
      threeWayTest: false,
      title: 'quote_collateral_ab_test',
      variant: {
        _modelApiKey: 'nme_page',
        slug: 'future-quote-2',
      },
      variantName: 'variant',
      variantPercent: 80,
    });
  });

  it('returns the expected result from resolveAbTestAppRouter', async () => {
    const result = await reactCachedGetAbTesting(abTestsJSON, searchParamsString);
    expect(result).toEqual({ some: 'result' });
  });
});
