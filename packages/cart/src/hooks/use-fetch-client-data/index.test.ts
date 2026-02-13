import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { act, renderHook } from '@testing-library/react';
import useFetchClientData from '.';

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('useFetchClientData', () => {
  it('fetches client data and sets form values', async () => {
    expect.assertions(2);

    const mockSetValue = jest.fn();

    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
        },
      },
      loading: false,
    } as any);

    mockApiFetch.mockResolvedValue({
      phone_numbers: [{ value: '1234567890' }],
      address: { zip: '90210' },
    });

    await act(async () => {
      renderHook(() => useFetchClientData(mockSetValue));
    });

    expect(mockSetValue).toHaveBeenNthCalledWith(1, 'phoneNumber', '1234567890', {
      shouldValidate: true,
    });

    expect(mockSetValue).toHaveBeenNthCalledWith(2, 'zipCode', '90210', {
      shouldValidate: true,
    });
  });

  it('handles errors when fetching client data', async () => {
    expect.assertions(2);
    const mockSetValue = jest.fn();

    mockUseUserContext.mockReturnValue({
      user: {
        entity: {
          is_client: true,
          email: 'a@none.com',
          first_name: 'John',
          last_name: 'Doe',
          id: '1234',
          client_uuid: 'abc-123',
        },
      },
      loading: false,
    } as any);

    mockApiFetch.mockRejectedValue(new Error('Fetch failed'));

    renderHook(() => useFetchClientData(mockSetValue));

    expect(mockSetValue).not.toHaveBeenCalledWith('phoneNumber', '1234567890', {
      shouldValidate: true,
    });
    expect(mockSetValue).not.toHaveBeenCalledWith('zipCode', '90210', { shouldValidate: true });
  });
});
