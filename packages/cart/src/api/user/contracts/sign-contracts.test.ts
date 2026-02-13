import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import signContracts from './sign-contracts';

const mockUuid = 'uuid';
const mockContractIds = ['1', '2'];

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('signContracts', () => {
  it('calls fetch', async () => {
    mockFetch.mockResolvedValue({});
    await expect(signContracts(mockUuid, mockContractIds)).resolves.toEqual({});
  });

  it('returns undefined with a failure', async () => {
    mockFetch.mockRejectedValue(new Error('Test error'));
    const response = await signContracts(mockUuid, mockContractIds);
    expect(response).toEqual(undefined);
  });
});
