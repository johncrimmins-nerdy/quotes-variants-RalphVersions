import { SecretsManagerClient } from '@aws-sdk/client-secrets-manager';
import fetchMock from 'jest-fetch-mock';
import { TokenService } from '.';

const EXPIRE_MOCK_TIME = 0.1;

const mockedSecrets = {
  SecretString: `{"client_id":"fake_id","client_secret":"fake_secret","grant_type":["client_credentials"],"scope":["vtwa/*"]}`,
};

const secretsResponse = {
  access_token: 'secret_token',
  expires_in: EXPIRE_MOCK_TIME,
  token_type: 'Bearer',
};

jest.mock('newrelic', () => ({
  noticeError: jest.fn(),
}));

const wait = (t) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(null);
    }, t);
  });

describe('Auth Service', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest
      .spyOn(SecretsManagerClient.prototype, 'send')
      .mockImplementation(() => Promise.resolve(mockedSecrets));
    fetchMock.mockResponse(JSON.stringify(secretsResponse));
  });

  it('It gets correct secrets upon call.', async () => {
    jest.spyOn(Date, 'now').mockImplementation(() => 0);
    const tokenService = new TokenService();
    const token = await tokenService.getToken();
    expect(token).toMatchObject({
      ...secretsResponse,
      expires_in: secretsResponse.expires_in * 1000,
    });
  });

  it('It correctly resets the token only after expiration', async () => {
    const getTokenSpy = jest.spyOn(TokenService.prototype as any, 'getOauthToken');
    const tokenService = new TokenService(0, 10);
    const token = await tokenService.getToken();
    expect(token).toBeTruthy();
    expect((tokenService as any).token).toBeTruthy();
    expect(getTokenSpy).toHaveBeenCalledTimes(1);

    await wait(1);
    const secondToken = await tokenService.getToken();
    expect(token.expires_in).toEqual(secondToken.expires_in);
    expect(getTokenSpy).toHaveBeenCalledTimes(1);

    await wait(100);
    const thirdToken = await tokenService.getToken();
    expect(token.expires_in).toBeLessThan(thirdToken.expires_in);
    expect(getTokenSpy).toHaveBeenCalledTimes(2);
  });

  it('Correctly throws an error', async () => {
    jest.spyOn(SecretsManagerClient.prototype, 'send').mockImplementation(() => {
      return Promise.reject('some error');
    });
    try {
      const tokenService = new TokenService();
      await tokenService.getToken();
    } catch (e) {
      expect(e.message).toContain('some error');
    }
  });
});
