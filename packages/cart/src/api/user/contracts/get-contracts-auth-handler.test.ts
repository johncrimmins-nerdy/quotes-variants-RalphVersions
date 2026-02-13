import tokenService from '@nrdy-marketing-engine/auth/src/token-service';
import { httpsFetch } from '@nrdy-marketing-engine/https-fetch';
import { getContracts } from './get-contracts';
import getContractsAuthHandler, { GetContractsParams } from './get-contracts-auth-handler';

const mockAuth: GetContractsParams = { clientUuid: 'fake_uuid' };

jest.mock('./get-contracts');
const mockContracts = getContracts as jest.MockedFunction<typeof getContracts>;

jest.mock('@nrdy-marketing-engine/https-fetch');

describe('getContractsAuthHandler', () => {
  const userContext = {
    entity: {
      client_uuid: '123',
    },
  };

  beforeEach(() => {
    (httpsFetch as jest.Mock).mockResolvedValue(userContext);
    jest.spyOn(tokenService, 'getToken').mockResolvedValue({ access_token: 'fake_token' });
  });

  it('should call getContracts if user is returned', async () => {
    await getContractsAuthHandler(mockAuth);
    expect(mockContracts).toHaveBeenCalledWith({ auth_token: 'fake_token', uuid: 'fake_uuid' });
  });

  it('should return empty array if user is not returned', async () => {
    jest.spyOn(tokenService, 'getToken').mockRejectedValue(new Error('Some error'));
    const result = await getContractsAuthHandler(mockAuth);
    expect(result).toEqual([]);
  });
});
