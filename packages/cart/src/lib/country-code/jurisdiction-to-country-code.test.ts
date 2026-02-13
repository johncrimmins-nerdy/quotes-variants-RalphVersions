import { jurisdictionToCountryCode } from './jurisdiction-to-country-code';

describe('jurisdictionToCountryCode', () => {
  it('returns the correct country code for a jurisdiction id', () => {
    expect(jurisdictionToCountryCode(100)).toEqual('GB');
    expect(jurisdictionToCountryCode(96)).toEqual('CA');
    expect(jurisdictionToCountryCode(16)).toEqual('US');
    expect(jurisdictionToCountryCode(103)).toEqual('US');
  });
});
