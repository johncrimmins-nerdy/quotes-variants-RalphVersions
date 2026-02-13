import CartProvider from '../../cart-context';
import ContactFields from './contact-fields';

import { AllowedCurrencyCode } from '@nrdy-marketing-engine/cart/@types/cart-state';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import fetchCatalogItem from '../../api/fetch-catalog-item';

jest.mock('../../api/fetch-catalog-item');
const mockFetchCatalogItem = fetchCatalogItem as jest.Mock;

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

const mockCatalogItem = {
  id: '1',
  name: 'Test item',
  description: 'Test description',
  price_cents: 1000,
  duration_seconds: 0,
  item_type_id: '',
  commodity_type: 'subscription',
  entitlements: [
    {
      configuration: {
        number_of_hours: 2,
        rate_type_id: 1,
      },
      currency_code: 'USD' as AllowedCurrencyCode,
      description: 'hours of tutoring',
      grace_period_days: 10,
      list_price_cents: 1200,
      name: 'Test entitlement',
      requires_student: false,
      type: 'tutoring_hours' as any,
    },
    {
      configuration: {},
      currency_code: 'GBP' as AllowedCurrencyCode,
      description: 'Special thing',
      name: 'Special thing',
      type: 'catalog_access' as any,
      requires_student: false,
    },
  ],
  subscription: {
    contract_duration_periods: 1,
    duration: 1,
    duration_unit: 'month' as any,
    renews: true,
  },
};
const ContactFieldsWithFormAndState = () => {
  return (
    <CartProvider>
      <ContactFields />
    </CartProvider>
  );
};

describe('ContactFields', () => {
  beforeAll(() => {
    mockFetchCatalogItem.mockResolvedValue(mockCatalogItem);
  });

  describe('phone number validations', () => {
    it('does not display error if US phone number is valid phone number', async () => {
      const { container, queryByText } = render(<ContactFieldsWithFormAndState />);

      const phoneNumberField = container.querySelector('input[name="phoneNumber"]');

      await act(async () => {
        fireEvent.change(phoneNumberField, { target: { value: '14323456789' } });
        fireEvent.blur(phoneNumberField);

        await waitFor(async () => {
          expect(queryByText('Phone number is not valid')).not.toBeInTheDocument();
        });
      });
    });

    it('displays error if US phone number is invalid', async () => {
      const { container, queryByText } = render(<ContactFieldsWithFormAndState />);

      const phoneNumberField = container.querySelector('input[name="phoneNumber"]');

      await act(async () => {
        fireEvent.change(phoneNumberField, { target: { value: '123' } });
        fireEvent.blur(phoneNumberField);
      });

      await waitFor(async () => {
        expect(queryByText('Phone number is not valid')).toBeInTheDocument();
      });
    });
  });

  describe('zip code validations', () => {
    it('does not display error if zip code is valid US zip code', async () => {
      const { container, queryByText } = render(<ContactFieldsWithFormAndState />);
      const zipCodeField = container.querySelector('input[name="zipCode"]');

      await act(() => {
        fireEvent.change(zipCodeField, { target: { value: '12345' } });
        fireEvent.blur(zipCodeField);
      });

      expect(queryByText('zip code is not valid')).not.toBeInTheDocument();

      await act(async () => {
        fireEvent.change(zipCodeField, { target: { value: '123' } });
        fireEvent.focus(zipCodeField);
        fireEvent.blur(zipCodeField);

        expect(queryByText('zip code is not valid')).not.toBeInTheDocument();
      });
    });
    it('displays error if zip code is not a valid US zip code', async () => {
      const { container, queryByText } = render(<ContactFieldsWithFormAndState />);
      const zipCodeField = container.querySelector('input[name="zipCode"]');
      await act(() => {
        fireEvent.change(zipCodeField, { target: { value: '12' } });
        fireEvent.blur(zipCodeField);
      });

      await waitFor(() => {
        fireEvent.focus(zipCodeField);
        fireEvent.blur(zipCodeField);
        expect(queryByText('Zip code is not valid')).toBeInTheDocument();
      });
    });
  });
});
