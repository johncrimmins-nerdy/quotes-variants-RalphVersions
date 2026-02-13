import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { Me, Student } from '@nrdy-marketing-engine/cart/@types/me';
import { ClientData } from '@nrdy-marketing-engine/freemium-account-creation-flow/@types/client-data';
import { UserContextInterface } from '@nrdy-marketing-engine/server/src/user/context';
import { cookies } from 'next/headers';
import 'server-only';

const notLoggedInContext: UserContextInterface = {
  clientID: null,
  loading: false,
  user: null,
};

const FETCH_ME_PARAMS = 'include_entity=true&include_students=true&bypass_user_cache=true';

const meUrl = `/v1/users/me?${FETCH_ME_PARAMS}`;
const fetchMe = (token: string) => apiFetch<Me>(meUrl, { token });

const fetchClientData = (clientId: string, token?: string) =>
  apiFetch<ClientData>(`/vtwa/v5/clients/${clientId}`, { token });

export class NotLoggedInError extends Error {
  constructor() {
    super('Not logged in');
  }
}

/**
 * A class to abstract away the server-side fetching of the user and client context.
 * Most getters return promises that resolve to the data.
 */
export default class UserContextFetch {
  public token: string;
  public isLoggedIn: boolean;
  private _me: Me; // cached (server side only)

  constructor() {
    this.token = cookies().get('vt_authentication_token')?.value;
    this.isLoggedIn = Boolean(this.token);
  }

  get me(): Promise<Me> {
    if (!this.isLoggedIn) return Promise.reject(new NotLoggedInError());
    if (this._me) return Promise.resolve(this._me);
    return fetchMe(this.token)
      .then((me) => {
        this._me = me;
        return me;
      })
      .catch(() => {
        this.isLoggedIn = false;
        throw new NotLoggedInError();
      });
  }

  get userContext(): Promise<UserContextInterface> {
    return this.me
      .then((me) => ({
        clientID: me.entity?.client_uuid,
        loading: false,
        user: me,
      }))
      .catch(() => notLoggedInContext);
  }

  get clientData(): Promise<ClientData> {
    return this.me.then(
      (me) => me.entity?.client_uuid && fetchClientData(me.entity?.client_uuid, this.token)
    );
  }

  get students(): Promise<Student[]> {
    return this.me.then((me) => me?.students || []);
  }
}
