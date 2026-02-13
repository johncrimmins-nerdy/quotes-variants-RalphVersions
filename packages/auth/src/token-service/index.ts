import type { AuthResponse, Oauth2Params } from '@nrdy-marketing-engine/auth/@types/schema';

import { GetSecretValueCommand, SecretsManagerClient } from '@aws-sdk/client-secrets-manager';
import 'server-only';
import logError from '../logger';

const tokenUrl = `${process.env.NEXT_PUBLIC_VT_API_ENDPOINT}/v1/oauth2/token`;
const cognitoSecretId = `mex/${process.env.ENVIRONMENT}/nme-cognito-secret`;

export class TokenService {
  private DEFAULT_TOKEN_EXPIRATION;
  private FETCH_TOKEN_THRESHOLD;
  private token: AuthResponse;
  private cognitoSecrets: Oauth2Params;

  /**
   *
   * @param expiration - Default expiration time for the token. Will be overwritten by the api response (ms).
   * @param threshold - Threshold for fetching a new token before expire time (ms).
   */
  constructor(expiration = 60 * 60 * 1000, threshold = 60 * 5 * 1000) {
    this.DEFAULT_TOKEN_EXPIRATION = expiration;
    this.FETCH_TOKEN_THRESHOLD = threshold;
    this.token = null;
    this.cognitoSecrets = null;
  }

  /**
   * Get the oauth2 token from cognito. If theres a non expired token, it'll use it by default,
   * otherwise fetch a new one.
   */
  async getToken(): Promise<AuthResponse> {
    try {
      if (!this.token || this.token.expires_in - this.FETCH_TOKEN_THRESHOLD < Date.now()) {
        return await this.getNewToken();
      }
      return this.token;
    } catch (e) {
      console.error('Error fetching new token', e);
      throw e;
    }
  }

  private async getAuthSecret() {
    try {
      const client = new SecretsManagerClient({ region: 'us-west-2' });
      const command = new GetSecretValueCommand({
        SecretId: cognitoSecretId,
      });
      const cognitoSecret = await client.send(command);
      this.cognitoSecrets = JSON.parse(cognitoSecret.SecretString);
    } catch (e) {
      await logError(e, 'Error while getting secretsManager cognito info.');
      throw new Error(e);
    }
  }

  /**
   * Gets a new token and save it to the `tokenPromise` property. After that schedules a new refresh
   * using the expires_in property and the threshold.
   */
  private async getNewToken(): Promise<AuthResponse> {
    try {
      if (!this.cognitoSecrets) await this.getAuthSecret();
      const token = await this.getOauthToken(tokenUrl, this.cognitoSecrets);
      const tokenExpiration = parseFloat(token.expires_in) * 1000 || this.DEFAULT_TOKEN_EXPIRATION;
      this.token = {
        access_token: token.access_token,
        expires_in: Date.now() + tokenExpiration,
        token_type: token.token_type,
      };
      return this.token;
    } catch (err) {
      await logError(err);
      this.token = null;
      throw new Error(err);
    }
  }

  private async getOauthToken(url: string, params: Oauth2Params): Promise<AuthResponse> {
    const formParams = new URLSearchParams(params as any);
    const response = await fetch(url, {
      body: formParams.toString(),
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      method: 'POST',
    });

    const body = await response.json();
    return body;
  }
}

const tokenService = new TokenService();
export default tokenService;
