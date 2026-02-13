import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { createLearner } from './create-learner';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;
const clientId = '321';
const response = {
  data: {
    uuid: '123',
  },
};
describe('createLearner', () => {
  it('correctly create learner', async () => {
    mockApiFetch.mockResolvedValue(response);

    const result = await createLearner({ a: 'mock' }, clientId);
    expect(result).toEqual(expect.objectContaining(response));
    expect(apiFetch).toHaveBeenCalledWith(`/vtwa/v5/clients/${clientId}/students`, {
      body: JSON.stringify({ a: 'mock' }),
      method: 'POST',
    });
  });

  it('should return null if apiFetch fails', async () => {
    mockApiFetch.mockRejectedValue(new Error('Network error'));

    const result = await createLearner({}, clientId);
    expect(result).toBeNull();
  });
});
