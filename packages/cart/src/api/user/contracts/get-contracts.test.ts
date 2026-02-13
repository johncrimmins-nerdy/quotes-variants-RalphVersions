import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { ApiFetchError } from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import getContracts from './get-contracts';
const userContracts = [{ uuid: '123' }, { uuid: '456' }];

const mockAuth = 'auth_token';
const mockUuid = 'uuid';
const mockPayload = { auth_token: mockAuth, uuid: mockUuid };

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('getContracts', () => {
  it('calls fetch', async () => {
    mockFetch.mockResolvedValue(userContracts);
    await expect(getContracts(mockPayload)).resolves.toEqual(userContracts);
  });

  it('throws error when not 4xx', async () => {
    mockFetch.mockRejectedValue(new Error('Test error'));
    await getContracts(mockPayload);
    expect(mockFetch).rejects.toThrow('Test error');
  });

  it('returns null on 403', async () => {
    mockFetch.mockRejectedValue(
      new ApiFetchError('test-message', 'test-path', { status: 403 } as any, '')
    );
    await expect(getContracts(mockPayload)).resolves.toEqual(null);
  });
});
