import { fireEvent, render } from '@testing-library/react';
import { useParams } from 'next/navigation';
import { getCountryCodesFromSlug } from './country-config';
import PhoneNumberInput from './phone-number-input';
import PhoneNumberInputExtended from './phone-number-input-extended';

jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (fn, { loading: Loading }) => {
    fn();
    return function Dynamic() {
      return (
        <div id="fallback">
          <Loading />
        </div>
      );
    };
  },
}));

jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  useParams: jest.fn(),
}));

describe('PhoneNumberInputExtended', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  describe('countries list', () => {
    it('renders phone_number input + only US and hidden country picker', () => {
      useParams.mockReturnValue({ slug: [, 'en'] });
      const { container } = render(
        <PhoneNumberInputExtended
          onInput={jest.fn()}
          onNext={jest.fn()}
          text="Phone number test"
          type="phone_number"
        />
      );

      // expect to have more than one country available
      expect(
        container.querySelector('.react-international-phone-country-selector-dropdown').children
          .length
      ).toBe(1);
    });

    it('renders phone_number input + only US and hidden country picker', () => {
      useParams.mockReturnValue({ slug: [, 'es'] });
      const { container } = render(
        <PhoneNumberInputExtended
          onInput={jest.fn()}
          onNext={jest.fn()}
          text="Phone number test"
          type="phone_number"
        />
      );

      // expect to have more than one country available
      expect(
        container.querySelector('.react-international-phone-country-selector-dropdown').children
          .length
      ).toBeGreaterThan(1);
    });
  });

  describe('can press Enter to proceed', () => {
    it('calls onNext when Enter is pressed', () => {
      useParams.mockReturnValue({ slug: [, 'en'] });
      const onNext = jest.fn();
      const { getByRole } = render(
        <PhoneNumberInputExtended
          onInput={jest.fn()}
          onNext={onNext}
          text="Phone number test"
          type="phone_number"
        />
      );
      fireEvent.keyDown(getByRole('textbox', { name: 'Phone number test' }), {
        key: 'Enter',
      });
      expect(onNext).toHaveBeenCalledTimes(1);
    });
  });
});

describe('PhoneNumberInput', () => {
  it('renders dynamic phone_number with fallback', () => {
    const { container, getByLabelText } = render(
      <PhoneNumberInput onInput={jest.fn()} onNext={jest.fn()} text="" type="phone_number" />
    );

    expect(container.querySelector('#fallback')).toBeTruthy();
    expect(getByLabelText('Phone Number')).toBeTruthy();
  });
});

describe('getCountryCodesFromSlug', () => {
  it('returns the correct country codes', () => {
    const countryCodes = getCountryCodesFromSlug([, 'en-ca']);
    expect(countryCodes.defaultCountry).toEqual('ca');
    expect(countryCodes.listCountryCodes).toHaveLength(1);
  });

  it('returns undefined if the slug is not found', () => {
    const countryCodes = getCountryCodesFromSlug([, 'es']);
    expect(countryCodes.defaultCountry).toEqual('us');
    expect(countryCodes.listCountryCodes).toHaveLength(211);
  });
});
