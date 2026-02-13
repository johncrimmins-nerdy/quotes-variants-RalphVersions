import tokenService from '@nrdy-marketing-engine/auth/src/token-service';
import { UserContract } from '@nrdy-marketing-engine/cart/@types/contract';
import { getContracts } from './get-contracts';

export interface GetContractsParams {
  clientUuid: string;
}

export const getContractsAuthHandler = async (
  params: GetContractsParams
): Promise<UserContract[]> => {
  try {
    const { access_token: auth_token } = await tokenService.getToken();
    return await getContracts({ auth_token, uuid: params.clientUuid });
  } catch (e) {
    console.error(e);
    return [];
  }
};

export default getContractsAuthHandler;
