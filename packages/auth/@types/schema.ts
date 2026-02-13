export interface Oauth2Params {
  client_id: string;
  client_secret: string;
  grant_type: ['client_credentials'];
  scope: ['vtwa/*'];
}

export interface AuthResponse {
  access_token: string;
  expires_in?: number | any;
  token_type?: string;
}
