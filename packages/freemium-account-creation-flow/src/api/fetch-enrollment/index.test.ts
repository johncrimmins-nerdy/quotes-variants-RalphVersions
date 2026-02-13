import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchEnrollment from '.';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('fetchEnrollment', () => {
  it('calls apiFetch with the correct path', async () => {
    await fetchEnrollment('test-item-id', 'token');
    expect(mockApiFetch).toHaveBeenCalledWith('/v1/items/test-item-id', { token: 'token' });
  });
});
