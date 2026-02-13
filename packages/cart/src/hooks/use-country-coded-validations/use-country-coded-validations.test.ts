import type { AllowedCountryCode } from '@nrdy-marketing-engine/cart/@types/cart-state';
import {
  phoneNumberRules,
  zipCodeRules,
} from '@nrdy-marketing-engine/inputs/src/input-validation-rules';
import { renderHook } from '@testing-library/react';
import useCountryCodedValidations from './use-country-coded-validations';

describe('useCountryCodedValidations', () => {
  it('US validations', () => {
    const { result } = renderHook(() => useCountryCodedValidations('US'));
    const { countryCode, countryInputMask, countryZipCodeRules, countryPhoneNumberRules } =
      result.current;

    expect(countryCode).toEqual('US');
    expect(countryInputMask).toEqual('(+1) 999 999 9999');
    expect(JSON.stringify(countryZipCodeRules)).toEqual(JSON.stringify(zipCodeRules('US')));
    expect(JSON.stringify(countryPhoneNumberRules)).toEqual(JSON.stringify(phoneNumberRules('US')));
  });

  it('GB validations', () => {
    const { result } = renderHook(() => useCountryCodedValidations('GB'));
    const { countryCode, countryInputMask, countryZipCodeRules, countryPhoneNumberRules } =
      result.current;

    expect(countryCode).toEqual('GB');
    expect(countryInputMask).toEqual('(+44) 9999 999999');
    expect(JSON.stringify(countryZipCodeRules)).toEqual(JSON.stringify(zipCodeRules('GB')));
    expect(JSON.stringify(countryPhoneNumberRules)).toEqual(JSON.stringify(phoneNumberRules('GB')));
  });

  it('CA validations', () => {
    const { result } = renderHook(() => useCountryCodedValidations('CA'));
    const { countryCode, countryInputMask, countryZipCodeRules, countryPhoneNumberRules } =
      result.current;

    expect(countryCode).toEqual('CA');
    expect(countryInputMask).toEqual('(+1) 999 999 9999');
    expect(JSON.stringify(countryZipCodeRules)).toEqual(JSON.stringify(zipCodeRules('CA')));
    expect(JSON.stringify(countryPhoneNumberRules)).toEqual(JSON.stringify(phoneNumberRules('CA')));
  });

  it('postal code label', async () => {
    const { result, rerender } = renderHook((country: AllowedCountryCode) =>
      useCountryCodedValidations(country || 'US')
    );

    expect(result.current.postalCodeLabel).toEqual('Zip code');

    rerender('GB');

    expect(result.current.postalCodeLabel).toEqual('Postal code');
  });
});
